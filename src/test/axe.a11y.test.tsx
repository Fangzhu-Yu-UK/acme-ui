import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { runAxe } from './axe';

describe('axe', () => {
  it('reports a button that has no accessible name', async () => {
    const { baseElement } = render(<button type="button" />);
    const results = await runAxe(baseElement);
    expect(results.violations.some((violation) => violation.id === 'button-name')).toBe(true);
  });
});
