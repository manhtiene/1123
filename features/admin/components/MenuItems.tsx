"use client";

import {
  ChevronDown,
  ChevronRight,
  Globe,
  Package,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { useAdminPage } from "../contexts/AdminPageContext";
import { useSidebar } from "../contexts/SidebarContext";

interface MenuItemsProps {
  isSidebarOpen: boolean;
}

interface SubMenuItem {
  label: string;
  page: string;
}

interface MenuItem {
  id: string;
  icon: LucideIcon;
  label: string;
  page?: string;
  isWebLink?: boolean;
  href?: string;
  hasSubmenu?: boolean;
  submenu?: SubMenuItem[];
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

const MenuItems = ({ isSidebarOpen }: MenuItemsProps) => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const { setCurrentPage } = useAdminPage();
  const { toggleSidebar, toggleMobileMenu, isMobile } = useSidebar();

  const toggleSubmenu = (menu: string) => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  // Mapping cho trang mặc định khi sidebar đóng
  const getDefaultPageForCollapsedMenu = (itemId: string): string | null => {
    const defaultPages: Record<string, string> = {
      products: "products-list",
      orders: "orders-all",
      users: "users-customers",
      content: "content-homepage",
      media: "media-gallery",
      reports: "reports-revenue",
      payment: "payment-methods",
      settings: "settings-website",
      security: "security-password",
      "developer-guide": "product-management",
    };
    return defaultPages[itemId] || null;
  };

  const menuSections: MenuSection[] = [
    {
      title: "TỔNG QUAN",
      items: [
        {
          id: "website",
          icon: Globe,
          label: "Xem trang web",
          isWebLink: true,
          href: "/",
        },
      ],
    },
    {
      title: "QUẢN LÝ SẢN PHẨM",
      items: [
        {
          id: "products",
          icon: Package,
          label: "Sản phẩm",
          hasSubmenu: true,
          submenu: [
            { label: "Danh mục sản phẩm", page: "products-categories" },
            { label: "Danh sách sản phẩm", page: "products-list" },
          ],
        },
      ],
    },
    {
      title: "QUẢN LÝ ĐƠN HÀNG",
      items: [
        {
          id: "orders",
          icon: ShoppingCart,
          label: "Đơn hàng",
          hasSubmenu: true,
          submenu: [
            { label: "Danh sách đơn hàng", page: "orders-all" },
            { label: "Mã giảm giá", page: "MaGiamGia" },
          ],
        },
      ],
    },
  ];

  const handleItemClick = (item: MenuItem) => {
    if (item.isWebLink && item.href) {
      window.open(item.href, "_blank");
    } else if (item.hasSubmenu) {
      // Nếu sidebar đang đóng và không phải mobile
      if (!isSidebarOpen && !isMobile) {
        // Mở trang mặc định và mở sidebar
        const defaultPage = getDefaultPageForCollapsedMenu(item.id);
        if (defaultPage) {
          setCurrentPage(defaultPage);
        }
        toggleSidebar(); // Mở sidebar
        return;
      }
      // Nếu sidebar đang mở và không phải mobile, toggle submenu
      if (isSidebarOpen && !isMobile) {
        toggleSubmenu(item.id);
        return;
      }
      // Nếu là mobile, toggle submenu
      toggleSubmenu(item.id);
    } else if (item.page) {
      // Nếu sidebar đang đóng và không phải mobile, mở sidebar và navigate
      if (!isSidebarOpen && !isMobile) {
        setCurrentPage(item.page);
        toggleSidebar();
        return;
      }
      // Nếu sidebar đã mở, navigate đến trang
      setCurrentPage(item.page);
      // Đóng menu tương ứng dựa trên thiết bị
      if (isMobile) {
        toggleMobileMenu(); // Đóng mobile menu trên thiết bị di động
      }
    }
  };

  const handleSubItemClick = (subItem: SubMenuItem) => {
    if (subItem.page) {
      setCurrentPage(subItem.page);
      // Đóng menu tương ứng dựa trên thiết bị
      if (isMobile) {
        toggleMobileMenu(); // Đóng mobile menu trên thiết bị di động
      }
    }
  };

  return (
    <div className="py-4">
      {menuSections.map((section, sectionIndex) => (
        <div key={sectionIndex} className="mb-2">
          {isSidebarOpen && (
            <h3 className="px-4 py-2 text-red-600 font-bold text-sm">
              {section.title}
            </h3>
          )}

          {section.items.map((item) => (
            <div key={item.id}>
              <div
                className={`flex items-center px-4 py-2 cursor-pointer transition-colors ${
                  item.isWebLink
                    ? "text-blue-600 hover:bg-blue-50"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
                onClick={() => handleItemClick(item)}
                title={!isSidebarOpen ? item.label : ""}
              >
                <item.icon
                  className={`w-5 h-5 mr-3 flex-shrink-0 ${
                    item.isWebLink ? "text-blue-600" : "text-gray-500"
                  }`}
                />

                {isSidebarOpen && (
                  <>
                    <span
                      className={`flex-grow ${
                        item.isWebLink ? "text-blue-600 font-medium" : ""
                      }`}
                    >
                      {item.label}
                    </span>
                    {item.hasSubmenu &&
                      (activeMenu === item.id ? (
                        <ChevronDown className="w-4 h-4 text-gray-400" />
                      ) : (
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      ))}
                  </>
                )}
              </div>

              {item.hasSubmenu &&
                activeMenu === item.id &&
                isSidebarOpen &&
                item.submenu && (
                  <div className="ml-8 space-y-1">
                    {item.submenu.map((subItem, subIndex) => (
                      <div
                        key={subIndex}
                        className="flex items-center px-4 py-2 text-gray-600 hover:bg-gray-50 cursor-pointer text-sm transition-colors"
                        onClick={() => handleSubItemClick(subItem)}
                      >
                        <span>{subItem.label}</span>
                      </div>
                    ))}
                  </div>
                )}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MenuItems;
