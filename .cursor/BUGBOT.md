# Review rules

Flag these in components, stories, and tests under `src/`.

## Hardcoded user-facing English

Visible text and accessible names this library produces come from `src/i18n/messages.ts`.

- Flag a user-facing English string literal in a component, story, or test. That includes JSX text, `aria-label`, placeholder text, `title`, `alt`, dialog titles, button labels, and calendar control names.
- Copy must be read with `getMessages` or `useMessages`.
- Flag an English fallback in a component, such as `label ?? 'Date'` or `aria-label="Close"`. A label or dialog title passed in by the caller is the caller's string. Do not flag that prop, and do not accept an English fallback for it.
- A new message key must be added to both `en` and `de` in the same change. Flag a key added to only one locale.
- Do not flag developer-only text: thrown errors, CSS class names, test ids, variant names, or type names.

## Buttons without an accessible name

Every button needs a name a screen reader can announce.

- A text button gets its name from its visible label. Flag a button whose visible text is missing.
- An icon-only button has no visible text, so it must set `aria-label` to a non-empty string from the translations file. Flag `iconOnly` when `aria-label` is missing, empty, or only whitespace.
- Flag a native `<button>` that has neither visible text nor a non-empty `aria-label` or `aria-labelledby`.
- The dialog close button is icon-only. Its name must come from the translations file (`messages.dialog.close`).
