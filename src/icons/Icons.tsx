import type { ReactNode } from 'react';

type IconProps = {
  className?: string;
};

function Icon({ className, children }: IconProps & { children: ReactNode }) {
  return (
    <svg className={className ? `acme-Icon ${className}` : 'acme-Icon'} viewBox="0 0 20 20" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function CloseIcon() {
  return (
    <Icon>
      <path
        fill="currentColor"
        d="M5.2 3.8a1 1 0 0 0-1.4 1.4L8.6 10l-4.8 4.8a1 1 0 1 0 1.4 1.4L10 11.4l4.8 4.8a1 1 0 0 0 1.4-1.4L11.4 10l4.8-4.8a1 1 0 0 0-1.4-1.4L10 8.6 5.2 3.8z"
      />
    </Icon>
  );
}

export function ChevronLeftIcon() {
  return (
    <Icon>
      <path
        fill="currentColor"
        d="M12.7 15.7a1 1 0 0 1-1.4 0l-5-5a1 1 0 0 1 0-1.4l5-5a1 1 0 1 1 1.4 1.4L8.4 10l4.3 4.3a1 1 0 0 1 0 1.4z"
      />
    </Icon>
  );
}

export function ChevronRightIcon() {
  return (
    <Icon>
      <path
        fill="currentColor"
        d="M7.3 4.3a1 1 0 0 1 1.4 0l5 5a1 1 0 0 1 0 1.4l-5 5a1 1 0 1 1-1.4-1.4L11.6 10 7.3 5.7a1 1 0 0 1 0-1.4z"
      />
    </Icon>
  );
}

export function CalendarIcon() {
  return (
    <Icon>
      <path
        fill="currentColor"
        d="M6 2.5a1 1 0 0 1 1 1V4h6V3.5a1 1 0 1 1 2 0V4h1.25A1.75 1.75 0 0 1 18 5.75v10.5A1.75 1.75 0 0 1 16.25 18H3.75A1.75 1.75 0 0 1 2 16.25V5.75A1.75 1.75 0 0 1 3.75 4H5V3.5a1 1 0 0 1 1-1ZM4 8v8.25c0 .14.11.25.25.25h11.5a.25.25 0 0 0 .25-.25V8H4Z"
      />
    </Icon>
  );
}

export function EditIcon() {
  return (
    <Icon>
      <path
        fill="currentColor"
        d="M13.2 2.6a1.6 1.6 0 0 1 2.26 0l1.94 1.94a1.6 1.6 0 0 1 0 2.26l-7.7 7.7a1.2 1.2 0 0 1-.62.33l-3.15.7a.9.9 0 0 1-1.07-1.07l.7-3.15c.06-.24.18-.46.34-.62l7.3-7.09Z"
      />
    </Icon>
  );
}
