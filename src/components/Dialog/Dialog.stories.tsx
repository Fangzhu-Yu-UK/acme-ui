import { useState } from 'react';
import preview from '../../../.storybook/preview';
import { LocaleProvider, useMessages } from '../../i18n/LocaleProvider';
import { Button } from '../Button/Button';
import { Dialog } from './Dialog';

const meta = preview.meta({
  title: 'Components/Dialog',
  component: Dialog,
  parameters: {
    layout: 'fullscreen',
  },
});

function DialogDemo({ startOpen = false }: { startOpen?: boolean }) {
  const messages = useMessages();
  const [open, setOpen] = useState(startOpen);

  return (
    <div style={{ padding: 32 }}>
      <Button variant="negative" onClick={() => setOpen(true)}>
        {messages.stories.delete}
      </Button>
      <Dialog
        isOpen={open}
        onClose={() => setOpen(false)}
        title={messages.stories.dialogTitle}
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>
              {messages.stories.cancel}
            </Button>
            <Button variant="negative" onClick={() => setOpen(false)}>
              {messages.stories.confirmDelete}
            </Button>
          </>
        }
      >
        {messages.stories.dialogBody}
      </Dialog>
    </div>
  );
}

export const Closed = meta.story({
  render: () => <DialogDemo />,
});

export const Open = meta.story({
  render: () => <DialogDemo startOpen />,
});

export const German = meta.story({
  render: () => (
    <LocaleProvider locale="de">
      <DialogDemo startOpen />
    </LocaleProvider>
  ),
});
