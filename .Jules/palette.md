## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2026-08-11 - Add Accessible Form Labels to Auth Forms
**Learning:** Discovered a recurring pattern where forms throughout the codebase (like the login form) lack proper `<label>` elements and rely solely on `placeholder` attributes, which impairs screen reader accessibility and overall UX.
**Action:** When implementing or updating forms, always ensure accessible `<label>` elements are associated with inputs via matching `htmlFor` and `id` attributes instead of just relying on placeholders.
