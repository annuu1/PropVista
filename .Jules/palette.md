## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2025-02-24 - Form Inputs Require Explicit Labels
**Learning:** Found that auth forms (login and registration) relied solely on placeholders for input identification, which is not fully accessible. Screen readers and users navigating via keyboard benefit significantly from explicit `<label>` elements linked to inputs via `htmlFor` and `id`.
**Action:** Always verify that form `<Input>` components are accompanied by explicit, block-styled `<label>` elements. Use a visible "required" indicator (like a red asterisk) masked from screen readers (`aria-hidden="true"`) for required fields.
