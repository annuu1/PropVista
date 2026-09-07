## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-09-07 - Explicit Form Labels over Placeholders
**Learning:** Relying solely on placeholders for form fields is an accessibility technical debt, as screen readers may not reliably read them, and they disappear when typing.
**Action:** Form components throughout the codebase must use explicitly associated `<label>` elements (using `htmlFor` and `id`), and required fields should include a visible indicator like a red asterisk.
