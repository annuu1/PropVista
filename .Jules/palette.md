## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2024-05-24 - Accessibility Labels for Form Inputs
**Learning:** React elements without explicitly associated `<label>`s can trigger screen-reader issues and fail manual UX checks.
**Action:** Ensure all form components utilize `<label>` tags with `htmlFor` matching the associated input's `id` instead of merely using placeholders, with any required indicator (like `*`) hidden using `aria-hidden="true"`.
