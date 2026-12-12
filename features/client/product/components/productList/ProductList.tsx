// frontend/features/client/product/components/productList/ProductList.tsx
"use client";

import { useProductFilter } from "@/features/client/product/contexts/ProductFilterContext";
import { Product } from "@/features/client/product/types/product-detail-type";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";

interface ProductListProps {
  products: Product[];
  loading: boolean;
}

export default function ProductList({ products, loading }: ProductListProps) {
  const t = useTranslations("ProductList");
  const locale = useLocale();
  const { filters } = useProductFilter();
  const router = useRouter();

  if (loading) return <div>{t("loading")}</div>;

  let displayedProducts = products;
  if (locale === "en" && filters.type === "physical") {
    return <div>{t("noProducts")}</div>;
  }

  if (displayedProducts.length === 0) return <div>{t("noProducts")}</div>;

  return (
    <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4  gap-1 md:gap-3 px-2 md:px-0 mb-6 sm:mb-8 transition-opacity duration-300">
      {displayedProducts.map((p: Product) => {
        // Fixed price display logic based on locale
        const price =
          locale === "vi"
            ? `${p.priceRange.vnd.min.toLocaleString(
                "vi-VN"
              )}đ - ${p.priceRange.vnd.max.toLocaleString("vi-VN")}đ`
            : p.priceRange.usd
            ? `$${p.priceRange.usd.min} - $${p.priceRange.usd.max}`
            : `$${(p.priceRange.vnd.min / 24000).toFixed(2)} - $${(
                p.priceRange.vnd.max / 24000
              ).toFixed(2)}`;

        const name = locale === "vi" ? p.name.vi : p.name.en;

        return (
          <div
            key={p.code}
            className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300 ease-out cursor-pointer flex flex-col"
          >
            <div className="relative group overflow-hidden">
              <Image
                src={
                  p.cover.url.startsWith("http")
                    ? p.cover.url
                    : `${process.env.NEXT_PUBLIC_IMAGE_URL}${p.cover.url}`
                }
                alt={name}
                width={400}
                height={400}
                className="h-full"
                unoptimized
              />
              <div className="absolute inset-0 pointer-events-none overflow-hidden border-b-2 border-gray-300 pb-2 w-[100%] mx-auto">
                <div className="shine-diagonal" />
              </div>
            </div>
            <div className="p-2 sm:p-3 flex flex-col flex-1 justify-between">
              <h3 className="text-sm md:text-[16px] font-medium text-gray-800 mb-2 leading-snug break-words">
                {name}
              </h3>
              <div className="mt-auto">
                <div className="flex">
                  <span className="text-sm text-gray-500 mr-1">
                    {t("price")}:{" "}
                  </span>
                  <span className="productCard__priceShine font-bold text-red-600">
                    {price}
                  </span>
                </div>
                <div className="flex items-end justify-end">
                  <button
                    onClick={() => router.push(`/san-pham/chi-tiet/${p.code}`)}
                    className="productCard__addToCart group relative text-white text-xs sm:text-sm px-2 sm:px-3 py-2 transition-all duration-300 ease-out flex items-center"
                    style={{
                      borderTopLeftRadius: "10px",
                      borderBottomLeftRadius: "0",
                      borderTopRightRadius: "0",
                      borderBottomRightRadius: "10px",
                    }}
                  >
                    <span className="productCard__addToCartText relative z-10 transition-colors duration-300 flex items-center">
                      <i className="fas fa-shopping-cart mr-1" />
                      {t("viewDetails")}
                    </span>
                    <span className="productCard__shineDiagonal" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      <style jsx>{`
        .shine-diagonal {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            130deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(255, 255, 255, 0.6) 50%,
            rgba(255, 255, 255, 0) 70%
          );
          transform: translateX(-100%) rotate(0deg);
          transition: transform 1s ease-out, opacity 0.5s ease-out;
          opacity: 0;
          pointer-events: none;
        }

        .group:hover .shine-diagonal {
          transform: translateX(100%) rotate(0deg);
          opacity: 1;
        }

        .btn-grad-hover {
          background-image: linear-gradient(
            to right,
            #00d2ff 0%,
            #06b6d4 51%,
            #00d2ff 100%
          );
          background-size: 200% auto;
          background-position: left center;
          transition: all 0.5s ease-in-out;
          box-shadow: 0 0 20px #eee;
        }

        .btn-grad-hover:hover {
          background-position: right center;
        }

        .productCard__addToCartText {
          text-rendering: optimizeLegibility;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        .productCard__addToCart {
          background-image: linear-gradient(
            to right,
            #00d2ff 0%,
            #06b6d4 51%,
            #00d2ff 100%
          );
          background-size: 200% auto;
          background-position: left center;
          transition: all 0.5s ease-in-out;
          box-shadow: 0 0 20px #eee;
        }

        .productCard__addToCart:hover {
          background-position: right center;
        }

        .productCard__shineDiagonal {
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(
            130deg,
            rgba(255, 255, 255, 0) 30%,
            rgba(255, 255, 255, 0.6) 50%,
            rgba(255, 255, 255, 0) 70%
          );
          transform: translateX(-100%) rotate(0deg);
          transition: transform 1s ease-out, opacity 0.5s ease-out;
          opacity: 0;
          pointer-events: none;
          z-index: 1;
        }

        .group:hover .productCard__shineDiagonal {
          transform: translateX(100%) rotate(0deg);
          opacity: 1;
        }

        .productCard__priceShine {
          position: relative;
          display: inline-block;
          overflow: hidden;
        }

        .productCard__priceShine::before {
          content: "";
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            120deg,
            rgba(255, 255, 255, 0) 0%,
            rgba(255, 255, 255, 0.6) 50%,
            rgba(255, 255, 255, 0) 100%
          );
          transform: skewX(-20deg);
        }

        .productCard__priceShine:hover::before {
          animation: shineMove 0.8s ease-in-out forwards;
        }

        @keyframes shineMove {
          0% {
            left: -75%;
          }
          100% {
            left: 125%;
          }
        }
      `}</style>
    </div>
  );
}
