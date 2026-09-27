## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-09-27 - Accessible Labels for Auth Forms
**Learning:** Found that auth forms relied solely on placeholders for labels, which is a known accessibility issue as screen readers and users lose context once they start typing. Also, asterisks for required fields create screen-reader noise without 'aria-hidden'.
**Action:** Form components throughout the codebase must use explicitly associated `<label>` elements (using `htmlFor` and `id`) rather than relying solely on `placeholder` attributes. Required fields should include a visible indicator marked with `aria-hidden="true"`.
