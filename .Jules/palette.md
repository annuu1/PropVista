## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-10 - Add Labels to Auth Forms
**Learning:** Discovered inputs in auth forms were relying solely on placeholders for identification, missing explicitly associated label tags which is crucial for screen reader users and those requiring larger tap targets.
**Action:** Form fields throughout the application should always have explicit labels linked via the `htmlFor` attribute matching the input `id`, along with accessible required indicators if necessary.
