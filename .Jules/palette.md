## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-18 - Prevent Duplicate Destructive Actions
**Learning:** Found that delete actions lacked disabled loading states, allowing potential double submissions and failing to provide feedback on slow networks for destructive actions.
**Action:** Ensure all asynchronous destructive actions, especially those outside of typical forms (like standalone delete buttons), implement disabled states and text/visual feedback during the fetch operation.
