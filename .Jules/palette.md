## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-21 - Use Explicit Form Labels
**Learning:** Found that relying solely on placeholder text for form fields creates accessibility barriers. Explicit `<label>` elements are required for screen readers and improve the overall user experience.
**Action:** Form components throughout the codebase must use explicitly associated `<label>` elements (using `htmlFor` and `id`) with visual required indicators marked with `aria-hidden="true"`.
