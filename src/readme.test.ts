import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';

const readme = readFileSync(resolve(dirname(fileURLToPath(import.meta.url)), '../README.md'), 'utf8');

describe('README', () => {
  it('spells receive correctly in the usage instructions', () => {
    expect(readme).toContain('to receive the unit and accessibility results');
    expect(readme).not.toMatch(/recieve/i);
  });
});
