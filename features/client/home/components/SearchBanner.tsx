// frontend/features/client/home/components/SearchBanner.tsx
// Định nghĩa type ProductSearchResult để mô tả cấu trúc phản hồi sản phẩm tìm kiếm.
interface ProductSearchResult {
  code: string;
  cover: {
    url: string;
    mediaCode: string;
  };
  name: {
    vi: string;
    en: string;
  };
  priceRange: {
    vnd: {
      min: number;
      max: number;
    };
    usd: {
      min: number;
      max: number;
    };
  };
}
import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image"; // Thêm import cho hình ảnh
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { useSearchProducts } from "../hooks/useHome";
import ESimSupportModal from "./ESimSupportModal";

// Define type for placeholders
interface PlaceholderMap {
  [key: string]: string[];
  en: string[];
  vi: string[];
}

const SearchBanner = () => {
  const t = useTranslations("SearchBanner");
  const locale = useLocale(); // Get current locale (e.g., 'en' or 'vi')
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const [isTyping, setIsTyping] = useState(true);
  const [index, setIndex] = useState(0);
  const [currentPlaceholderIndex, setCurrentPlaceholderIndex] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const { products, loading, error } = useSearchProducts(searchQuery);

  // Placeholder text for both languages (two messages per language)
  const placeholders: PlaceholderMap = {
    en: [
      "Find the Perfect SIM for Your Trip ...",
      "Search SIMs by Carrier ...",
    ],
    vi: [
      "Tìm SIM Hoàn Hảo Cho Chuyến Đi Của Bạn ...",
      "Tìm SIM Theo Nhà Mạng ...",
    ],
  };

  // Typing animation effect (left to right, cycling through placeholders)
  useEffect(() => {
    const currentPlaceholders = placeholders[locale] || placeholders.en; // Fallback to English
    const currentText = currentPlaceholders[currentPlaceholderIndex];
    const typeSpeed = 100; // Speed of typing (ms)
    const deleteSpeed = 50; // Speed of deleting (ms)
    const pauseTime = 1000; // Pause before deleting/typing again (ms)

    let timeout: NodeJS.Timeout;

    if (isTyping) {
      if (index < currentText.length) {
        timeout = setTimeout(() => {
          setPlaceholder((prev) => prev + currentText[index]);
          setIndex((prev) => prev + 1);
        }, typeSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(false);
        }, pauseTime);
      }
    } else {
      if (index > 0) {
        timeout = setTimeout(() => {
          setPlaceholder((prev) => prev.slice(0, -1));
          setIndex((prev) => prev - 1);
        }, deleteSpeed);
      } else {
        timeout = setTimeout(() => {
          setIsTyping(true);
          setIndex(0);
          setCurrentPlaceholderIndex(
            (prev) => (prev + 1) % currentPlaceholders.length
          ); // Cycle to next placeholder
        }, pauseTime);
      }
    }

    return () => clearTimeout(timeout);
  }, [index, isTyping, locale, currentPlaceholderIndex]);

  const handleCountryKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    const char = e.key;
    if (
      !/^[a-zA-Z\s]$/.test(char) &&
      e.key !== "Backspace" &&
      e.key !== "Delete"
    ) {
      e.preventDefault();
    }
  };

  return (
    <div className="container mx-auto relative bg-gradient-to-b from-[#2bc0e4] to-[#eaecc6] text-white rounded-b-[20px] overflow-hidden">
      {/* Wave background */}
      <Image
        src="/img/wave.svg"
        alt="Wave background for search banner" // Tối ưu alt
        className="absolute top-0 left-0 w-full h-auto max-h-[200px] object-cover pointer-events-none"
        width={1200} // Thêm width/height
        height={200}
      />
      <div className="relative z-10 flex flex-col items-center py-8 px-4">
        <h2 className="text-xl sm:text-2xl md:text-3xl font-bold mb-4 text-center text-white drop-shadow-lg">
          {t("heading")}
        </h2>

        {/* Search Form */}
        <div className="flex w-full max-w-lg bg-white rounded-full shadow-md overflow-hidden relative">
          {/* Country Input */}
          <div className="flex-1 flex justify-center items-center pr-10 relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={placeholder}
              pattern="[A-Za-z\s]+"
              className="w-full pl-8 pr-3 py-2 text-black outline-none placeholder-gray-400 text-left text-sm"
              onKeyDown={handleCountryKeyDown}
            />
            {/* Search icon */}
            <button
              type="button"
              disabled={!searchQuery.trim()}
              onClick={() => {}}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 hover:bg-gray-100 transition-colors rounded-full"
              aria-label="Search for SIM products" // Thêm aria-label cho accessibility
            >
              <Search className="text-sky-500 w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Kết quả tìm kiếm */}
        {searchQuery.trim() && (
          <div className="mt-4 w-full max-w-lg bg-white rounded-lg shadow-md p-4 text-black">
            {loading && (
              <p className="text-sm text-gray-500">Đang tìm kiếm...</p>
            )}
            {error && <p className="text-sm text-red-500">Có lỗi xảy ra.</p>}

            {!loading && !error && products.length === 0 && (
              <p className="text-sm text-gray-500">
                Không tìm thấy sản phẩm nào.
              </p>
            )}

            {!loading && !error && products.length > 0 && (
              <ul className="divide-y divide-gray-200">
                {products.map((product: ProductSearchResult) => {
                  const imageUrl = product.cover?.url?.startsWith("http")
                    ? product.cover.url
                    : `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.cover?.url}`;
                  return (
                    <li key={product.code} className="py-2">
                      <Link
                        href={`/san-pham/chi-tiet/${product.code}`}
                        className="flex items-center gap-3 hover:bg-gray-100 p-2 rounded transition"
                      >
                        <Image
                          src={imageUrl}
                          alt={`${
                            product.name?.en || product.name?.vi || ""
                          } product image`} // Tối ưu alt
                          className="w-10 h-10 object-cover rounded"
                          width={40}
                          height={40}
                          unoptimized
                        />
                        <div>
                          <p className="text-sm font-medium">
                            {product.name?.vi || product.name?.en || ""}
                          </p>
                          <p className="text-xs text-gray-500">
                            {product.priceRange?.vnd?.min} -{" "}
                            {product.priceRange?.vnd?.max} đ
                          </p>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        )}

        {/* Device Check Link */}
        <p className="mt-3 text-[#0099ff] text-center font-semibold text-xs sm:text-sm">
          {t("checkDeviceText")}{" "}
          <button
            onClick={() => setIsModalOpen(true)}
            className="text-red-600 font-semibold hover:text-red-700 transition-colors"
            aria-label={t("checkDeviceLink")} // Thêm aria-label
          >
            {t("checkDeviceLink")}
          </button>
        </p>
      </div>

      {/* Modal */}
      <ESimSupportModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </div>
  );
};

export default SearchBanner;
