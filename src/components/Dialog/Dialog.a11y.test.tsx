import { render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LocaleProvider } from '../../i18n/LocaleProvider';
import { getMessages } from '../../i18n/messages';
import { runAxe } from '../../test/axe';
import { Button } from '../Button/Button';
import { Dialog } from './Dialog';

describe('Dialog accessibility', () => {
  it('has no axe violations when open', async () => {
    const messages = getMessages('en');
    const { baseElement } = render(
      <LocaleProvider locale="en">
        <Dialog
          isOpen
          onClose={vi.fn()}
          title={messages.stories.dialogTitle}
          footer={
            <>
              <Button variant="secondary">{messages.stories.cancel}</Button>
              <Button variant="negative">{messages.stories.confirmDelete}</Button>
            </>
          }
        >
          {messages.stories.dialogBody}
        </Dialog>
      </LocaleProvider>,
    );

    expect(await runAxe(baseElement)).toHaveNoViolations();
  });

  it('has no axe violations in German', async () => {
    const messages = getMessages('de');
    const { baseElement } = render(
      <LocaleProvider locale="de">
        <Dialog isOpen onClose={vi.fn()} title={messages.stories.dialogTitle}>
          {messages.stories.dialogBody}
        </Dialog>
      </LocaleProvider>,
    );

    expect(await runAxe(baseElement)).toHaveNoViolations();
  });
});
