import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

import uk from './locales/uk/translation.json';
import ru from './locales/ru/translation.json';

i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        uk: { translation: uk },
        ru: { translation: ru },
      },

      fallbackLng: 'uk',
      supportedLngs: ['uk', 'ru'],

      interpolation: {
        escapeValue: false,
      },

      detection: {
        order: ['localStorage', 'navigator'],
        lookupLocalStorage: 'APP_LANGUAGE',
        caches: ['localStorage'],
      },
    });

export default i18n;