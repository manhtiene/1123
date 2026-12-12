"use client"
import { Menu, ShoppingCart } from 'lucide-react'
import Image from "next/image"
import Link from "next/link"
import { useEffect, useRef, useState } from "react"
import { useNavigationConfig } from "../configs/navigation-config"
import { useNavigation } from "../hooks/useNavigation"
import type { MenuItem } from "../types/navigation-type"
import { DesktopMenu } from "./DesktopMenu"
import { LanguageDropdown } from "./LanguageDropdown"
import { MobileMenu } from "./MobileMenu"

// Updated cart item interface to match the new localStorage structure
interface CartItemFromStorage {
  productCode: string
  variantCode: string
  quantity: number
  price: number
  originalPrice: number
  productName: string
  image: string
  variantInfo: {
    capacity: string
    duration: number
  }
}

export default function NavigationMenu() {
  const navigationConfig = useNavigationConfig()
  const {
    isClient,
    isMobileMenuOpen,
    setIsMobileMenuOpen,
    showLanguageDropdown,
    setShowLanguageDropdown,
    showMobileLanguageDropdown,
    setShowMobileLanguageDropdown,
    expandedMobileItems,
    expandedMobileSubItems,
    hoveredDesktopItem,
    setHoveredDesktopItem,
    hoveredSubItem,
    setHoveredSubItem,
    pathname,
    locale,
    t,
    switchLanguage,
    handleProductMenuClick,
    closeMobileMenu,
    toggleMobileSubmenu,
    toggleMobileSubSubmenu,
  } = useNavigation()
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const languageDropdownRef = useRef<HTMLDivElement>(null)
  const mobileLanguageDropdownRef = useRef<HTMLDivElement>(null)

  // State to hold the total quantity of items in the cart
  const [cartItemCount, setCartItemCount] = useState(0)

  // Function to load cart count from localStorage
  const loadCartCountFromLocalStorage = () => {
    if (!isClient) return // Ensure this runs only on the client
    try {
      const cartData = localStorage.getItem("cart")
      if (cartData) {
        const parsedCart: CartItemFromStorage[] = JSON.parse(cartData)
        const totalQuantity = parsedCart.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0)
        setCartItemCount(totalQuantity)
      } else {
        setCartItemCount(0)
      }
    } catch (error) {
      console.error("Failed to load cart from localStorage:", error)
      setCartItemCount(0)
    }
  }

  // Effect to load cart count on component mount and listen for storage changes
  useEffect(() => {
    if (!isClient) return; // Ensure this runs only on the client
    loadCartCountFromLocalStorage() // Load on initial mount

    const handleCartUpdate = () => {
      loadCartCountFromLocalStorage();
    };

    // Listen for changes in localStorage (e.g., from other tabs/windows)
    window.addEventListener("storage", handleCartUpdate)
    // Listen for custom event dispatched by the same window/tab
    window.addEventListener("cartUpdated", handleCartUpdate) // Thêm dòng này

    return () => {
      window.removeEventListener("storage", handleCartUpdate)
      window.removeEventListener("cartUpdated", handleCartUpdate) // Thêm dòng này
    }
  }, [isClient]) // Re-run if isClient changes (though it's usually constant)

  useEffect(() => {
    if (!isMobileMenuOpen && isClient) {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen, isClient])

  useEffect(() => {
    if (!isClient) return
    const handleGlobalEvents = (event: MouseEvent | TouchEvent | KeyboardEvent) => {
      if (event instanceof KeyboardEvent && event.key === "Escape") {
        closeMobileMenu()
        setShowLanguageDropdown(false)
        setShowMobileLanguageDropdown(false)
        return
      }
      const target = event.target as Node
      if (isMobileMenuOpen && mobileMenuRef.current && !mobileMenuRef.current.contains(target)) {
        closeMobileMenu()
      }
      if (showLanguageDropdown && languageDropdownRef.current && !languageDropdownRef.current.contains(target)) {
        setShowLanguageDropdown(false)
      }
      if (
        showMobileLanguageDropdown &&
        mobileLanguageDropdownRef.current &&
        !mobileLanguageDropdownRef.current.contains(target)
      ) {
        setShowMobileLanguageDropdown(false)
      }
    }
    document.addEventListener("mousedown", handleGlobalEvents, true)
    document.addEventListener("touchstart", handleGlobalEvents, true)
    document.addEventListener("keydown", handleGlobalEvents, true)
    return () => {
      document.removeEventListener("mousedown", handleGlobalEvents, true)
      document.removeEventListener("touchstart", handleGlobalEvents, true)
      document.removeEventListener("keydown", handleGlobalEvents, true)
    }
  }, [isMobileMenuOpen, showLanguageDropdown, showMobileLanguageDropdown, closeMobileMenu, isClient])

  useEffect(() => {
    if (!isClient) return
    closeMobileMenu()
  }, [pathname, closeMobileMenu, isClient])

  const menuItems: MenuItem[] = [
    { name: t("home"), link: "/" },
    {
      name: t("product"),
      link: "/san-pham",
      subItems: [
        {
          name: t("eSim"),
          link: "/san-pham",
          subItems: [
            {
              name: t("asia"),
              onClick: () => handleProductMenuClick("eSim", "Asia", null),
              subItems: [],
            },
            {
              name: t("europe"),
              onClick: () => handleProductMenuClick("eSim", "Europe", null),
              subItems: [],
            },
            {
              name: t("northAmerica"),
              onClick: () => handleProductMenuClick("eSim", "North America", null),
              subItems: [],
            },
            {
              name: t("southAmerica"),
              onClick: () => handleProductMenuClick("eSim", "South America", null),
              subItems: [],
            },
            {
              name: t("africa"),
              onClick: () => handleProductMenuClick("eSim", "Africa", null),
              subItems: [],
            },
            {
              name: t("australia"),
              onClick: () => handleProductMenuClick("eSim", "Australia", null),
              subItems: [],
            },
            {
              name: t("antarctica"),
              onClick: () => handleProductMenuClick("eSim", "Antarctica", null),
              subItems: [],
            },
          ],
        },
        ...(locale === "vi"
          ? [
              {
                name: t("physicalSim"),
                link: "/san-pham",
                subItems: [
                  {
                    name: t("asia"),
                    onClick: () => handleProductMenuClick("eSim", "Asia", null),
                    subItems: [],
                  },
                  {
                    name: t("europe"),
                    onClick: () => handleProductMenuClick("eSim", "Europe", null),
                    subItems: [],
                  },
                  {
                    name: t("northAmerica"),
                    onClick: () => handleProductMenuClick("eSim", "North America", null),
                    subItems: [],
                  },
                  {
                    name: t("southAmerica"),
                    onClick: () => handleProductMenuClick("eSim", "South America", null),
                    subItems: [],
                  },
                  {
                    name: t("africa"),
                    onClick: () => handleProductMenuClick("eSim", "Africa", null),
                    subItems: [],
                  },
                  {
                    name: t("australia"),
                    onClick: () => handleProductMenuClick("eSim", "Australia", null),
                    subItems: [],
                  },
                  {
                    name: t("antarctica"),
                    onClick: () => handleProductMenuClick("eSim", "Antarctica", null),
                    subItems: [],
                  },
                ],
              },
            ]
          : []),
      ],
    },
    // { name: t("promotions"), link: "#" },
    // { name: t("partnership"), link: "/hop-tac" },
    { name: t("guides"), link: "/huong-dan" },
  ]

  return (
    <>
      <div className="bg-white shadow-sm">
        <nav className="container mx-auto flex items-center justify-between px-4">
          <button
            onClick={() => {
              setIsMobileMenuOpen(!isMobileMenuOpen)
              if (!isMobileMenuOpen && isClient) {
                document.body.style.overflow = "hidden"
              }
            }}
            aria-label="Toggle menu"
            className="lg:hidden flex items-center text-gray-700 text-2xl hover:text-[#5bc0eb] transition-colors"
            type="button"
            style={{ touchAction: "manipulation" }}
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex-1 flex justify-center lg:justify-start">
            <Link
              href={navigationConfig.logo.src === "/logo/SIMHUB.png" ? "/" : navigationConfig.logo.src}
              className="flex items-center"
            >
              <Image
                src={navigationConfig.logo.src || "/placeholder.svg"}
                alt={navigationConfig.logo.alt}
                width={navigationConfig.logo.width}
                height={navigationConfig.logo.height}
                className="w-[170px] h-auto object-contain"
                priority
              />
            </Link>
          </div>
          <div className="lg:hidden flex items-center cursor-pointer hover:text-[#5bc0eb] text-gray-700 text-lg relative">
            <Link href={navigationConfig.cart.link} className="flex items-center">
              <div className="relative">
                <ShoppingCart className="w-6 h-6" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartItemCount} {/* Display the dynamic cart item count */}
                </span>
              </div>
            </Link>
          </div>
          <DesktopMenu
            menuItems={menuItems}
            pathname={pathname}
            hoveredDesktopItem={hoveredDesktopItem}
            setHoveredDesktopItem={setHoveredDesktopItem}
            hoveredSubItem={hoveredSubItem}
            setHoveredSubItem={setHoveredSubItem}
          />
          <div className="hidden lg:block ml-6">
            <Link
              href={navigationConfig.cart.link}
              className="flex items-center space-x-2 cursor-pointer hover:text-[#5bc0eb] text-lg text-gray-700 font-semibold"
            >
              <span>{navigationConfig.cart.label}</span>
              <div className="relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                  {cartItemCount} {/* Display the dynamic cart item count */}
                </span>
              </div>
            </Link>
          </div>
          <div className="hidden lg:block ml-6">
            <LanguageDropdown
              languages={navigationConfig.languages.available}
              locale={locale}
              showDropdown={showLanguageDropdown}
              setShowDropdown={setShowLanguageDropdown}
              switchLanguage={switchLanguage}
            />
          </div>
        </nav>
      </div>
      <div className="border-t border-gray-200" />
      {/* MobileMenu component is included here */}
      <MobileMenu
        menuItems={menuItems}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
        expandedMobileItems={expandedMobileItems}
        toggleMobileSubmenu={toggleMobileSubmenu}
        expandedMobileSubItems={expandedMobileSubItems}
        toggleMobileSubSubmenu={toggleMobileSubSubmenu}
        closeMobileMenu={closeMobileMenu}
        handleProductMenuClick={handleProductMenuClick}
        languages={navigationConfig.languages.available}
        locale={locale}
        showMobileLanguageDropdown={showMobileLanguageDropdown}
        setShowMobileLanguageDropdown={setShowMobileLanguageDropdown}
        switchLanguage={switchLanguage}
      />
    </>
  )
}
