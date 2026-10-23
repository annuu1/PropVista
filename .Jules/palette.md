## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-23 - Form Inputs Require Explicit Labels
**Learning:** Relying solely on placeholders for form inputs harms screen reader accessibility and usability. Replacing them with explicit block-level `<label>` elements with `htmlFor` properties ensures robust accessibility and clear input association.
**Action:** Always include explicitly associated, block-level labels for form inputs, along with `aria-hidden` indicators for required fields, instead of just using placeholders.
