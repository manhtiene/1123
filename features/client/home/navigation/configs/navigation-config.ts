"use client";

import { useTranslations } from "next-intl";
import { useMemo } from "react";
import { NavigationConfig } from "../types/navigation-type";

export const useNavigationConfig = (): NavigationConfig => {
  const t = useTranslations("Navigation");

  return useMemo(
    () => ({
      logo: {
        src: "/logo/SIMHUB.png",
        alt: "eSIM Du Lịch Quốc Tế",
        width: 200,
        height: 30,
      },
      cart: {
        label: t("cart"),
        link: "/gio-hang",
        initialCount: 3,
      },
      languages: {
        available: [
          { code: "vi", name: "Tiếng Việt", flag: "/img/vi.png" },
          { code: "en", name: "English", flag: "/img/gb.png" },
        ],
      },
    }),
    [t]
  );
};
