// frontend/language/i18n/routing.ts
import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["vi", "en"],
  defaultLocale: "vi",
  localePrefix: "never",

  pathnames: {
    "/": "/",
    "/san-pham": {
      vi: "/san-pham",
      en: "/products",
    },
    "/san-pham/esim": {
      vi: "/san-pham/esim",
      en: "/products/esim",
    },
    "/san-pham/esim/chau-a": {
      vi: "/san-pham/esim/chau-a",
      en: "/products/esim/asia",
    },
    "/san-pham/esim/chau-au-nga": {
      vi: "/san-pham/esim/chau-au-nga",
      en: "/products/esim/europe-russia",
    },
    "/san-pham/sim-vat-ly": {
      vi: "/san-pham/sim-vat-ly",
      en: "/products/physical-sim",
    },
    "/san-pham/sim-vat-ly/chau-a": {
      vi: "/san-pham/sim-vat-ly/chau-a",
      en: "/products/physical-sim/asia",
    },
    "/san-pham/sim-vat-ly/chau-au": {
      vi: "/san-pham/sim-vat-ly/chau-au",
      en: "/products/physical-sim/europe",
    },
    "/san-pham/sim-vat-ly/chau-au-nga": {
      vi: "/san-pham/sim-vat-ly/chau-au-nga",
      en: "/products/physical-sim/europe-russia",
    },
    "/san-pham/sim-vat-ly/bac-my": {
      vi: "/san-pham/sim-vat-ly/bac-my",
      en: "/products/physical-sim/north-america",
    },
    "/san-pham/esim-dong-nam-a": {
      vi: "/san-pham/esim-dong-nam-a",
      en: "/products/southeast-asia-esim",
    },
    "/san-pham/esim-chau-a": {
      vi: "/san-pham/esim-chau-a",
      en: "/products/asia-esim",
    },
    "/san-pham/esim-chau-au-my-uc": {
      vi: "/san-pham/esim-chau-au-my-uc",
      en: "/products/europe-america-australia-esim",
    },
    "/san-pham/cac-loai-esim-khac": {
      vi: "/san-pham/cac-loai-esim-khac",
      en: "/products/other-countries-esim",
    },
    "/uu-dai": {
      vi: "/uu-dai",
      en: "/promotions",
    },
    "/hop-tac": {
      vi: "/hop-tac",
      en: "/partnership",
    },
    "/huong-dan": {
      vi: "/huong-dan",
      en: "/guides",
    },
    "/lien-he": {
      vi: "/lien-he",
      en: "/contact",
    },
    "/huong-dan/huong-dan-cai-dat-esim": {
      vi: "/huong-dan/huong-dan-cai-dat-esim",
      en: "/news-guides/esim-installation-guide",
    },
    "/tai-khoan/dang-nhap": {
      vi: "/tai-khoan/dang-nhap",
      en: "/account/login",
    },
    "/tai-khoan/dang-ky": {
      vi: "/tai-khoan/dang-ky",
      en: "/account/register",
    },
    "/gio-hang": {
      vi: "/gio-hang",
      en: "/cart",
    },
    "/thanh-toan": {
      vi: "/thanh-toan",
      en: "/checkout",
    },
    "/ho-tro": {
      vi: "/ho-tro",
      en: "/support",
    },
    "/san-pham/chi-tiet": {
      vi: "/san-pham/chi-tiet",
      en: "/products/detail",
    },
  },
});
export function hasLocale(locales: readonly string[], locale: string): boolean {
  return locales.includes(locale);
}
