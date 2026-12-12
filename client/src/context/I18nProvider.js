import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from 'react';
import * as Localization from 'expo-localization';
import {
  isSupportedLocale,
  setI18nLocale,
  t as translateText,
} from '../i18n';

const STORAGE_KEY = 'natural-beauty.locale';
const I18nContext = createContext(null);

const readStoredLocale = () => {
  try {
    if (typeof localStorage === 'undefined') return null;
    const stored = localStorage.getItem(STORAGE_KEY);
    return isSupportedLocale(stored) ? stored : null;
  } catch {
    return null;
  }
};

const detectDeviceLocale = () => {
  const stored = readStoredLocale();
  if (stored) return stored;

  try {
    const locales = Localization.getLocales?.() ?? [];
    const languageCode = locales[0]?.languageCode;
    if (languageCode === 'en') return 'en';
    if (languageCode === 'pt') return 'pt-BR';
  } catch {
    // Fall through to the default locale.
  }

  return 'pt-BR';
};

const persistLocale = (locale) => {
  try {
    if (typeof localStorage !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, locale);
    }
  } catch {
    // Storage can be unavailable in private browsing modes.
  }
};

export function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(detectDeviceLocale);

  const setLocale = useCallback((nextLocale) => {
    if (!isSupportedLocale(nextLocale)) return;
    setI18nLocale(nextLocale);
    persistLocale(nextLocale);
    setLocaleState(nextLocale);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === 'pt-BR' ? 'en' : 'pt-BR');
  }, [locale, setLocale]);

  const translate = useCallback(
    (key, options) => {
      setI18nLocale(locale);
      return translateText(key, options);
    },
    [locale],
  );

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, t: translate }),
    [locale, setLocale, toggleLocale, translate],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useTranslation() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useTranslation must be used inside I18nProvider');
  }
  return context;
}
