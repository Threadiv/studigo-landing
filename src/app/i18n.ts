import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import bnCommon from "../locales/bn/common.json";
import bnHome from "../locales/bn/home.json";
import bnPages from "../locales/bn/pages.json";
import bnPilot from "../locales/bn/pilot.json";
import enCommon from "../locales/en/common.json";
import enHome from "../locales/en/home.json";
import enPages from "../locales/en/pages.json";
import enPilot from "../locales/en/pilot.json";

export const RESOURCES = {
  bn: {
    common: bnCommon,
    home: bnHome,
    pages: bnPages,
    pilot: bnPilot,
  },
  en: {
    common: enCommon,
    home: enHome,
    pages: enPages,
    pilot: enPilot,
  },
} as const;

i18n.use(initReactI18next).init({
  debug: false,
  lng: "bn",
  fallbackLng: "en",
  defaultNS: "common",
  ns: ["common", "home", "pages", "pilot"],
  resources: RESOURCES,
  interpolation: {
    escapeValue: false,
  },
  returnObjects: false,
});

export default i18n;
