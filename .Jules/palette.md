## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-19 - Explicit Labels for Form Accessibility
**Learning:** Relying solely on placeholders for form fields is an accessibility pattern violation in this application. Screen readers require explicitly associated `<label>` elements, and visual indicators for required fields are necessary for good UX.
**Action:** Form components throughout the codebase must use explicitly associated `<label>` elements (using `htmlFor` and `id`) with block-level styling, rather than relying solely on `placeholder` attributes. Required fields should include a visible indicator marked with `aria-hidden="true"`.
