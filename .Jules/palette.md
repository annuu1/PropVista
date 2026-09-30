## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2024-05-18 - Use explicit block labels for form inputs
**Learning:** Found that auth forms and other basic forms were missing explicit `<label>` elements, relying entirely on `placeholder` attributes. This breaks accessibility for screen readers and reduces usability when fields are filled.
**Action:** Always wrap form inputs in a container with a properly associated explicit block-level `<label>` (using `htmlFor` matching the input `id`), and visibly mark required fields.
