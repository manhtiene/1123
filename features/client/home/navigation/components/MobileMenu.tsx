import { ChevronDown, ChevronRight } from "lucide-react";
import Link from "next/link";
import { Language, MenuItem, SubItem } from "../types/navigation-type";
import { LanguageDropdown } from "./LanguageDropdown";

interface MobileMenuProps {
  menuItems: MenuItem[];
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (open: boolean) => void;
  expandedMobileItems: number[];
  toggleMobileSubmenu: (index: number) => void;
  expandedMobileSubItems: string[];
  toggleMobileSubSubmenu: (key: string) => void;
  closeMobileMenu: () => void;
  handleProductMenuClick: (
    type: "eSim" | "physical",
    continent: string | null,
    country: string | null
  ) => void;
  languages: Language[];
  locale: string;
  showMobileLanguageDropdown: boolean;
  setShowMobileLanguageDropdown: (show: boolean) => void;
  switchLanguage: (langCode: string, isMobile: boolean) => void;
}

export const MobileMenu = ({
  menuItems,
  isMobileMenuOpen,
  setIsMobileMenuOpen,
  expandedMobileItems,
  toggleMobileSubmenu,
  expandedMobileSubItems,
  toggleMobileSubSubmenu,
  closeMobileMenu,
  handleProductMenuClick,
  languages,
  locale,
  showMobileLanguageDropdown,
  setShowMobileLanguageDropdown,
  switchLanguage,
}: MobileMenuProps) => {
  const renderMobileSubMenu = (
    subItems: SubItem[],
    parentKey: string,
    level = 0
  ) => {
    return (
      <div
        className={`space-y-1 ${
          level > 0 ? "ml-4 border-l-2 border-blue-200 pl-4" : ""
        }`}
      >
        {subItems.map((subItem, subIndex) => {
          const itemKey = `${parentKey}-${subIndex}`;
          const hasSubItems = subItem.subItems && subItem.subItems.length > 0;

          return (
            <div key={subIndex}>
              <div className="flex items-center justify-between py-2">
                <button
                  onClick={() => {
                    if (subItem.onClick) {
                      subItem.onClick();
                    }
                    if (!hasSubItems) {
                      closeMobileMenu();
                    }
                  }}
                  className={`block w-full text-left text-gray-600 hover:text-[#5bc0eb] hover:bg-blue-50 rounded-md px-3 py-2 -mx-3 transition-all flex-1 ${
                    level === 0
                      ? "text-sm font-medium"
                      : level === 1
                      ? "text-xs font-medium"
                      : "text-xs"
                  }`}
                >
                  {subItem.name}
                </button>
                {hasSubItems && (
                  <button
                    onClick={() => toggleMobileSubSubmenu(itemKey)}
                    className="p-1 text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <ChevronRight
                      className={`w-3 h-3 transition-transform duration-200 ${
                        expandedMobileSubItems.includes(itemKey)
                          ? "rotate-90"
                          : ""
                      }`}
                    />
                  </button>
                )}
              </div>
              {hasSubItems && expandedMobileSubItems.includes(itemKey) && (
                <div className="pb-2">
                  {renderMobileSubMenu(subItem.subItems!, itemKey, level + 1)}
                </div>
              )}
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <>
      {isMobileMenuOpen && (
        <div
          className="lg:hidden fixed inset-0 z-50 bg-black bg-opacity-50"
          onClick={closeMobileMenu}
        >
          <div
            className="bg-white w-80 max-w-[85vw] h-full overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
            style={{
              scrollBehavior: "smooth",
              WebkitOverflowScrolling: "touch",
            }}
          >
            <div className="p-6">
              <ul className="space-y-2">
                {menuItems.map((item, index) => (
                  <li
                    key={index}
                    className="border-b border-gray-100 last:border-b-0"
                  >
                    <div className="py-4">
                      <div className="flex items-center justify-between">
                        {item.link ? (
                          <Link
                            href={item.link}
                            className="block text-gray-700 font-medium flex-1 text-base hover:text-[#5bc0eb] transition-colors"
                            onClick={() => {
                              if (!item.subItems) {
                                closeMobileMenu();
                              }
                            }}
                          >
                            {item.name}
                          </Link>
                        ) : (
                          <button
                            onClick={() => {
                              if (item.onClick) {
                                item.onClick();
                              }
                              if (!item.subItems) {
                                closeMobileMenu();
                              }
                            }}
                            className="block text-gray-700 font-medium flex-1 text-base hover:text-[#5bc0eb] transition-colors text-left w-full"
                          >
                            {item.name}
                          </button>
                        )}
                        {item.subItems && (
                          <button
                            onClick={() => toggleMobileSubmenu(index)}
                            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-full transition-all ml-2"
                            aria-label={`Toggle ${item.name} submenu`}
                            style={{ touchAction: "manipulation" }}
                          >
                            <ChevronDown
                              className={`w-4 h-4 transition-transform duration-300 ${
                                expandedMobileItems.includes(index)
                                  ? "rotate-180"
                                  : ""
                              }`}
                            />
                          </button>
                        )}
                      </div>

                      {item.subItems &&
                        expandedMobileItems.includes(index) &&
                        item.link === "/san-pham" && (
                          <div className="mt-2 mb-3">
                            <button
                              onClick={() =>
                                handleProductMenuClick("eSim", null, null)
                              }
                              className="block w-full text-left text-[#5bc0eb] font-semibold text-sm hover:text-blue-700 transition-colors bg-blue-50 rounded-md px-3 py-2 border border-blue-200"
                            >
                              📱 Xem tất cả sản phẩm
                            </button>
                          </div>
                        )}

                      {item.subItems && expandedMobileItems.includes(index) && (
                        <div className="pb-2">
                          {renderMobileSubMenu(item.subItems, `item-${index}`)}
                        </div>
                      )}
                    </div>
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-gray-200 pt-4">
                <LanguageDropdown
                  languages={languages}
                  locale={locale}
                  showDropdown={showMobileLanguageDropdown}
                  setShowDropdown={setShowMobileLanguageDropdown}
                  switchLanguage={switchLanguage}
                  isMobile
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
