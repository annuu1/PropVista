## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2025-01-20 - Missing Form Labels Pattern
**Learning:** Many form components (like enquiry forms) in the codebase rely solely on placeholders for input identification, which completely fails screen readers and hurts keyboard accessibility. This is a recurring technical debt pattern.
**Action:** Always verify that input fields have explicit `<label>` elements with valid `htmlFor` attributes matching the input's `id`. Do not rely solely on placeholders.
