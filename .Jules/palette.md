## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2024-10-17 - Add Explicit Labels to Forms
**Learning:** Found that auth forms were using placeholders instead of explicit labels, which is an accessibility anti-pattern.
**Action:** Always ensure that form inputs have explicitly associated `<label>` elements with `htmlFor` and `id` attributes.
