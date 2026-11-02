## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2024-05-18 - Input Fields Missing Labels
**Learning:** Found that some form components (like LoginForm) were relying solely on placeholders without explicitly associated `<label>` elements, harming screen reader support and general usability.
**Action:** Always ensure inputs have `<label>` elements explicitly tied with `htmlFor` and `id`. Mark required fields visually and set `aria-hidden="true"` on the asterisk.
