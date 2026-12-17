import { useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '../../icons/Icons';
import { useLocale, useMessages } from '../../i18n/LocaleProvider';
import { formatMessage, weekStartsOn, type Locale } from '../../i18n/messages';
import { Button } from '../Button/Button';
import {
  addDays,
  addMonths,
  buildCalendar,
  isSameDay,
  pad,
  parseDateKey,
  startOfDay,
  startOfMonth,
  toDateKey,
} from './dates';
import './DatePicker.css';

export type DatePickerProps = {
  locale?: Locale;
  value?: Date | null;
  defaultValue?: Date | null;
  onChange?: (date: Date | null) => void;
  label?: string;
  name?: string;
  isDisabled?: boolean;
};

export function DatePicker({
  locale,
  value,
  defaultValue = null,
  onChange,
  label,
  name,
  isDisabled = false,
}: DatePickerProps) {
  const messages = useMessages(locale);
  const activeLocale = useLocale(locale);
  const inputId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const popoverRef = useRef<HTMLDivElement>(null);
  const isControlled = value !== undefined;
  const [uncontrolled, setUncontrolled] = useState<Date | null>(defaultValue);
  const selected = isControlled ? (value ?? null) : uncontrolled;
  const [open, setOpen] = useState(false);
  const [visibleMonth, setVisibleMonth] = useState(() => startOfMonth(selected ?? new Date()));
  const [focusDate, setFocusDate] = useState<Date | null>(null);
  const weekStart = weekStartsOn[activeLocale];
  const days = buildCalendar(visibleMonth, weekStart);
  const weekdayLabels = [
    ...messages.datePicker.weekdaysShort.slice(weekStart),
    ...messages.datePicker.weekdaysShort.slice(0, weekStart),
  ];

  function update(next: Date | null) {
    if (!isControlled) {
      setUncontrolled(next);
    }
    onChange?.(next);
  }

  function openCalendar() {
    if (isDisabled) {
      return;
    }
    const anchor = selected ?? startOfDay(new Date());
    setVisibleMonth(startOfMonth(anchor));
    setFocusDate(anchor);
    setOpen(true);
  }

  function closeCalendar() {
    setOpen(false);
    setFocusDate(null);
  }

  function selectDay(day: Date) {
    update(startOfDay(day));
    closeCalendar();
  }

  useEffect(() => {
    if (!open) {
      return;
    }

    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) {
        closeCalendar();
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        closeCalendar();
      }
    }

    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown, true);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open || !focusDate) {
      return;
    }
    popoverRef.current?.querySelector<HTMLButtonElement>(`[data-date="${toDateKey(focusDate)}"]`)?.focus();
  }, [open, focusDate]);

  function shiftFocus(amount: number) {
    const activeKey =
      document.activeElement instanceof HTMLElement ? document.activeElement.dataset.date : undefined;
    const current = activeKey
      ? parseDateKey(activeKey)
      : (focusDate ?? selected ?? startOfDay(new Date()));
    const next = addDays(current, amount);
    setFocusDate(next);
    setVisibleMonth(startOfMonth(next));
  }

  function onGridKeyDown(event: ReactKeyboardEvent<HTMLDivElement>) {
    const deltas: Record<string, number> = {
      ArrowLeft: -1,
      ArrowRight: 1,
      ArrowUp: -7,
      ArrowDown: 7,
    };
    const delta = deltas[event.key];
    if (delta === undefined) {
      return;
    }
    event.preventDefault();
    shiftFocus(delta);
  }

  const fieldValue = selected
    ? formatMessage(messages.datePicker.datePattern, {
        day: pad(selected.getDate()),
        month: pad(selected.getMonth() + 1),
        year: String(selected.getFullYear()),
      })
    : '';

  const monthLabel = formatMessage(messages.datePicker.monthYear, {
    month: messages.datePicker.months[visibleMonth.getMonth()],
    year: String(visibleMonth.getFullYear()),
  });

  const today = startOfDay(new Date());

  return (
    <div className="acme-DatePicker" lang={activeLocale} ref={rootRef}>
      <label className="acme-DatePicker-label" htmlFor={inputId}>
        {label ?? messages.datePicker.label}
      </label>
      <div className="acme-DatePicker-control">
        <input
          id={inputId}
          className="acme-DatePicker-input"
          name={name}
          readOnly
          disabled={isDisabled}
          value={fieldValue}
          placeholder={messages.datePicker.placeholder}
          onClick={openCalendar}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown' || event.key === 'Enter' || event.key === ' ') {
              event.preventDefault();
              openCalendar();
            }
          }}
        />
        <Button
          iconOnly
          variant="secondary"
          size="s"
          className="acme-DatePicker-trigger"
          aria-label={messages.datePicker.openCalendar}
          aria-haspopup="dialog"
          aria-expanded={open}
          disabled={isDisabled}
          onClick={() => (open ? closeCalendar() : openCalendar())}
        >
          <CalendarIcon />
        </Button>
      </div>
      {open ? (
        <div
          ref={popoverRef}
          className="acme-DatePicker-popover"
          role="dialog"
          aria-label={messages.datePicker.calendar}
        >
          <div className="acme-DatePicker-nav">
            <Button
              iconOnly
              variant="secondary"
              size="s"
              aria-label={messages.datePicker.previousMonth}
              onClick={() => setVisibleMonth((month) => addMonths(month, -1))}
            >
              <ChevronLeftIcon />
            </Button>
            <div className="acme-DatePicker-month" aria-live="polite">
              {monthLabel}
            </div>
            <Button
              iconOnly
              variant="secondary"
              size="s"
              aria-label={messages.datePicker.nextMonth}
              onClick={() => setVisibleMonth((month) => addMonths(month, 1))}
            >
              <ChevronRightIcon />
            </Button>
          </div>
          <div className="acme-DatePicker-grid" onKeyDown={onGridKeyDown}>
            {weekdayLabels.map((weekday) => (
              <div key={weekday} className="acme-DatePicker-weekday" aria-hidden="true">
                {weekday}
              </div>
            ))}
            {days.map((day) => {
              const isSelected = selected ? isSameDay(day, selected) : false;
              const isToday = isSameDay(day, today);
              const outside = day.getMonth() !== visibleMonth.getMonth();
              const dayLabel = formatMessage(messages.datePicker.dayLabel, {
                weekday: messages.datePicker.weekdaysLong[day.getDay()],
                month: messages.datePicker.months[day.getMonth()],
                day: String(day.getDate()),
                year: String(day.getFullYear()),
              });
              return (
                <button
                  key={toDateKey(day)}
                  type="button"
                  className={[
                    'acme-DatePicker-day',
                    outside ? 'acme-DatePicker-day--outside' : '',
                    isToday ? 'acme-DatePicker-day--today' : '',
                    isSelected ? 'acme-DatePicker-day--selected' : '',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                  data-date={toDateKey(day)}
                  aria-label={dayLabel}
                  aria-pressed={isSelected}
                  onClick={() => selectDay(day)}
                >
                  {day.getDate()}
                </button>
              );
            })}
          </div>
          <div className="acme-DatePicker-actions">
            <Button
              variant="secondary"
              size="s"
              onClick={() => {
                update(null);
                closeCalendar();
              }}
            >
              {messages.datePicker.clear}
            </Button>
            <Button
              variant="secondary"
              size="s"
              onClick={() => {
                update(today);
                closeCalendar();
              }}
            >
              {messages.datePicker.today}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
