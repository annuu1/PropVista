## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2024-05-18 - [Form Accessibility Defaults]
**Learning:** Found multiple instances where forms relied entirely on placeholder text rather than explicit labels, causing accessibility failures for screen readers.
**Action:** Enforce a standard pattern of explicitly associated `<label>` (using `htmlFor` and `id`) along with visually distinct, aria-hidden required indicators for all form inputs.
