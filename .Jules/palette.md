## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2023-10-24 - Explicit Form Labels
**Learning:** Found that some forms relied solely on placeholders for input identification, which is not accessible for screen readers and disappears upon typing.
**Action:** Always use explicit `<label>` elements with `htmlFor` associated to the input's `id`.
