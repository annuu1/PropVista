## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-11-06 - Use explicit labels over placeholders
**Learning:** Relying solely on placeholders for form inputs is an accessibility anti-pattern. Placeholders disappear on typing, making it hard for users with cognitive issues to remember what the field is for, and they are not always announced properly by screen readers.
**Action:** Form components must use explicitly associated `<label>` elements (using `htmlFor` and `id`). Ensure labels have block-level styling to prevent inline visual rendering regressions, and include an `aria-hidden="true"` red asterisk for required fields.
