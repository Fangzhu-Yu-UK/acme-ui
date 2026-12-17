import preview from '../../../.storybook/preview';
import { LocaleProvider, useMessages } from '../../i18n/LocaleProvider';
import { EditIcon } from '../../icons/Icons';
import { Button, type ButtonSize, type ButtonVariant } from './Button';

const meta = preview.meta({
  title: 'Components/Button',
  component: Button,
});

function TextButton({ variant = 'accent', size = 'm', disabled = false }: { variant?: ButtonVariant; size?: ButtonSize; disabled?: boolean }) {
  const messages = useMessages();
  const label =
    variant === 'negative' ? messages.stories.delete : variant === 'secondary' ? messages.stories.cancel : messages.stories.save;
  return (
    <Button variant={variant} size={size} disabled={disabled}>
      {label}
    </Button>
  );
}

function IconButton({ disabled = false }: { disabled?: boolean }) {
  const messages = useMessages();
  return (
    <Button iconOnly variant="secondary" aria-label={messages.stories.edit} disabled={disabled}>
      <EditIcon />
    </Button>
  );
}

export const Accent = meta.story({
  render: () => <TextButton variant="accent" />,
});

export const Primary = meta.story({
  render: () => <TextButton variant="primary" />,
});

export const Secondary = meta.story({
  render: () => <TextButton variant="secondary" />,
});

export const Negative = meta.story({
  render: () => <TextButton variant="negative" />,
});

export const IconOnly = meta.story({
  name: 'Icon only',
  render: () => <IconButton />,
});

export const Disabled = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      <TextButton disabled />
      <IconButton disabled />
    </div>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      <TextButton size="s" />
      <TextButton size="m" />
      <TextButton size="l" />
    </div>
  ),
});

export const German = meta.story({
  render: () => (
    <LocaleProvider locale="de">
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <TextButton />
        <TextButton variant="secondary" />
        <IconButton />
      </div>
    </LocaleProvider>
  ),
});
