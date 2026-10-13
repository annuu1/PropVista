## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-13 - Explicit Labels for Auth Forms
**Learning:** Relying purely on placeholders for form inputs is an accessibility pattern violation in this app. Forms required explicit labels for full screen reader support and better UX.
**Action:** Ensure all form components utilize explicit `<label>` elements associated with inputs via `htmlFor` and `id`, along with block-level styling and required indicators.
