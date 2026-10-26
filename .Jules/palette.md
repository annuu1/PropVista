## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2023-10-26 - Destructive Action Loading States
**Learning:** Found that destructive asynchronous UI operations (like the delete property button) in the dashboard lacked disabled loading states, explicit visual feedback, and `aria-label` attributes. This could lead to duplicate requests and poor accessibility.
**Action:** Always implement disabled loading states with explicit visual feedback (e.g., dynamic text like 'Deleting...') and appropriate `aria-label` attributes on destructive buttons to prevent duplicate submissions and ensure screen reader accessibility.
