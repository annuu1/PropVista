## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2024-05-18 - Add Explicit Labels to Auth Forms
**Learning:** Found that auth forms were missing explicit labels, relying solely on placeholders which hurts accessibility.
**Action:** Always use explicitly associated <label> elements (using htmlFor and id) rather than relying solely on placeholder attributes.
