## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-11 - Explicit Form Labels
**Learning:** Found that form fields (like in the login form) were relying entirely on placeholders for identification, which provides poor context for screen readers and disappears upon typing.
**Action:** Form components throughout the codebase must use explicitly associated `<label>` elements (using `htmlFor` and `id`) rather than relying solely on `placeholder` attributes. Required fields should include a visible indicator, such as a red asterisk, marked with `aria-hidden="true"` for screen readers.
