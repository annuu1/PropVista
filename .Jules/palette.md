## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-09-20 - Missing Form Labels
**Learning:** The project's form components frequently rely solely on `placeholder` attributes instead of proper `<label>` tags. This creates an accessibility barrier since screen readers cannot accurately announce inputs, and keyboard users lack a larger clickable target.
**Action:** Always wrap form inputs in a layout container and add explicitly associated `<label>` elements (using `htmlFor` and `id`). Include a visible indicator, such as a red asterisk, marked with `aria-hidden="true"` for required fields.
