## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-20 - Proper Form Label Styling
**Learning:** In this app's design system, adding explicit `<label>` elements without `className="block"` can cause inline rendering regressions alongside the inputs.
**Action:** Always ensure explicitly associated `<label>` elements have block-level styling and include a visible indicator for required fields marked with `aria-hidden="true"` for screen readers.
