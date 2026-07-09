# Context Budget and Error Prevention

Large website tasks can fail because the agent fills the context window or sends an oversized string to a tool or API. This is a process bug and must be managed.

## What `string_above_max_length` means

`string_above_max_length` usually means a request field exceeded the maximum allowed string size. Common causes:

- Pasting a huge file into one message or tool argument.
- Sending large generated HTML, CSS, logs, screenshots-as-text, traces, or dependency output in one payload.
- Trying to create or update too many large files through one API field.
- Asking a tool to process raw output instead of a summarized artifact.

## Prevention rules

- Write large content to files instead of chat.
- Split large documents by topic.
- Split large code changes by file or component.
- Summarize logs and keep only relevant lines.
- Do not paste minified bundles.
- Do not paste full browser traces or HAR files.
- Do not include screenshots as base64 in chat.
- Use artifact paths and concise summaries.

## What "Codex ran out of room" means

A context-window failure means the conversation plus tool results exceeded the model's usable context. It is not solved by trying harder in the same overloaded thread.

## Context-stable workflow

Use this workflow on long tasks:

1. Define the objective and success gates in a short file.
2. Keep a concise `worklog` or report artifact if needed.
3. Store screenshots, audits, and large outputs on disk.
4. Summarize only decisions, blockers, and changed files in chat.
5. Avoid repeated full-file reads.
6. Avoid dumping full command outputs.
7. Periodically create a compact handoff summary.
8. Start a new thread when the handoff summary is enough to continue safely.

## Tool-output discipline

For commands:

- Prefer targeted searches.
- Limit output.
- Avoid recursive listing of large repositories.
- Avoid verbose dependency or build logs unless debugging requires them.
- Redirect large reports to files.

For browser automation:

- Save screenshots as files.
- Report only pass/fail and key observations.
- Do not paste image data or full accessibility trees.

For GitHub or API calls:

- Create files in reasonable sizes.
- Chunk large content.
- Avoid one giant issue, comment, or file update.

## Memory rule for future agents

If a lesson is important, put it in a durable file, checklist, or template. Do not rely on chat memory.
