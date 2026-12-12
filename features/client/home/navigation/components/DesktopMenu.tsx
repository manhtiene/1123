//DesktopMenu.tsx
import { ChevronDown, ChevronRight, Globe } from "lucide-react";
import Link from "next/link";
import { MenuItem } from "../types/navigation-type";

interface DesktopMenuProps {
  menuItems: MenuItem[];
  pathname: string;
  hoveredDesktopItem: number | null;
  setHoveredDesktopItem: (index: number | null) => void;
  hoveredSubItem: string | null;
  setHoveredSubItem: (item: string | null) => void;
}

export const DesktopMenu = ({
  menuItems,
  pathname,
  setHoveredDesktopItem,
  hoveredSubItem,
  setHoveredSubItem,
}: DesktopMenuProps) => {
  const renderDesktopMegaMenu = (item: MenuItem, index: number) => {
    if (!item.subItems) return null;

    return (
      <div
        className="absolute top-full left-0 bg-white shadow-2xl rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 border border-gray-100 z-50"
        onMouseEnter={() => setHoveredDesktopItem(index)}
        onMouseLeave={() => {
          setHoveredDesktopItem(null);
          setHoveredSubItem(null);
        }}
      >
        <div className="flex">
          <div className="w-64 py-6 px-6 border-r border-gray-100">
            <div className="space-y-2">
              {item.subItems.map((subItem, subIndex) => (
                <div
                  key={subIndex}
                  className="relative"
                  onMouseEnter={() => setHoveredSubItem(`${index}-${subIndex}`)}
                >
                  <button
                    onClick={subItem.onClick}
                    className={`w-full text-left text-lg font-semibold py-3 px-4 rounded-lg transition-all duration-200 flex items-center justify-between ${
                      hoveredSubItem === `${index}-${subIndex}`
                        ? "text-[#5bc0eb] bg-blue-50"
                        : "text-gray-800 hover:text-[#5bc0eb] hover:bg-gray-50"
                    }`}
                  >
                    {subItem.name}
                    {subItem.subItems && <ChevronRight className="w-4 h-4" />}
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-[600px] py-6 px-6">
            {hoveredSubItem &&
              (() => {
                const [itemIndex, subItemIndex] = hoveredSubItem
                  .split("-")
                  .map(Number);
                if (itemIndex !== index) return null;

                const subItem = item.subItems[subItemIndex];
                if (!subItem?.subItems) return null;

                return (
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4 border-b border-gray-200 pb-2">
                      {subItem.name}
                    </h3>
                    <div className="grid grid-cols-2 gap-6">
                      {subItem.subItems.map((regionItem, regionIndex) => (
                        <div key={regionIndex} className="space-y-3">
                          <button
                            onClick={regionItem.onClick}
                            className="block w-full text-left text-base font-semibold text-gray-700 hover:text-[#5bc0eb] transition-colors border-b border-gray-100 pb-2"
                          >
                            {regionItem.name}
                          </button>
                          {regionItem.subItems && (
                            <div className="grid grid-cols-1 gap-1 ml-2">
                              {regionItem.subItems
                                .slice(0, 12)
                                .map((countryItem, countryIndex) => (
                                  <button
                                    key={countryIndex}
                                    onClick={countryItem.onClick}
                                    className="block w-full text-left text-sm text-gray-600 hover:text-[#5bc0eb] transition-colors py-1 truncate hover:bg-blue-50 px-2 rounded"
                                    title={countryItem.name}
                                  >
                                    {countryItem.name}
                                  </button>
                                ))}
                              {regionItem.subItems.length > 12 && (
                                <button
                                  onClick={regionItem.onClick}
                                  className="block w-full text-left text-sm text-[#5bc0eb] hover:text-blue-700 transition-colors py-1 px-2 font-medium"
                                >
                                  {" + " +
                                    (regionItem.subItems.length - 12) +
                                    " quốc gia khác..."}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}

            {!hoveredSubItem && (
              <div className="text-center py-12">
                <div className="text-gray-400 mb-4">
                  <Globe className="w-16 h-16 mx-auto" />
                </div>
                <h3 className="text-lg font-semibold text-gray-600 mb-2">
                  Chọn loại sản phẩm
                </h3>
                <p className="text-gray-500">
                  Di chuột qua SIM Vật Lý hoặc eSIM để xem các quốc gia có sẵn
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  return (
    <ul className="hidden lg:flex items-center space-x-8 font-semibold text-lg text-gray-700">
      {menuItems.map((item, index) => (
        <li
          key={index}
          className={`relative group py-4 ${
            pathname === item.link ? "active" : ""
          }`}
        >
          {item.link ? (
            <Link
              href={item.link}
              className={`relative hover:text-[#5bc0eb] transition-colors flex items-center ${
                pathname === item.link ? "text-[#5bc0eb]" : ""
              } after:content-[''] after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:bg-[#5bc0eb] after:transition-all after:duration-300 ${
                pathname === item.link
                  ? "after:w-full"
                  : "after:w-0 hover:after:w-full"
              }`}
            >
              {item.name}
              {item.subItems && <ChevronDown className="w-3 ml-1" />}
            </Link>
          ) : (
            <button
              onClick={item.onClick}
              className="relative hover:text-[#5bc0eb] transition-colors flex items-center text-gray-700"
            >
              {item.name}
              {item.subItems && <ChevronDown className="w-3 ml-1" />}
            </button>
          )}
          {item.subItems && renderDesktopMegaMenu(item, index)}
        </li>
      ))}
    </ul>
  );
};
