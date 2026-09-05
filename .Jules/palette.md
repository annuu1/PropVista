## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.


## 2026-09-05 - Add Explicit Labels to Auth Forms
**Learning:** Form components (such as login) lack proper `<label>` elements and rely solely on `placeholder` attributes. This represents a recurring accessibility (a11y) technical debt area to target for UX improvements.
**Action:** Ensure that form inputs have explicitly associated `<label>` elements with `htmlFor` matching the input's `id`.
