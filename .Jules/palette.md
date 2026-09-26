## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-09-26 - Missing Explicit Labels for Form Inputs
**Learning:** Found that key forms like login and enquiry were omitting explicit `<label>` elements and only relying on `placeholder` properties, which makes forms inaccessible for screen readers. Required field indicators were missing explicitly on the labels.
**Action:** Always verify that form components throughout the codebase use explicitly associated `<label>` elements with `htmlFor` and `id` properties. Always include a visible indicator for required fields (e.g., a red asterisk) marked with `aria-hidden="true"`.
