## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-29 - Explicit Form Labels for A11y
**Learning:** Found that multiple form components (e.g., login, register, enquiry forms) throughout the codebase frequently lack proper `<label>` elements and rely solely on `placeholder` attributes. Screen readers require explicitly associated labels using `htmlFor` and `id` attributes to correctly identify input fields.
**Action:** Always wrap input fields with explicit `<label>` elements linking to the input via `htmlFor` and `id` attributes, especially in new form components or when modifying existing ones.
