## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-11 - Enforce Block-Level Styling for Form Labels
**Learning:** Found that adding labels to existing components (like Inputs) without block-level styling causes inline visual rendering regressions within this specific design system.
**Action:** Always ensure labels added to form fields use block-level styling (e.g., `className="block"`) to prevent layout breakages alongside their corresponding inputs.
