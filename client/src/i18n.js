import i18n from 'i18n-js';
import en from './translations/en.json';
import ptBR from './translations/pt-BR.json';

export const SUPPORTED_LOCALES = [
  { code: 'pt-BR', short: 'PT', name: 'Português (Brasil)' },
  { code: 'en', short: 'EN', name: 'English' },
];

i18n.translations = {
  en,
  'pt-BR': ptBR,
};

i18n.defaultLocale = 'en';
i18n.locale = 'pt-BR';
i18n.fallbacks = true;

export const isSupportedLocale = (code) =>
  SUPPORTED_LOCALES.some((locale) => locale.code === code);

export const setI18nLocale = (locale) => {
  i18n.locale = locale;
};

export const t = (key, options) => i18n.t(key, options);

export default i18n;
