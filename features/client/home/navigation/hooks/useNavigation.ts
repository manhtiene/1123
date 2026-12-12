"use client";

import { usePathname, useRouter } from "@/language/i18n/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useState } from "react";
import { CONTINENTS } from "../../services/homeService";
import { useProductFilter } from "@/features/client/product/contexts/ProductFilterContext";

export const useNavigation = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const [showMobileLanguageDropdown, setShowMobileLanguageDropdown] =
    useState(false);
  const [isClient, setIsClient] = useState(false);
  const [expandedMobileItems, setExpandedMobileItems] = useState<number[]>([]);
  const [expandedMobileSubItems, setExpandedMobileSubItems] = useState<
    string[]
  >([]);
  const [hoveredDesktopItem, setHoveredDesktopItem] = useState<number | null>(
    null
  );
  const [hoveredSubItem, setHoveredSubItem] = useState<string | null>(null);

  const pathname = usePathname();
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Navigation");

  const { setFilters } = useProductFilter();

  useEffect(() => {
    setIsClient(true);
  }, []);

  const switchLanguage = useCallback(
    (langCode: string, isMobile = false) => {
      setShowLanguageDropdown(false);
      setShowMobileLanguageDropdown(false);
      if (isMobile) {
        setIsMobileMenuOpen(false);
        if (isClient) document.body.style.overflow = "unset";
      }
      if (langCode === locale) return;
      if (isClient) localStorage.setItem("preferred-language", langCode);
      router.replace(pathname, { locale: langCode });
    },
    [pathname, router, isClient, locale]
  );

  const handleProductMenuClick = useCallback(
    (
      type: "eSim" | "physical",
      continentEnName: string | null,
      countryEnName: string | null
    ) => {
      // Cập nhật context filter trước
      setFilters({
        type,
        continent: continentEnName || "",
        country: countryEnName || "",
        category: "",
      });

      // Lưu vào localStorage nếu đang chạy client-side
      if (typeof window !== "undefined") {
        localStorage.setItem("selectedType", type);
        continentEnName
          ? localStorage.setItem("selectedContinent", continentEnName)
          : localStorage.removeItem("selectedContinent");
        countryEnName
          ? localStorage.setItem("selectedCountry", countryEnName)
          : localStorage.removeItem("selectedCountry");

        router.push("/san-pham");
      }
    },
    [router, setFilters]
  );

  const eSimContinents = Object.keys(CONTINENTS).map((key) => ({
    name: CONTINENTS[key as keyof typeof CONTINENTS][locale as "vi" | "en"],
    onClick: () =>
      handleProductMenuClick(
        "eSim",
        CONTINENTS[key as keyof typeof CONTINENTS].en,
        null
      ),
    subItems: [],
  }));

  const physicalContinents = [
    {
      name: CONTINENTS.ASIA[locale as "vi" | "en"],
      onClick: () =>
        handleProductMenuClick("physical", CONTINENTS.ASIA.en, null),
      subItems: [
        {
          name: "Việt Nam",
          onClick: () =>
            handleProductMenuClick("physical", CONTINENTS.ASIA.en, "Việt Nam"),
        },
      ],
    },
  ];

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
    setShowLanguageDropdown(false);
    setShowMobileLanguageDropdown(false);
    setExpandedMobileItems([]);
    setExpandedMobileSubItems([]);
    if (isClient) document.body.style.overflow = "unset";
  }, [isClient]);

  const toggleMobileSubmenu = useCallback((index: number) => {
    setExpandedMobileItems((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  }, []);

  const toggleMobileSubSubmenu = useCallback((key: string) => {
    setExpandedMobileSubItems((prev) =>
      prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
    );
  }, []);

  return {
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    showLanguageDropdown,
    setShowLanguageDropdown,
    showMobileLanguageDropdown,
    setShowMobileLanguageDropdown,
    isClient,
    expandedMobileItems,
    expandedMobileSubItems,
    hoveredDesktopItem,
    setHoveredDesktopItem,
    hoveredSubItem,
    setHoveredSubItem,
    pathname,
    router,
    locale,
    t,
    switchLanguage,
    handleProductMenuClick,
    closeMobileMenu,
    eSimContinents,
    physicalContinents,
    toggleMobileSubmenu,
    toggleMobileSubSubmenu,
  };
};
