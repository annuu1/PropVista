## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-09-02 - Destructive UI Actions Missing Loading States
**Learning:** Destructive actions like deleting a property lacked loading states in their dedicated buttons (e.g., `DeletePropertyButton`), potentially leading to user uncertainty and multiple clicks while waiting for the API to respond.
**Action:** Ensure all asynchronous destructive buttons have a `disabled` state and clear visual feedback (e.g., 'Deleting...') while the operation is in progress.
