## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-09-06 - Ensure Forms Have Accessible Labels
**Learning:** Found that auth forms (login and register) were relying only on `placeholder` attributes, failing to provide screen readers context and causing issues when input loses focus.
**Action:** Always ensure that form inputs have explicitly associated `<label>` elements via the `htmlFor` property mapped to the input's `id`. For required fields, a visible indicator like a red asterisk improves usability.
