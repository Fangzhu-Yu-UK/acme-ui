import { configureAxe } from 'jest-axe';

// Components are not full pages, so the landmark region rule does not apply.
// Color contrast stays off: jsdom cannot measure rendered text the way a browser does.
export const runAxe = configureAxe({
  rules: {
    region: { enabled: false },
  },
});
