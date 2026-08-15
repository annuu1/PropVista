## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2023-08-15 - Delete Action Loading State Missing
**Learning:** Destructive actions like deleting a property lacked feedback and didn't prevent double submissions during the API call.
**Action:** Always add a loading state (`isDeleting`) and disable the button while an asynchronous delete operation is in progress to improve user feedback and prevent errors.
