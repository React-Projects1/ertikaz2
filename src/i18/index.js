
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import enHome from '../locales/en/home.json';
import arHome from '../locales/ar/home.json';

import enService from '../locales/en/service.json';
import arService from '../locales/ar/service.json';

import enAboutUs from '../locales/en/aboutUs.json';
import arAboutUs from '../locales/ar/aboutUs.json';

import enJoinUs from '../locales/en/joinUs.json';
import arJoinUs from '../locales/ar/joinUs.json';

const savedLanguage = localStorage.getItem('i18nextLng') || 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        home: enHome,
        service: enService,
        aboutUs: enAboutUs,
        joinUs: enJoinUs,
      },
      ar: {
        home: arHome,
        service: arService,
        aboutUs: arAboutUs,
        joinUs: arJoinUs,
      }
    },
     lng: savedLanguage,
    fallbackLng: 'en',
    ns: ['home', 'service', 'aboutUs', 'joinUs'],
    defaultNS: 'home',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;