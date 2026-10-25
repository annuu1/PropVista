## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2023-10-25 - Explicit Labels Instead of Placeholders
**Learning:** Found that multiple forms (login, register, enquiry, lead capture) relied solely on placeholders for input identification, which is poor for accessibility and usability (placeholders disappear when typing).
**Action:** Form components throughout the codebase must use explicitly associated `<label>` elements (using `htmlFor` and `id`) rather than relying solely on `placeholder` attributes. Required fields should include a visible indicator marked with `aria-hidden="true"`.
