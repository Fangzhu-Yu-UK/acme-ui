import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { getMessages } from '../../i18n/messages';
import { EditIcon } from '../../icons/Icons';
import { Button } from './Button';

const messages = getMessages('en');

describe('Button', () => {
  it('uses its visible label as the accessible name', () => {
    render(<Button>{messages.stories.save}</Button>);
    expect(screen.getByRole('button', { name: messages.stories.save })).toBeEnabled();
  });

  it('names an icon-only button with aria-label', () => {
    render(
      <Button iconOnly aria-label={messages.stories.edit} variant="secondary">
        <EditIcon />
      </Button>,
    );
    expect(screen.getByRole('button', { name: messages.stories.edit })).toBeInTheDocument();
    expect(screen.queryByText(messages.stories.edit)).not.toBeInTheDocument();
  });

  it('rejects an icon-only button without a name', () => {
    expect(() =>
      render(
        <Button iconOnly aria-label=" ">
          <EditIcon />
        </Button>,
      ),
    ).toThrow(/aria-label/);
  });

  it('calls onClick', async () => {
    const onClick = vi.fn();
    const user = userEvent.setup();
    render(<Button onClick={onClick}>{messages.stories.save}</Button>);
    await user.click(screen.getByRole('button', { name: messages.stories.save }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not call onClick when disabled', () => {
    const onClick = vi.fn();
    render(
      <Button disabled onClick={onClick}>
        {messages.stories.save}
      </Button>,
    );
    screen.getByRole('button', { name: messages.stories.save }).click();
    expect(onClick).not.toHaveBeenCalled();
  });
});
