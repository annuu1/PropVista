## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2023-10-24 - Explicit Form Labels
**Learning:** Relied solely on placeholder attributes for form inputs, which causes accessibility issues and violates UX best practices, especially when using generic form inputs in auth and login components.
**Action:** Always provide explicit `<label>` elements associated via `htmlFor` and `id` along with block-level styling and required indicators for all input fields.
