import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import {
  LANGUAGE_OPTIONS,
  TRANSLATIONS,
  type LanguageOption,
  type Locale,
  type LocalizedContent,
} from './translations';

const STORAGE_KEY = 'fw_locale';

interface LanguageContextValue {
  locale: Locale;
  dir: 'ltr' | 'rtl';
  option: LanguageOption;
  t: LocalizedContent;
  setLocale: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLocale(): Locale {
  if (typeof window === 'undefined') return 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY) as Locale | null;
    if (saved && saved in TRANSLATIONS) {
      return saved;
    }
  } catch {
    // Ignore storage access errors in private sandboxes
  }
  return 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(readInitialLocale);

  const option = useMemo(
    () => LANGUAGE_OPTIONS.find((item) => item.code === locale) ?? LANGUAGE_OPTIONS[0],
    [locale],
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = option.dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale, option.dir]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      dir: option.dir,
      option,
      t: TRANSLATIONS[locale],
      setLocale: setLocaleState,
    }),
    [locale, option],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return {
      locale: 'en',
      dir: 'ltr',
      option: LANGUAGE_OPTIONS[0],
      t: TRANSLATIONS.en,
      setLocale: () => {},
    };
  }
  return ctx;
}
