declare module 'jest-axe' {
  import type { AxeResults, RunOptions } from 'axe-core';

  export function axe(node: Element | string, options?: RunOptions): Promise<AxeResults>;

  export function configureAxe(options?: {
    globalOptions?: {
      rules?: Array<{ id: string; enabled: boolean }>;
    };
    rules?: Record<string, { enabled: boolean }>;
  }): (node: Element | string, additionalOptions?: RunOptions) => Promise<AxeResults>;

  export const toHaveNoViolations: {
    toHaveNoViolations(this: unknown, results: AxeResults): {
      actual: unknown;
      message(): string;
      pass: boolean;
    };
  };
}
