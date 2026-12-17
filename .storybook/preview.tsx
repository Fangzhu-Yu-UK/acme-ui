import { definePreview } from '@storybook/react-vite';
import { LocaleProvider } from '../src/i18n/LocaleProvider';
import type { Locale } from '../src/i18n/messages';
import '../src/styles/base.css';
import './preview.css';

function readLocale(value: unknown): Locale {
  return value === 'de' ? 'de' : 'en';
}

export default definePreview({
  addons: [],
  parameters: {
    layout: 'centered',
  },
  initialGlobals: {
    locale: 'en',
  },
  globalTypes: {
    locale: {
      description: 'Locale',
      toolbar: {
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'de', title: 'Deutsch' },
        ],
        dynamicTitle: true,
      },
    },
  },
  decorators: [
    (Story, context) => (
      <LocaleProvider locale={readLocale(context.globals.locale)}>
        <Story />
      </LocaleProvider>
    ),
  ],
});
