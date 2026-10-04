## 2026-08-10 - Add Loading State to Auth Forms
**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.
**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2025-02-20 - Explicit Form Labels for Accessibility
**Learning:** Found that some forms (e.g., login) were relying on `placeholder` attributes instead of `<label>` elements for field identification, which negatively affects screen readers and usability when typing.
**Action:** Always ensure inputs have explicit `<label>` elements associated using `htmlFor` and `id`, and provide visible, accessible indicators for required fields (e.g., `<span aria-hidden="true">*</span>`).