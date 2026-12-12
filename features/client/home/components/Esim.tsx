// frontend/features/client/home/components/Esim.tsx
"use client";

import axiosInstance from "@/shared/lib/axios"; // Adjust path if needed
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type React from "react";
import { useEffect, useState } from "react";

import {
  useContinentsByType,
  useProductsByCategoryType,
} from "../hooks/useHome";
import { Product } from "../types/product-home.type";

// --- [Standardized continent list] ---
export const CONTINENTS = {
  ASIA: { vi: "Châu Á", en: "Asia" },
  EUROPE: { vi: "Châu Âu", en: "Europe" },
  NORTH_AMERICA: { vi: "Bắc Mỹ", en: "North America" },
  SOUTH_AMERICA: { vi: "Nam Mỹ", en: "South America" },
  AFRICA: { vi: "Châu Phi", en: "Africa" },
  AUSTRALIA: { vi: "Châu Úc", en: "Australia" },
  ANTARCTICA: { vi: "Châu Nam Cực", en: "Antarctica" },
} as const;

// --- [Helper: Normalize Continent from en to key] ---
export function normalizeContinentKey(enValue?: string): string | undefined {
  if (!enValue) return undefined;
  const normalizedMap = Object.keys(CONTINENTS).reduce((map, key) => {
    const formatted = key.replace(/_/g, " ").toLowerCase();
    map[formatted] = key;
    return map;
  }, {} as Record<string, string>);
  const normalizedInput = enValue.toLowerCase().replace(/_/g, " ");
  const matchedKey = normalizedMap[normalizedInput];
  return matchedKey;
}

const Esim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>("ALL");
  const router = useRouter();
  const t = useTranslations("Esim");
  const locale = useLocale();

  const { continents } = useContinentsByType("esim");

  const normalizedKey = normalizeContinentKey(activeTab);
  const [manualData, setManualData] = useState<{
    products: Product[];
    loading: boolean;
    error?: string;
  }>({
    products: [],
    loading: false,
  });

  useEffect(() => {
    if (activeTab !== "all" && normalizedKey) {
      setManualData((prev) => ({ ...prev, loading: true }));
      axiosInstance
        .get(
          `${process.env.NEXT_PUBLIC_API_URL}/products/type/eSim/continent/${normalizedKey}`
        )
        .then((res) => {
          const items = res.data?.data?.items || [];
          setManualData({ products: items, loading: false });
        })
        .catch((err) => {
          setManualData({ products: [], loading: false, error: err.message });
        });
    }
  }, [activeTab, normalizedKey]);

  const productHook = useProductsByCategoryType("eSim");
  const products =
    activeTab === "all" || !normalizedKey
      ? productHook.products
      : manualData.products;
  const loading =
    activeTab === "all" || !normalizedKey
      ? productHook.loading
      : manualData.loading;
  const error =
    activeTab === "all" || !normalizedKey
      ? productHook.error
      : manualData.error;

  const tabs = [
    { id: "ALL", name: t("tabs.all") },
    ...continents.map((continent: { vi: string; en: string }) => {
      const normalizedKey = normalizeContinentKey(continent.en);
      return {
        id: normalizedKey ?? continent.en.toUpperCase().replace(/\s+/g, "_"),
        name: normalizedKey
          ? t(`tabs.${normalizedKey.toLowerCase()}`)
          : continent.en,
      };
    }),
  ];

  const formatPrice = (
    minPriceVND: number,
    maxPriceVND: number,
    minPriceUSD: number,
    maxPriceUSD: number
  ): string => {
    if (locale === "vi") {
      return `${minPriceVND.toLocaleString(
        "vi-VN"
      )}₫ ~ ${maxPriceVND.toLocaleString("vi-VN")}₫`;
    }
    return `$${minPriceUSD.toLocaleString(
      "en-US"
    )} ~ $${maxPriceUSD.toLocaleString("en-US")}`;
  };

  const filteredProducts = products;

  const handleViewAll = () => {
    router.push("/san-pham");
  };

  const handleProductClick = (code: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    router.push(`/san-pham/chi-tiet/${code}`);
  };

  return (
    <div className="container mx-auto p-1 relative">
      {/* Overlay loading spinner */}
      {loading && (
        <div className="absolute inset-0 z-20 bg-white/60 backdrop-blur-sm flex items-center justify-center rounded">
          <div className="animate-spin h-10 w-10 border-4 border-cyan-500 border-t-transparent rounded-full"></div>
        </div>
      )}

      {/* ==== Header ==== */}
      <div className="relative mb-2 flex items-center justify-between">
        <h2 className="group relative inline-block text-red-500 font-bold px-4 sm:px-6 py-2 text-lg sm:text-xl lg:text-2xl overflow-hidden btn-grad-hover">
          <span className="relative z-10">{t("title")}</span>
          <span className="shine-diagonal" />
        </h2>
        <button
          onClick={handleViewAll}
          className="relative text-white font-medium px-3 py-1.5 rounded text-sm sm:text-base overflow-hidden group btn-grad-hover mr-2"
          aria-label={t("viewAll")}
        >
          <span className="relative z-10">{t("viewAll")}</span>
          <span className="shine-diagonal" />
        </button>
        <div className="absolute top-0 left-0 w-full h-[2px] bg-cyan-500 -z-10" />
      </div>

      {/* ==== Tabs ==== */}
      <div className="flex overflow-x-auto mb-6 bg-white rounded-lg shadow-sm scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 sm:px-6 py-2 sm:py-3 font-medium text-xs sm:text-sm cursor-pointer whitespace-nowrap transition-colors duration-200 ease-in-out ${
              activeTab === tab.id
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-cyan-600"
            }`}
            aria-label={`Select tab ${tab.name}`}
          >
            {tab.name}
          </button>
        ))}
      </div>

      {/* ==== Grid Products ==== */}
      {error ? (
        <div className="text-center text-red-600">{`❌ ${error}`}</div>
      ) : (
        <div
          className={`grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-1 md:gap-3 px-2 md:px-0 mb-6 sm:mb-8 transition-opacity duration-300 ${
            loading ? "opacity-50 pointer-events-none" : "opacity-100"
          }`}
        >
          {filteredProducts.slice(0, 10).map((product: Product) => (
            <div
              key={product.code}
              onClick={handleProductClick(product.code)}
              className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 ease-out cursor-pointer flex flex-col"
            >
              <div className="relative group overflow-hidden">
                <figure className="relative w-full aspect-[1/1]">
                  <Image
                    src={
                      product.cover.url.startsWith("http")
                        ? product.cover.url
                        : `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.cover.url}`
                    }
                    alt={`${product.name.en} eSIM product for travel`}
                    fill
                    className="object-contain w-full h-full"
                    sizes="(max-width: 768px) 100vw, 50vw"
                    loading="lazy"
                    unoptimized
                  />
                </figure>
                <div className="absolute inset-0 pointer-events-none overflow-hidden border-b-2 border-gray-300 pb-2 w-[99%] mx-auto">
                  <div className="shine-diagonal" />
                </div>
              </div>

              <div className="p-2 sm:p-3 flex flex-col flex-1 justify-between">
                <h3 className="text-sm md:text-[16px] font-medium text-gray-800 mb-2 leading-snug break-words">
                  {product.name[locale === "vi" ? "vi" : "en"]}
                </h3>
                <div className="mt-auto">
                  <div className="flex">
                    <span className="text-xs sm:text-sm text-gray-800 flex items-center gap-1">
                      {t("product.price")}
                      <span className="productCard__priceShine font-bold text-red-600">
                        {formatPrice(
                          product.priceRange.vnd.min,
                          product.priceRange.vnd.max,
                          product.priceRange.usd.min,
                          product.priceRange.usd.max
                        )}
                      </span>
                    </span>
                  </div>
                  <div className="flex items-end justify-end">
                    <button
                      onClick={handleProductClick(product.code)}
                      className="productCard__addToCart group relative text-white text-xs sm:text-sm px-2 sm:px-3 py-2 transition-all duration-300 ease-out flex items-center"
                      style={{
                        borderTopLeftRadius: "10px",
                        borderBottomLeftRadius: "0",
                        borderTopRightRadius: "0",
                        borderBottomRightRadius: "10px",
                      }}
                      aria-label={t("product.addToCart")}
                    >
                      <span className="productCard__addToCartText relative z-10 transition-colors duration-300 flex items-center">
                        <i className="fas fa-shopping-cart mr-1" />
                        {t("product.addToCart")}
                      </span>
                      <span className="productCard__shineDiagonal" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Esim;
