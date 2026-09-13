## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-11 - Add Explicit Labels to Forms
**Learning:** Found that some forms (like the login form) relied solely on `placeholder` attributes instead of `<label>` elements, causing accessibility issues for screen readers and reducing the clickable area for focus.
**Action:** Always associate input fields with explicit `<label>` elements using `htmlFor` and `id`. Include a visible indicator (like an asterisk with `aria-hidden="true"`) for required fields.
