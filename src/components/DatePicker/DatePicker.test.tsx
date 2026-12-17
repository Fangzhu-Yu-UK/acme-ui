import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { formatMessage, getMessages, type Locale } from '../../i18n/messages';
import { DatePicker } from './DatePicker';

const sample = new Date(2026, 5, 15);

function dayLabel(locale: Locale, date: Date) {
  const messages = getMessages(locale);
  return formatMessage(messages.datePicker.dayLabel, {
    weekday: messages.datePicker.weekdaysLong[date.getDay()],
    month: messages.datePicker.months[date.getMonth()],
    day: String(date.getDate()),
    year: String(date.getFullYear()),
  });
}

function monthLabel(locale: Locale, date: Date) {
  const messages = getMessages(locale);
  return formatMessage(messages.datePicker.monthYear, {
    month: messages.datePicker.months[date.getMonth()],
    year: String(date.getFullYear()),
  });
}

function renderPicker(locale: Locale, onChange = vi.fn()) {
  render(
    <LocaleProvider locale={locale}>
      <DatePicker locale={locale} defaultValue={sample} onChange={onChange} />
    </LocaleProvider>,
  );
  return { messages: getMessages(locale), onChange };
}

describe('DatePicker', () => {
  it('shows the English field from translations', () => {
    const messages = getMessages('en');
    render(
      <LocaleProvider locale="en">
        <DatePicker />
      </LocaleProvider>,
    );
    const field = screen.getByLabelText(messages.datePicker.label);
    expect(field).toHaveAttribute('placeholder', messages.datePicker.placeholder);
    expect(screen.getByRole('button', { name: messages.datePicker.openCalendar })).toBeInTheDocument();
  });

  it('formats a selected date for each locale', () => {
    const english = renderPicker('en');
    expect(screen.getByLabelText(english.messages.datePicker.label)).toHaveValue('06/15/2026');
  });

  it('formats a selected date in German', () => {
    const german = renderPicker('de');
    expect(screen.getByLabelText(german.messages.datePicker.label)).toHaveValue('15.06.2026');
    expect(screen.getByRole('button', { name: german.messages.datePicker.openCalendar })).toBeInTheDocument();
  });

  it('selects a day and announces the month in English', async () => {
    const { messages, onChange } = renderPicker('en');
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: messages.datePicker.openCalendar }));
    expect(screen.getByRole('dialog', { name: messages.datePicker.calendar })).toBeInTheDocument();
    expect(screen.getByText(monthLabel('en', sample))).toBeInTheDocument();
    expect(screen.getByRole('button', { name: messages.datePicker.previousMonth })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: messages.datePicker.nextMonth })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: dayLabel('en', new Date(2026, 5, 16)) }));
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 5, 16));
    expect(screen.getByLabelText(messages.datePicker.label)).toHaveValue('06/16/2026');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('moves between months and selects a day in German', async () => {
    const { messages, onChange } = renderPicker('de');
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: messages.datePicker.openCalendar }));
    expect(screen.getByText(monthLabel('de', sample))).toBeInTheDocument();
    expect(screen.getByText(messages.datePicker.weekdaysShort[1])).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: messages.datePicker.nextMonth }));
    expect(screen.getByText(monthLabel('de', new Date(2026, 6, 1)))).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: dayLabel('de', new Date(2026, 6, 4)) }));
    expect(onChange).toHaveBeenCalledWith(new Date(2026, 6, 4));
    expect(screen.getByLabelText(messages.datePicker.label)).toHaveValue('04.07.2026');
  });

  it('clears the value with the translated action', async () => {
    const { messages, onChange } = renderPicker('en');
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: messages.datePicker.openCalendar }));
    await user.click(screen.getByRole('button', { name: messages.datePicker.clear }));
    expect(onChange).toHaveBeenCalledWith(null);
    expect(screen.getByLabelText(messages.datePicker.label)).toHaveValue('');
  });
});
