import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { getMessages } from '../../i18n/messages';
import { runAxe } from '../../test/axe';
import { DatePicker } from './DatePicker';

describe('DatePicker accessibility', () => {
  it('has no axe violations when closed', async () => {
    const messages = getMessages('en');
    const { baseElement } = render(
      <LocaleProvider locale="en">
        <DatePicker defaultValue={new Date(2026, 5, 15)} />
      </LocaleProvider>,
    );
    expect(screen.getByRole('button', { name: messages.datePicker.openCalendar })).toHaveAccessibleName(
      messages.datePicker.openCalendar,
    );
    expect(await runAxe(baseElement)).toHaveNoViolations();
  });

  it('has no axe violations when the calendar is open', async () => {
    const messages = getMessages('de');
    const user = userEvent.setup();
    const { baseElement } = render(
      <LocaleProvider locale="de">
        <DatePicker locale="de" defaultValue={new Date(2026, 5, 15)} />
      </LocaleProvider>,
    );
    await user.click(screen.getByRole('button', { name: messages.datePicker.openCalendar }));
    const buttons = screen.getAllByRole('button');
    for (const button of buttons) {
      expect(button).toHaveAccessibleName();
    }
    expect(await runAxe(baseElement)).toHaveNoViolations();
  });
});
