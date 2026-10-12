## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2024-05-18 - Destructive Action Feedback
**Learning:** Found that the property delete action button on the dashboard lacked an accessible loading state, leaving users without visual feedback during asynchronous deletion and risking accidental double-clicks.
**Action:** Implemented a disabled loading state (`disabled:opacity-50 disabled:cursor-not-allowed`) along with an explicit `aria-label` for screen readers, establishing a pattern that all destructive async operations must provide visual and accessible feedback.
