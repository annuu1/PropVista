## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2024-09-08 - Explicit Form Labels for Accessibility
**Learning:** Relied on placeholder text as the only label in forms, which is a significant accessibility technical debt. Screen readers rely on explicit `<label>` tags.
**Action:** Form components should use explicitly associated `<label>` elements with `htmlFor` matching input `id` rather than relying solely on `placeholder` attributes. Required fields should also include a visible indicator, such as a red asterisk.
