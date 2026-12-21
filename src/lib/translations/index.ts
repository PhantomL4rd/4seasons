import stores from '@sveltekit-i18n/extension-stores';
import type { Config } from 'sveltekit-i18n';
import i18n from 'sveltekit-i18n';

const config: Config = {
  fallbackLocale: 'ja',
  loaders: [
    {
      locale: 'ja',
      namespace: 'common',
      loader: async () => (await import('./ja/common.json')).default,
    },
    {
      locale: 'ja',
      namespace: 'dye',
      loader: async () => (await import('./ja/dye.json')).default,
    },
    {
      locale: 'en',
      namespace: 'common',
      loader: async () => (await import('./en/common.json')).default,
    },
    {
      locale: 'en',
      namespace: 'dye',
      loader: async () => (await import('./en/dye.json')).default,
    },
  ],
};

export const { t, locale, locales, loading, loadTranslations } = stores(new i18n(config));
