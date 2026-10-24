## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-24 - [Forms Accessibility]
**Learning:** Forms relying solely on placeholders lack accessibility. Explicitly associated labels with block-level styling and required indicators significantly improve usability.
**Action:** Ensure all form components use explicit labels (`htmlFor` and `id`) and `aria-hidden="true"` asterisks for required fields.
