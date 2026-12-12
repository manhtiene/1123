"use client";

import { usePathname, useRouter } from "@/language/i18n/navigation";
import { useLocale } from "next-intl";
import { useCallback } from "react";

interface LanguageSwitcherProps {
  setShowLanguageDropdown: (show: boolean) => void;
  setShowMobileLanguageDropdown: (show: boolean) => void;
  setIsMobileMenuOpen: (open: boolean) => void;
  isClient: boolean;
}

export function useLanguageSwitcher({
  setShowLanguageDropdown,
  setShowMobileLanguageDropdown,
  setIsMobileMenuOpen,
  isClient,
}: LanguageSwitcherProps) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  const switchLanguage = useCallback(
    (langCode: string, isMobile = false) => {
      // Đóng dropdowns
      setShowLanguageDropdown(false);
      setShowMobileLanguageDropdown(false);

      if (isMobile) {
        setIsMobileMenuOpen(false);
        if (isClient) {
          document.body.style.overflow = "unset";
        }
      }

      // Nếu cùng ngôn ngữ thì skip
      if (langCode === locale) {
        return;
      }

      // Lưu preference
      if (isClient) {
        localStorage.setItem("preferred-language", langCode);
        document.cookie = `NEXT_LOCALE=${langCode}; path=/; max-age=31536000`;
      }

      try {
        // ✅ Sử dụng router từ next-intl - nó sẽ tự động handle pathnames
        router.push(pathname, { locale: langCode });
      } catch (error) {}
    },
    [
      pathname,
      router,
      isClient,
      locale,
      setShowLanguageDropdown,
      setShowMobileLanguageDropdown,
      setIsMobileMenuOpen,
    ]
  );

  return { switchLanguage };
}
