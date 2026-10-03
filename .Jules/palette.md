## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-10-03 - Explicit Form Labels for Accessibility
**Learning:** Relying solely on `placeholder` attributes for inputs provides poor accessibility and context, especially on mobile. Explicit `<label>` elements linked via `htmlFor` are required for screen readers and better UX.
**Action:** Ensure all form inputs have associated block-level `<label>` elements, and explicitly mark required fields with an `aria-hidden` asterisk indicator.
