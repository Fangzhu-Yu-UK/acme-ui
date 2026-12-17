import { createContext, useContext, type ReactNode } from 'react';
import { getMessages, type Locale, type Messages } from './messages';

const LocaleContext = createContext<Locale>('en');

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(override?: Locale): Locale {
  const contextLocale = useContext(LocaleContext);
  return override ?? contextLocale;
}

export function useMessages(override?: Locale): Messages {
  return getMessages(useLocale(override));
}
