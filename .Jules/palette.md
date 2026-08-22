## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-22 - Destructive Action Feedback
**Learning:** Destructive actions (like delete buttons) lacking loading states can cause user uncertainty during slow network requests, and missing keyboard focus/ARIA labels impede accessibility.
**Action:** Ensure all destructive async actions have explicit loading feedback (text change + disabled state) and meet standard a11y criteria (aria-labels and visible focus states).
