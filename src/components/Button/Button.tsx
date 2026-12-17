import type { ButtonHTMLAttributes, ReactNode } from 'react';
import './Button.css';

export type ButtonVariant = 'accent' | 'primary' | 'secondary' | 'negative';
export type ButtonSize = 's' | 'm' | 'l';

type ButtonBaseProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
};

export type ButtonProps =
  | (ButtonBaseProps & { iconOnly?: false })
  | (ButtonBaseProps & { iconOnly: true; 'aria-label': string });

function classNames(...parts: Array<string | false | undefined>) {
  return parts.filter(Boolean).join(' ');
}

export function Button({
  variant = 'accent',
  size = 'm',
  iconOnly = false,
  className,
  type = 'button',
  children,
  ...rest
}: ButtonProps) {
  if (iconOnly && !(rest['aria-label'] ?? '').trim()) {
    throw new Error('Icon-only Button requires a non-empty aria-label.');
  }

  return (
    <button
      type={type}
      className={classNames(
        'acme-Button',
        `acme-Button--${variant}`,
        `acme-Button--${size}`,
        iconOnly && 'acme-Button--iconOnly',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  );
}
