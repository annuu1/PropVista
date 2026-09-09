## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2023-11-20 - Accessible Form Labels
**Learning:** Relied solely on `placeholder` attributes for form fields in auth pages, missing explicit label associations which hinders accessibility for screen readers and makes it harder for users to understand required fields.
**Action:** Always wrap form inputs with explicit `<label>` elements linked via `htmlFor` and `id`, and add a visible required indicator (e.g., a red asterisk) for required fields.
