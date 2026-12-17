import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { getMessages } from '../../i18n/messages';
import { EditIcon } from '../../icons/Icons';
import { runAxe } from '../../test/axe';
import { Button, type ButtonVariant } from './Button';

const messages = getMessages('en');
const variants: ButtonVariant[] = ['accent', 'primary', 'secondary', 'negative'];

describe('Button accessibility', () => {
  it('has no axe violations for a text button', async () => {
    const { baseElement } = render(<Button>{messages.stories.save}</Button>);
    expect(await runAxe(baseElement)).toHaveNoViolations();
  });

  it('has no axe violations for an icon-only button', async () => {
    const { baseElement } = render(
      <Button iconOnly aria-label={messages.stories.edit} variant="secondary">
        <EditIcon />
      </Button>,
    );
    expect(await runAxe(baseElement)).toHaveNoViolations();
  });

  it.each(variants)('has no axe violations for the %s variant', async (variant) => {
    const { baseElement } = render(<Button variant={variant}>{messages.stories.save}</Button>);
    expect(await runAxe(baseElement)).toHaveNoViolations();
  });
});
