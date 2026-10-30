## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-30 - Delete Property Async State UX
**Learning:** Found that the property delete button lacked a disabled state during the asynchronous network request, risking duplicate submissions and permanent UI blockages if the request failed without a safe reset mechanism.
**Action:** Always wrap asynchronous destructive UI operations in a `try...finally` block to ensure disabled loading states are safely reset, providing clear visual feedback and screen reader support (aria-label).
