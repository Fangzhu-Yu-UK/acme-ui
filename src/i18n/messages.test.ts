import { describe, expect, it } from 'vitest';
import { messages, type Messages } from './messages';

function leafPaths(value: unknown, prefix = ''): string[] {
  if (typeof value === 'string') {
    return [prefix];
  }
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => leafPaths(item, `${prefix}[${index}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      leafPaths(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

describe('messages', () => {
  it('gives English and German the same keys', () => {
    expect(leafPaths(messages.de)).toEqual(leafPaths(messages.en));
  });

  it('has no empty strings', () => {
    for (const locale of ['en', 'de'] as const) {
      const values = leafPaths(messages[locale]).map((path) => readPath(messages[locale], path));
      expect(values.every((value) => value.trim().length > 0)).toBe(true);
    }
  });

  it('uses distinct copy for the two locales', () => {
    expect(messages.en.dialog.close).not.toBe(messages.de.dialog.close);
    expect(messages.en.datePicker.months[0]).not.toBe(messages.de.datePicker.months[0]);
  });

  it('has a full week and a full year of names', () => {
    for (const locale of ['en', 'de'] as const) {
      expect(messages[locale].datePicker.weekdaysShort).toHaveLength(7);
      expect(messages[locale].datePicker.weekdaysLong).toHaveLength(7);
      expect(messages[locale].datePicker.months).toHaveLength(12);
    }
  });
});

function readPath(source: Messages, path: string): string {
  const parts = path.replace(/\[(\d+)\]/g, '.$1').split('.');
  let current: unknown = source;
  for (const part of parts) {
    current = (current as Record<string, unknown>)[part];
  }
  return String(current);
}
