## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2024-05-24 - Async Button Disabled State Reliability
**Learning:** When implementing disabled loading states for asynchronous destructive actions (like deleting items via fetch), throwing an unhandled error inside the fetch operation can cause the component state to permanently hang in the "loading/disabled" state if the state reset is placed only on the success path.
**Action:** Always wrap asynchronous network requests in a `try...finally` block within the event handler to guarantee that `setLoading(false)` (or `setIsDeleting(false)`) executes regardless of whether the fetch succeeds or fails.
