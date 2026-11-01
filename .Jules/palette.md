## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.
## 2023-11-01 - Add Explicit Labels to Inputs
**Learning:** Found that auth forms were missing explicitly associated `<label>` elements for screen readers. Using only placeholders hurts accessibility.
**Action:** Always verify form inputs have explicit label associations via `htmlFor` and `id` and visual required indicators marked with `aria-hidden="true"`.
