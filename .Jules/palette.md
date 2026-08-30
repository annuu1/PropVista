## 2026-08-10 - Add Loading State to Auth Forms\n**Learning:** Found that auth forms were missing loading states, allowing potential double submissions and causing confusion on slow networks.\n**Action:** Always verify asynchronous form submissions have disabled loading states and visual feedback.

## 2026-08-11 - Missing Label Elements on Auth Forms
**Learning:** Found that auth components like login and registration forms rely on placeholders instead of explicit `<label>` elements, leading to a poor accessibility score and making them hard to use with screen readers.
**Action:** Add explicit `<label>` tags with `htmlFor` associated to `Input` fields matching their `id`s across forms.
