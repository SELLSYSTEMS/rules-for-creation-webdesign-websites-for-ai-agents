#!/usr/bin/env node

import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { chromium } from 'playwright';

const config = {
  baseUrl: process.env.BASE_URL || 'http://127.0.0.1:3000',
  route: process.env.ROUTE || '/',
  rootSelector: process.env.ROOT_SELECTOR || 'main',
  controlSelector:
    process.env.CONTROL_SELECTOR ||
    'a[href], button, input[type="button"], input[type="submit"]',
  widths: (process.env.VIEWPORT_WIDTHS || '320,390,768,1366,1920')
    .split(',')
    .map(Number)
    .filter(Number.isFinite),
  outputDir: path.resolve(
    process.cwd(),
    process.env.OUTPUT_DIR || 'output/micro-ui-control-gate',
  ),
  expectedCount: process.env.EXPECTED_CONTROL_COUNT
    ? Number(process.env.EXPECTED_CONTROL_COUNT)
    : null,
  expectedForeground: process.env.EXPECTED_FOREGROUND || null,
  minContrast: Number(process.env.MIN_CONTRAST || 4.5),
  minFontSize: Number(process.env.MIN_FONT_SIZE || 14),
  minTargetHeight: Number(process.env.MIN_TARGET_HEIGHT || 44),
  maxRadius: process.env.MAX_RADIUS ? Number(process.env.MAX_RADIUS) : null,
};

function parseRgb(value) {
  const match = value.match(
    /rgba?\(\s*([\d.]+)[, ]+\s*([\d.]+)[, ]+\s*([\d.]+)/i,
  );
  return match
    ? [Number(match[1]), Number(match[2]), Number(match[3])]
    : null;
}

function luminance(rgb) {
  const linear = rgb.map((channel) => {
    const normalized = channel / 255;
    return normalized <= 0.04045
      ? normalized / 12.92
      : ((normalized + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
}

function contrastRatio(foreground, background) {
  const foregroundRgb = parseRgb(foreground);
  const backgroundRgb = parseRgb(background);
  if (!foregroundRgb || !backgroundRgb) return null;
  const foregroundLuminance = luminance(foregroundRgb);
  const backgroundLuminance = luminance(backgroundRgb);
  const lighter = Math.max(foregroundLuminance, backgroundLuminance);
  const darker = Math.min(foregroundLuminance, backgroundLuminance);
  return (lighter + 0.05) / (darker + 0.05);
}

async function waitForPaintedStability(control) {
  await control.evaluate(async (node) => {
    const element = node;
    const signature = () => {
      const style = getComputedStyle(element);
      const rect = element.getBoundingClientRect();
      return JSON.stringify({
        backgroundColor: style.backgroundColor,
        backgroundImage: style.backgroundImage,
        borderColor: style.borderColor,
        boxShadow: style.boxShadow,
        color: style.color,
        height: rect.height,
        opacity: style.opacity,
        outlineColor: style.outlineColor,
        outlineOffset: style.outlineOffset,
        outlineWidth: style.outlineWidth,
        textFillColor: style.webkitTextFillColor,
        transform: style.transform,
        width: rect.width,
      });
    };
    const nextFrame = () =>
      new Promise((resolve) => requestAnimationFrame(() => resolve()));
    const deadline = performance.now() + 2_500;
    let previous = '';
    let stableFrames = 0;

    while (performance.now() < deadline) {
      await nextFrame();
      const hasActiveAnimation = element
        .getAnimations({ subtree: true })
        .some((animation) => animation.playState === 'pending' || animation.playState === 'running');
      const current = signature();

      if (!hasActiveAnimation && current === previous) {
        stableFrames += 1;
      } else {
        stableFrames = 0;
      }
      if (stableFrames >= 2) return;
      previous = current;
    }

    throw new Error('Painted control state did not stabilize within 2500ms');
  });
}

async function readControl(control) {
  await waitForPaintedStability(control);
  return control.evaluate((node) => {
    const element = node;
    const style = getComputedStyle(element);
    const rect = element.getBoundingClientRect();
    const container =
      element.closest('article, li, section, form, nav, header, footer') ||
      element.parentElement;
    const containerRect = container?.getBoundingClientRect();
    const topmost = document.elementFromPoint(
      rect.left + rect.width / 2,
      rect.top + rect.height / 2,
    );
    const fill = style.webkitTextFillColor;
    const effectiveForeground =
      fill && fill !== 'transparent' && fill !== 'rgba(0, 0, 0, 0)'
        ? fill
        : style.color;

    return {
      background: style.backgroundColor,
      backgroundImage: style.backgroundImage,
      borderRadius: Number.parseFloat(style.borderTopLeftRadius),
      boxShadow: style.boxShadow,
      color: style.color,
      effectiveForeground,
      fontSize: Number.parseFloat(style.fontSize),
      height: rect.height,
      label:
        element.textContent?.trim() ||
        element.getAttribute('aria-label') ||
        element.getAttribute('value') ||
        '(unlabelled)',
      left: rect.left,
      outlineColor: style.outlineColor,
      outlineStyle: style.outlineStyle,
      outlineWidth: Number.parseFloat(style.outlineWidth),
      right: rect.right,
      inViewport:
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= window.innerHeight &&
        rect.right <= window.innerWidth,
      topmost: topmost === element || Boolean(topmost && element.contains(topmost)),
      transform: style.transform,
      webkitTextFillColor: fill,
      width: rect.width,
      containerLeft: containerRect?.left ?? null,
      containerRight: containerRect?.right ?? null,
      containerWidth: containerRect?.width ?? null,
    };
  });
}

function fail(failures, width, index, label, rule, actual, expected) {
  failures.push({ width, index, label, rule, actual, expected });
}

await mkdir(config.outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const report = {
  generatedAt: new Date().toISOString(),
  config,
  results: [],
  failures: [],
};

try {
  for (const width of config.widths) {
    const context = await browser.newContext({
      viewport: { width, height: 1000 },
      colorScheme: 'light',
      reducedMotion: 'no-preference',
    });
    const page = await context.newPage();
    const runtimeIssues = [];

    page.on('console', (message) => {
      if (message.type() === 'warning' || message.type() === 'error') {
        runtimeIssues.push(
          'console:' + message.type() + ':' + message.text(),
        );
      }
    });
    page.on('pageerror', (error) => {
      runtimeIssues.push('pageerror:' + error.message);
    });

    const url = new URL(config.route, config.baseUrl).href;
    const response = await page.goto(url, {
      waitUntil: 'networkidle',
      timeout: 30_000,
    });
    if (!response?.ok()) {
      fail(
        report.failures,
        width,
        -1,
        config.rootSelector,
        'http-response',
        response?.status() ?? null,
        '2xx',
      );
    }

    const root = page.locator(config.rootSelector).first();
    await root.waitFor({ state: 'visible' });
    const controls = root.locator(config.controlSelector);
    const count = await controls.count();

    if (config.expectedCount !== null && count !== config.expectedCount) {
      fail(
        report.failures,
        width,
        -1,
        config.rootSelector,
        'control-count',
        count,
        config.expectedCount,
      );
    }

    const controlResults = [];
    for (let index = 0; index < count; index += 1) {
      const control = controls.nth(index);
      await control.evaluate(async (element) => {
        const scrollContainers = [document.documentElement, document.body];
        const previousBehaviors = scrollContainers.map((container) => ({
          value: container.style.getPropertyValue('scroll-behavior'),
          priority: container.style.getPropertyPriority('scroll-behavior'),
        }));

        scrollContainers.forEach((container) => {
          container.style.setProperty('scroll-behavior', 'auto', 'important');
        });
        element.scrollIntoView({
          behavior: 'auto',
          block: 'center',
          inline: 'nearest',
        });
        await new Promise((resolve) => {
          requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
        });
        scrollContainers.forEach((container, behaviorIndex) => {
          const previous = previousBehaviors[behaviorIndex];
          if (previous.value) {
            container.style.setProperty('scroll-behavior', previous.value, previous.priority);
          } else {
            container.style.removeProperty('scroll-behavior');
          }
        });
      });
      await page.mouse.move(0, 0);
      const normal = await readControl(control);
      const normalContrast =
        normal.backgroundImage === 'none'
          ? contrastRatio(normal.effectiveForeground, normal.background)
          : null;

      if (normal.backgroundImage !== 'none' || normalContrast === null) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'contrast-resolvable',
          {
            background: normal.background,
            backgroundImage: normal.backgroundImage,
            effectiveForeground: normal.effectiveForeground,
          },
          'solid parseable foreground and background',
        );
      } else if (normalContrast < config.minContrast) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'painted-contrast',
          normalContrast,
          '>= ' + config.minContrast,
        );
      }

      if (
        config.expectedForeground &&
        normal.effectiveForeground !== config.expectedForeground
      ) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'painted-foreground-token',
          {
            color: normal.color,
            webkitTextFillColor: normal.webkitTextFillColor,
            effectiveForeground: normal.effectiveForeground,
          },
          config.expectedForeground,
        );
      }

      if (normal.fontSize < config.minFontSize) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'font-size',
          normal.fontSize,
          '>= ' + config.minFontSize + 'px',
        );
      }

      if (normal.height < config.minTargetHeight) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'target-height',
          normal.height,
          '>= ' + config.minTargetHeight + 'px',
        );
      }

      if (
        config.maxRadius !== null &&
        normal.borderRadius > config.maxRadius
      ) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'border-radius',
          normal.borderRadius,
          '<= ' + config.maxRadius + 'px',
        );
      }

      if (
        normal.containerWidth !== null &&
        (normal.width > normal.containerWidth + 0.5 ||
          normal.left < normal.containerLeft - 0.5 ||
          normal.right > normal.containerRight + 0.5)
      ) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'container-fit',
          {
            control: {
              left: normal.left,
              right: normal.right,
              width: normal.width,
            },
            container: {
              left: normal.containerLeft,
              right: normal.containerRight,
              width: normal.containerWidth,
            },
          },
          'control fully contained',
        );
      }

      if (!normal.inViewport) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'viewport-normalization',
          false,
          true,
        );
      }

      if (normal.inViewport && !normal.topmost) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'center-occlusion',
          false,
          true,
        );
      }

      await control.hover();
      await page.waitForTimeout(220);
      const hovered = await readControl(control);
      const hoverChanged =
        hovered.background !== normal.background ||
        hovered.boxShadow !== normal.boxShadow ||
        hovered.transform !== normal.transform;
      if (!hoverChanged) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'hover-feedback',
          false,
          true,
        );
      }
      const hoverContrast =
        hovered.backgroundImage === 'none'
          ? contrastRatio(hovered.effectiveForeground, hovered.background)
          : null;
      if (hoverContrast === null || hoverContrast < config.minContrast) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'hover-painted-contrast',
          hoverContrast,
          '>= ' + config.minContrast,
        );
      }

      await control.focus();
      await page.waitForTimeout(220);
      const focused = await readControl(control);
      const focusVisible =
        (focused.outlineStyle !== 'none' && focused.outlineWidth >= 2) ||
        focused.boxShadow !== normal.boxShadow;
      if (!focusVisible) {
        fail(
          report.failures,
          width,
          index,
          normal.label,
          'focus-indicator',
          {
            outlineStyle: focused.outlineStyle,
            outlineWidth: focused.outlineWidth,
            boxShadow: focused.boxShadow,
          },
          'visible outline >= 2px or distinct focus shadow',
        );
      }

      controlResults.push({
        index,
        label: normal.label,
        normal,
        normalContrast,
        hovered,
        hoverContrast,
        focused,
      });
    }

    for (const issue of runtimeIssues) {
      fail(
        report.failures,
        width,
        -1,
        config.rootSelector,
        'runtime-issue',
        issue,
        'none',
      );
    }

    await page.evaluate(() => {
      if (document.activeElement instanceof HTMLElement) {
        document.activeElement.blur();
      }
    });
    await page.mouse.move(0, 0);
    await page.waitForTimeout(220);
    await root.screenshot({
      path: path.join(config.outputDir, 'controls-' + width + '.png'),
      animations: 'disabled',
    });

    report.results.push({
      width,
      url,
      controlCount: count,
      runtimeIssues,
      controls: controlResults,
    });
    await context.close();
  }
} finally {
  await browser.close();
}

await writeFile(
  path.join(config.outputDir, 'report.json'),
  JSON.stringify(report, null, 2),
);

const summary = {
  output: config.outputDir,
  widths: config.widths,
  controlsChecked: report.results.reduce(
    (total, result) => total + result.controlCount,
    0,
  ),
  failures: report.failures.length,
};

process.stdout.write(JSON.stringify(summary, null, 2) + '\n');
if (report.failures.length > 0) process.exitCode = 1;
