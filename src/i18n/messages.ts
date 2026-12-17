export type Locale = 'en' | 'de';

export type Messages = {
  dialog: {
    close: string;
  };
  datePicker: {
    label: string;
    placeholder: string;
    previousMonth: string;
    nextMonth: string;
    openCalendar: string;
    calendar: string;
    today: string;
    clear: string;
    datePattern: string;
    monthYear: string;
    dayLabel: string;
    weekdaysShort: readonly string[];
    weekdaysLong: readonly string[];
    months: readonly string[];
  };
  stories: {
    save: string;
    cancel: string;
    edit: string;
    delete: string;
    dialogTitle: string;
    dialogBody: string;
    confirmDelete: string;
  };
};

const en = {
  dialog: {
    close: 'Close',
  },
  datePicker: {
    label: 'Date',
    placeholder: 'MM/DD/YYYY',
    previousMonth: 'Previous month',
    nextMonth: 'Next month',
    openCalendar: 'Choose date',
    calendar: 'Calendar',
    today: 'Today',
    clear: 'Clear',
    datePattern: '{month}/{day}/{year}',
    monthYear: '{month} {year}',
    dayLabel: '{weekday}, {month} {day}, {year}',
    weekdaysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    weekdaysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
    months: [
      'January',
      'February',
      'March',
      'April',
      'May',
      'June',
      'July',
      'August',
      'September',
      'October',
      'November',
      'December',
    ],
  },
  stories: {
    save: 'Save',
    cancel: 'Cancel',
    edit: 'Edit',
    delete: 'Delete',
    dialogTitle: 'Delete file?',
    dialogBody: 'This file will be permanently removed.',
    confirmDelete: 'Delete',
  },
} satisfies Messages;

const de = {
  dialog: {
    close: 'Schließen',
  },
  datePicker: {
    label: 'Datum',
    placeholder: 'TT.MM.JJJJ',
    previousMonth: 'Vorheriger Monat',
    nextMonth: 'Nächster Monat',
    openCalendar: 'Datum auswählen',
    calendar: 'Kalender',
    today: 'Heute',
    clear: 'Löschen',
    datePattern: '{day}.{month}.{year}',
    monthYear: '{month} {year}',
    dayLabel: '{weekday}, {day}. {month} {year}',
    weekdaysShort: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
    weekdaysLong: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
    months: [
      'Januar',
      'Februar',
      'März',
      'April',
      'Mai',
      'Juni',
      'Juli',
      'August',
      'September',
      'Oktober',
      'November',
      'Dezember',
    ],
  },
  stories: {
    save: 'Speichern',
    cancel: 'Abbrechen',
    edit: 'Bearbeiten',
    delete: 'Löschen',
    dialogTitle: 'Datei löschen?',
    dialogBody: 'Diese Datei wird endgültig entfernt.',
    confirmDelete: 'Löschen',
  },
} satisfies Messages;

export const messages: Record<Locale, Messages> = { en, de };

export const weekStartsOn: Record<Locale, 0 | 1> = {
  en: 0,
  de: 1,
};

export function getMessages(locale: Locale = 'en'): Messages {
  return messages[locale];
}

export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) => {
    const value = values[key];
    return value === undefined ? match : String(value);
  });
}
