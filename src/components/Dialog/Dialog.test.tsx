import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { getMessages, type Locale } from '../../i18n/messages';
import { Dialog } from './Dialog';

function renderDialog(locale: Locale, onClose = vi.fn()) {
  const messages = getMessages(locale);
  render(
    <LocaleProvider locale={locale}>
      <Dialog isOpen onClose={onClose} title={messages.stories.dialogTitle} footer={<span>{messages.stories.cancel}</span>}>
        {messages.stories.dialogBody}
      </Dialog>
    </LocaleProvider>,
  );
  return { messages, onClose };
}

describe('Dialog', () => {
  it('stays hidden until it is open', () => {
    const messages = getMessages('en');
    render(
      <Dialog isOpen={false} onClose={vi.fn()} title={messages.stories.dialogTitle}>
        {messages.stories.dialogBody}
      </Dialog>,
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it.each(['en', 'de'] as const)('names the close button from the %s translations', (locale) => {
    const { messages } = renderDialog(locale);
    expect(screen.getByRole('dialog', { name: messages.stories.dialogTitle })).toBeInTheDocument();
    expect(screen.getByText(messages.stories.dialogBody)).toBeInTheDocument();
    const close = screen.getByRole('button', { name: messages.dialog.close });
    expect(close).toHaveAttribute('aria-label', messages.dialog.close);
    expect(close.textContent?.trim()).toBe('');
  });

  it('closes from the close button', async () => {
    const { messages, onClose } = renderDialog('en');
    const user = userEvent.setup();
    await user.click(screen.getByRole('button', { name: messages.dialog.close }));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('closes from the Escape key', () => {
    const { onClose } = renderDialog('en');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('closes when the underlay is pressed', () => {
    const { onClose } = renderDialog('en');
    const underlay = screen.getByRole('dialog').parentElement;
    expect(underlay).not.toBeNull();
    fireEvent.mouseDown(underlay as HTMLElement);
    expect(onClose).toHaveBeenCalledOnce();
  });
});
