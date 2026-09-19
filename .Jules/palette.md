## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2024-12-05 - Missing explicit form labels
**Learning:** Found that auth forms (e.g., LoginForm) were relying solely on placeholders without explicit `<label>` elements, causing accessibility issues for screen readers.
**Action:** Always wrap or connect form fields with explicitly associated `<label>` elements using `htmlFor` and `id`, and include a visible indicator for required fields with `aria-hidden="true"`.
