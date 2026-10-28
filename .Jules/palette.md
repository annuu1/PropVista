## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2023-10-28 - Always Handle Async Loading States with Try-Finally
**Learning:** Found that async operations modifying loading states (like delete buttons) can leave the UI permanently disabled if the network request fails and the loading state isn't reset.
**Action:** Always wrap network requests in a `try...finally` block when toggling disabled loading states to ensure the state is safely reset regardless of success or failure.
