## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2026-09-18 - Missing Explicit Labels in Forms
**Learning:** Found that auth forms relied solely on placeholder text for inputs, which poses an accessibility issue for screen readers and affects UX when fields are populated.
**Action:** Always verify that input fields have explicitly associated `<label>` elements using `htmlFor` and `id` attributes, rather than relying on placeholders.
