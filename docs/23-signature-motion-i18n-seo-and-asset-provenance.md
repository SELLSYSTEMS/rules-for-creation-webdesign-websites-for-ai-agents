# Signature Motion, Internationalization, SEO, and Asset Provenance

Use this contract for public websites that need a distinctive visual result without sacrificing accessibility, multilingual quality, search visibility, performance, or truthful proof.

## 1. One signature moment, not a trend catalogue

A signature visual moment is one interaction, transition, composition, or media behavior that makes the page's actual subject easier to understand or remember.

Good examples:

- a product state changing in response to a real control;
- a before/after proof transition;
- a restrained scene transition that preserves context between routes;
- a process line that advances as the user reviews real workflow steps;
- a product-relevant 3D object when shape, space, or physical configuration is part of the offer.

Bad examples:

- several unrelated parallax, tilt, glow, marquee, cursor, scroll-jacking, and particle effects on one page;
- motion added only to make a generic layout feel expensive;
- animation that delays access to the headline, proof, navigation, or primary action;
- heavy WebGL used for a product that has no spatial or 3D meaning;
- fake dashboards or generated UI states presented as live product proof.

Before implementation, record:

1. what the signature moment communicates;
2. what triggers it;
3. its maximum duration and asset/CPU budget;
4. its keyboard and touch behavior;
5. its reduced-motion equivalent;
6. how it fails safely when JavaScript, media, or GPU acceleration is unavailable.

## 2. Motion implementation contract

- Prefer CSS transitions and animations for simple state changes.
- Prefer `transform` and `opacity` when they can express the effect without layout thrashing.
- Use the View Transition API only as progressive enhancement; navigation and state changes must work without it.
- Use scroll-driven behavior only when it preserves ordinary scrolling, keyboard access, and readable content order.
- Do not create unbounded `requestAnimationFrame`, interval, observer, or event-listener work.
- Pause or stop non-essential off-screen animation.
- Do not animate layout dimensions continuously when a compositor-friendly alternative is available.
- Reserve Three.js/WebGL for a real 3D requirement and define a static or lightweight fallback.
- Measure the final route on representative mobile hardware or throttling, not only a desktop development machine.

### Reduced motion

Respect `prefers-reduced-motion: reduce`.

The reduced-motion experience must:

- preserve all information and actions;
- replace large movement with an instant state change or subtle opacity change;
- remove autoplaying non-essential movement;
- avoid vestibular triggers such as large zooms, pans, spins, and parallax;
- remain visually intentional rather than looking broken.

Reference:

- https://www.w3.org/WAI/WCAG22/Understanding/animation-from-interactions.html
- https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion
- https://developer.mozilla.org/en-US/docs/Web/API/View_Transition_API

## 3. Internationalization starts in the brief

Do not translate a layout after it is finished and assume it is multilingual.

Define before implementation:

- supported language and locale codes;
- required writing systems;
- left-to-right and right-to-left behavior;
- locale URL strategy;
- language-switching behavior;
- translation ownership and review status;
- date, time, number, currency, plural, and address formatting;
- fallback behavior for missing translations;
- content expansion expectations.

Keep product names, commands, code, URLs, placeholders, identifiers, and vendor UI labels protected where translating them would break the workflow.

## 4. Script and font coverage

A font that looks polished in Latin is not a complete typography system.

For every required script:

- verify that the selected family contains the needed glyphs;
- define a deliberate fallback that matches x-height, weight, and visual tone as closely as practical;
- test regular, medium, semibold, and bold weights actually used by the page;
- test punctuation, numerals, currency, combining marks, and diacritics;
- avoid downloading unused scripts or weights on the critical path;
- do not hide missing-glyph failures with screenshots or image-based text.

Test real strings in navigation, headings, CTA buttons, form labels, validation errors, cards, tables, and footers. Do not rely only on alphabet samples.

## 5. RTL contract

Use document or subtree directionality (`dir="rtl"`) as the structural source of truth. Do not simulate RTL by manually reversing strings or adding isolated text alignment overrides.

- Prefer CSS logical properties such as `margin-inline`, `padding-inline`, `inset-inline`, and logical borders.
- Mirror directional layout and directional icons where meaning requires it.
- Do not mirror universal symbols, media controls, brand marks, numbers, code, or charts automatically.
- Check mixed bidirectional content: domain names, URLs, commands, email addresses, numerals, and product names inside RTL sentences.
- Keep focus order and DOM reading order logical.
- Verify drawers, breadcrumbs, pagination, carousels, form affordances, and validation messages.

Reference:

- https://www.w3.org/International/questions/qa-html-dir
- https://www.w3.org/International/techniques/authoring-html

## 6. Technical SEO baseline

For every intended indexable route, verify:

- one accurate, useful page title;
- one factual meta description;
- one canonical URL that matches the intended public route;
- intentional `robots` behavior;
- sitemap inclusion where the project uses a sitemap;
- semantic heading hierarchy with one clear page topic;
- crawlable navigation and meaningful link labels;
- meaningful image alt text or correct decorative treatment;
- Open Graph and equivalent social preview metadata;
- correct status codes, redirects, and 404 behavior;
- no accidental indexing of authenticated, private, duplicate, staging, test, or parameter-only pages.

Do not use metadata to claim facts that are absent from the visible page.

Reference:

- https://developers.google.com/search/docs/fundamentals/seo-starter-guide
- https://developers.google.com/search/docs/crawling-indexing/canonicalization
- https://developers.google.com/search/docs/crawling-indexing/robots/intro

## 7. Structured data contract

Structured data is a machine-readable representation of visible facts, not a place to add hidden marketing claims.

- Choose the narrowest correct Schema.org type.
- Keep values aligned with visible content.
- Use stable identifiers and canonical URLs.
- Include only reviews, ratings, prices, availability, authorship, dates, organizations, people, products, courses, events, FAQs, or other entities that are actually supported by the page and source evidence.
- Do not mark ordinary promotional copy as a review, FAQ, or fact-rich entity merely to seek a search feature.
- Validate syntax and then manually compare every material value with the rendered page.

Reference:

- https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- https://schema.org/docs/documents.html

## 8. LLM-readable public content

There is no universal guaranteed optimization switch for citation by language models. Build a clear, factual, crawlable public information surface instead.

Strong machine-readable and human-readable pages:

- name the organization, product, service, audience, and offer consistently;
- answer the page's primary question early in plain language;
- use semantic headings and short factual answer blocks;
- separate verified facts from claims, estimates, and future plans;
- show authorship, source links, proof, and meaningful update dates where relevant;
- keep important explanations in HTML rather than image-only, canvas-only, or video-only media;
- publish transcripts or summaries for important video/audio evidence;
- maintain coherent internal links between overview, detail, proof, policy, and contact surfaces;
- keep duplicate locale or parameter routes canonicalized intentionally;
- refresh material facts when they change rather than changing dates cosmetically.

An optional `llms.txt` file may summarize canonical public resources, but it is not a replacement for robots controls, sitemaps, semantic HTML, structured data, or factual content. Do not promise that it causes indexing or citation.

## 9. Asset provenance contract

For every non-trivial visual or media asset, record:

- file name and role;
- source category: supplied, commissioned, generated, licensed, or public-domain;
- source/owner or generation tool and model;
- prompt or brief reference for generated assets;
- creation or acquisition date;
- usage basis and material restrictions;
- human review status;
- original dimensions and final exported dimensions;
- output format and compression result;
- alt text or decorative classification;
- known brand, likeness, privacy, or factual-risk notes.

Never publish an asset that:

- contains private data or credentials;
- invents a customer, testimonial, award, certification, metric, product state, or interface result;
- copies a protected visual expression too closely;
- uses a person's likeness without the required authority;
- includes an unintended third-party logo or watermark;
- is available only from a temporary local path;
- is too large for its displayed role without responsive optimization.

## 10. Image-generation workflow

Use image generation to create original visual material, not to fabricate evidence.

1. Define the asset's role, aspect ratio, subject, art direction, palette, and no-go constraints.
2. Generate concept variants before binding one to the implementation.
3. Inspect text, hands/faces where present, logos, background details, and factual implications.
4. Reject misleading or trademark-contaminated outputs.
5. Record the selected prompt/tool/model and human review result.
6. Export only the dimensions and formats required by the responsive layout.
7. Verify the asset in the real page at every required viewport.

Dashboard screenshots, proof images, charts, testimonials, and before/after states must come from real verified states. Never replace them with generated approximations.

## 11. Release evidence

The release report must include:

- the signature moment and its reduced-motion result;
- screenshots at 320, 390, 768, 1366, and 1920 widths;
- at least one required non-Latin script screenshot when applicable;
- at least one RTL screenshot when applicable;
- title, description, canonical, robots, sitemap, social metadata, and structured-data results;
- semantic content check with scripts disabled or non-essential JavaScript blocked where practical;
- generated/third-party asset manifest;
- final asset sizes and critical-path impact;
- remaining risks and intentionally unsupported locales/states.

Release is blocked when any required script displays missing glyphs, RTL interaction order is incoherent, important content is not crawlable, structured data contradicts the page, provenance is unknown, or the signature effect breaks reduced motion or performance budgets.
