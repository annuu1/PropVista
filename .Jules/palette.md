## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-27 - Prevent Double Submissions on Delete Actions
**Learning:** Destructive actions like deleting a property lacked loading states, which can cause double-firing of deletion API calls and poor user feedback while the request processes.
**Action:** Add disabled/loading state and appropriate ARIA attributes for all destructive action buttons that rely on network requests.
