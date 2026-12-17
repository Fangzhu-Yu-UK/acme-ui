import preview from '../../../.storybook/preview';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { DatePicker } from './DatePicker';

const meta = preview.meta({
  title: 'Components/DatePicker',
  component: DatePicker,
  decorators: [
    (Story) => (
      <div style={{ minHeight: 420 }}>
        <Story />
      </div>
    ),
  ],
});

export const Empty = meta.story({
  render: () => <DatePicker />,
});

export const WithValue = meta.story({
  name: 'With value',
  render: () => <DatePicker defaultValue={new Date(2026, 5, 15)} />,
});

export const German = meta.story({
  render: () => (
    <LocaleProvider locale="de">
      <DatePicker locale="de" defaultValue={new Date(2026, 5, 15)} />
    </LocaleProvider>
  ),
});
