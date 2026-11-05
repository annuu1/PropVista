## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-11 - Add Loading State to Delete Actions
**Learning:** Found that delete buttons and other asynchronous actions lacked a loading state, which could lead to duplicated requests or user confusion if the action takes time. Importantly, wrapping the fetch in a `try...finally` block ensures the UI loading state is properly reset even if the request fails.
**Action:** Ensure all asynchronous action buttons include a loading state, disable the button during submission, and use a `try...finally` block to safely reset the loading state.
