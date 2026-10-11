## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-11 - Add Accessible Labels to Forms
**Learning:** Found that auth forms were relying solely on placeholders instead of explicitly associated form labels.
**Action:** Form components must use explicitly associated `<label>` elements (using `htmlFor` and `id`) instead of relying solely on `placeholder` attributes. Required fields should include a visible indicator, such as a red asterisk, marked with `aria-hidden="true"` for screen readers.
