## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2024-08-20 - Ensure Disabled Loading States For Destructive Actions
**Learning:** Destructive actions like deletion previously did not inform the user that the background action is executing which can lead to users double clicking and sending repeated requests.
**Action:** Add visual loading feedback like 'Deleting...' and immediately disable interactive buttons for destructive operations while the API executes to prevent duplicate submissions and give user peace of mind.
