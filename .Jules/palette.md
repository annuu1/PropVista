## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2024-05-19 - Explicit Form Labels
**Learning:** Found that primary authentication forms (login and register) were relying solely on placeholders without explicit `<label>` elements, creating a significant accessibility barrier.
**Action:** Always ensure that form inputs have explicitly associated `<label>` elements using `htmlFor` matching the input's `id`, rather than relying just on placeholders.
