## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2026-09-10 - Form Labels and Accessibility
**Learning:** Found that auth forms were relying solely on placeholders without explicit `<label>` elements, causing accessibility issues.
**Action:** Always verify form inputs have explicit `<label>` elements associated with them via `htmlFor` and `id` attributes. Required fields should have a visible indicator (like an asterisk) marked with `aria-hidden="true"`.
