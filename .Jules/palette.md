## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-11 - Add Loading State to Delete Property Button
**Learning:** Found that the destructive `DeletePropertyButton` in the dashboard lacked a loading state, which could lead to multiple delete requests if clicked repeatedly during a slow network response. It also missed an ARIA label for accessibility.
**Action:** Always ensure destructive async actions like deletions have visual loading states (`disabled={isDeleting}`), descriptive text ("Deleting..."), and `aria-label` attributes for screen readers.
