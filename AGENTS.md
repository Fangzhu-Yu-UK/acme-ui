# Team rules

These rules apply to every change in acme-ui.

## Accessible names

Every interactive element needs an accessible name. That includes buttons, links, inputs, dialogs, and calendar controls.

- A text button gets its name from its visible label.
- An icon-only button has no visible text, so it must set `aria-label`. `Button` requires that label when `iconOnly` is true, and it rejects an empty one.
- A dialog is named by its title (`aria-labelledby`). The close button is an icon-only button whose name comes from the translations file.
- The date field is named by its label. The calendar trigger, previous month, next month, and each day button have names from the translations file.

Do not ship a control that a screen reader would announce without a name.

## No hardcoded user-facing strings

Visible text and accessible names that this library produces come from `src/i18n/messages.ts`.

- English (`en`) and German (`de`) are both required. Add a key to both locales in the same change.
- Components, stories, and tests read copy with `getMessages` or `useMessages`.
- A caller may pass a label or a dialog title. That string is the caller's responsibility. Do not add an English fallback literal in the component.

## Checks

- `npm test` runs the unit tests and the axe accessibility tests.
- `npm run test:unit` and `npm run test:a11y` run those suites separately. Pull requests run both.
- Storybook is how each component is reviewed in the browser. The locale toolbar switches the translations between English and German.
