## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2024-05-15 - Delete Button Loading State UX
**Learning:** Found that raw destructive actions like Delete lacked disabled states during async operations, which could lead to redundant API calls and poor user feedback.
**Action:** When adding destructive buttons, always include `disabled={isProcessing}` states and visual feedback (e.g. changing text to "Deleting...") to improve accessibility and prevent double clicks.
