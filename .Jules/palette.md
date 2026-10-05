## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2025-01-20 - Explicit Form Labels Over Placeholders
**Learning:** This app's form inputs (e.g., `LoginForm`) were relying entirely on `placeholder` attributes for context, which fails to provide a permanently visible label or accessible names for screen readers, diminishing overall accessibility.
**Action:** Consistently implement explicitly associated `<label>` elements (using `htmlFor` and `id`) with block-level styling and `aria-hidden` required asterisks across all forms instead of relying solely on placeholders.
