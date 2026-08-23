## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-11 - Add Loading State to Delete Action
**Learning:** Destructive and asynchronous operations like property deletion lack visual loading states, creating ambiguity for the user during network requests.
**Action:** Always ensure asynchronous actions (e.g. DELETE) have disabled loading states, focus indicators, and visual feedback using a spinner or text change.
