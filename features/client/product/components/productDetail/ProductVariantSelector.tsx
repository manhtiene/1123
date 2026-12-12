// // frontend/features/client/product/components/ProductVariantSelector.tsx
// "use client";
// import { useTranslations } from "next-intl";
// import type React from "react";
// import type {
//   LocalizedString,
//   Product,
//   Variant,
// } from "../../types/product-detail-type";

// interface PriceInfo {
//   showContactUs: boolean;
//   showPrice: boolean;
//   priceVND: number;
//   priceUSD: number;
//   originalPriceVND: number;
//   originalPriceUSD: number;
//   hasValidVariant: boolean;
// }

// interface ProductVariantSelectorProps {
//   product: Product | undefined;
//   selectedCapacity: string | null;
//   selectedDuration: number | null;
//   currentVariant: Variant | null;
//   priceInfo: PriceInfo;
//   handleCapacitySelect: (capacity: string) => void;
//   handleDurationSelect: (duration: number) => void;
//   locale: keyof LocalizedString;
// }

// // Thành phần chọn variant sản phẩm
// const ProductVariantSelector: React.FC<ProductVariantSelectorProps> = ({
//   product,
//   selectedCapacity,
//   selectedDuration,
//   currentVariant,
//   priceInfo,
//   handleCapacitySelect,
//   handleDurationSelect,
//   locale,
// }) => {
//   const t = useTranslations("productDetail");

//   // Hàm định dạng giá tiền
//   const formatPrice = (price: number, currency: "VND" | "USD"): string => {
//     const options: Intl.NumberFormatOptions = { style: "currency", currency };
//     if (currency === "VND") {
//       options.minimumFractionDigits = 0;
//       options.maximumFractionDigits = 0;
//     } else {
//       options.minimumFractionDigits = 2;
//       options.maximumFractionDigits = 2;
//     }
//     return new Intl.NumberFormat(t("locale"), options).format(price);
//   };

//   return (
//     <div className="bg-gray-50 rounded-xl p-6 mb-6">
//       <h3 className="text-lg font-semibold mb-4 text-gray-800">
//         {t("customization.title")} {/* Tùy chỉnh sản phẩm */}
//       </h3>
//       {product && product.capacities && product.durations && (
//         <div className="mb-6">
//           {/* Chọn dung lượng */}
//           <div className="mb-4">
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               {t("customization.capacityLabel")}:{" "}
//               {selectedCapacity
//                 ? `${selectedCapacity}`
//                 : t("customization.selectCapacity")}
//             </label>
//             <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
//               {product.capacities.map((capacity) => (
//                 <button
//                   key={capacity}
//                   onClick={() => handleCapacitySelect(capacity)}
//                   className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
//                     selectedCapacity === capacity
//                       ? "bg-cyan-500 text-white shadow-lg scale-105"
//                       : "bg-white border border-gray-300 text-gray-700 hover:border-cyan-300 hover:bg-cyan-50"
//                   }}`}
//                 >
//                   {capacity}
//                 </button>
//               ))}
//             </div>
//           </div>
//           {/* Chọn thời gian */}
//           <div className="mb-4">
//             <label className="block text-sm font-semibold text-gray-700 mb-3">
//               {t("customization.durationLabel")}:{" "}
//               {selectedDuration
//                 ? `${selectedDuration} ${t("customization.days")}`
//                 : t("customization.selectDuration")}
//             </label>
//             <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
//               {product.durations.map((duration) => (
//                 <button
//                   key={duration}
//                   onClick={() => handleDurationSelect(duration)}
//                   className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
//                     selectedDuration === duration
//                       ? "bg-orange-500 text-white shadow-lg scale-105"
//                       : "bg-white border border-gray-300 text-gray-700 hover:border-orange-300 hover:bg-orange-50"
//                   }`}
//                 >
//                   {duration} {t("customization.days")}
//                 </button>
//               ))}
//             </div>
//           </div>
//         </div>
//       )}
//       {/* Giá sản phẩm */}
//       <div className="mb-6">
//         <div className="flex items-center space-x-4 mb-2">
//           <span className="text-sm font-bold text-gray-700">
//             {t("prices.retailPrice")}: {/* Giá bán lẻ */}
//           </span>
//           {priceInfo.showContactUs ? (
//             <span className="text-lg font-bold text-red-600">
//               {t("contactInfo.zaloHotline")} {/* Liên hệ Zalo */}
//             </span>
//           ) : (
//             <div className="flex flex-col">
//               <div className="flex items-center space-x-2">
//                 <span className="text-3xl font-bold text-cyan-600">
//                   {locale === "vi"
//                     ? formatPrice(priceInfo.priceVND, "VND")
//                     : formatPrice(priceInfo.priceUSD, "USD")}
//                   {/* {locale === "vi"
//                     ? formatPrice(priceInfo.priceVND, "VND")
//                     : formatPrice(priceInfo.priceVND, "VND")} */}
//                 </span>
//                 {((locale === "vi" &&
//                   priceInfo.originalPriceVND > priceInfo.priceVND) ||
//                   (locale !== "vi" &&
//                     priceInfo.originalPriceUSD > priceInfo.priceUSD)) && (
//                   // (locale !== "vi" &&
//                   //   priceInfo.originalPriceVND > priceInfo.priceVND)) && (
//                   <span className="text-lg text-gray-500 line-through">
//                     {locale === "vi"
//                       ? formatPrice(priceInfo.originalPriceVND, "VND")
//                       : formatPrice(priceInfo.originalPriceUSD, "USD")}
//                     {/* {locale === "vi"
//                       ? formatPrice(priceInfo.originalPriceVND, "VND")
//                       : formatPrice(priceInfo.originalPriceVND, "VND")} */}
//                   </span>
//                 )}
//               </div>
//               {selectedCapacity && selectedDuration && (
//                 <span className="text-xs text-gray-500">
//                   {selectedCapacity} - {selectedDuration}{" "}
//                   {t("customization.days")}
//                 </span>
//               )}
//             </div>
//           )}
//         </div>
//         {!priceInfo.hasValidVariant && selectedCapacity && selectedDuration && (
//           <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-2">
//             <p className="text-sm text-yellow-800">
//               ⚠️ {t("customization.variantNotAvailable")}
//             </p>
//           </div>
//         )}
//       </div>
//       {/* Tóm tắt thông tin */}
//       {/* <div className="bg-white rounded-lg p-4 border-2 border-cyan-200">
//         <h4 className="font-semibold text-gray-800 mb-2">
//           {t("customization.summary")}
//         </h4>
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
//           <div className="flex items-center space-x-2">
//             <span>
//               {selectedDuration || currentVariant?.duration || 0}{" "}
//               {t("customization.days")}
//             </span>
//           </div>
//           <div className="flex items-center space-x-2">
//             <span>
//               {selectedCapacity || currentVariant?.capacity || 0} /{" "}
//               {locale === "vi" ? "ngày" : "days"}
//             </span>
//           </div>
//         </div>
//       </div> */}
//     </div>
//   );
// };

// export default ProductVariantSelector;

// frontend/features/client/product/components/ProductVariantSelector.tsx
"use client";
import { useTranslations } from "next-intl";
import type React from "react";
import type {
  LocalizedString,
  Product,
  Variant,
} from "../../types/product-detail-type";

interface PriceInfo {
  showContactUs: boolean;
  showPrice: boolean;
  priceVND: number;
  priceUSD: number;
  originalPriceVND: number;
  originalPriceUSD: number;
  hasValidVariant: boolean;
}

interface ProductVariantSelectorProps {
  product: Product | undefined;
  selectedCapacity: string | null;
  selectedDuration: number | null;
  currentVariant: Variant | null;
  priceInfo: PriceInfo;
  handleCapacitySelect: (capacity: string) => void;
  handleDurationSelect: (duration: number) => void;
  locale: keyof LocalizedString;
  // Thêm function để kiểm tra giá của variant cụ thể
  getVariantPrice?: (capacity: string, duration: number) => { priceVND: number; priceUSD: number; };
}

// Thành phần chọn variant sản phẩm
const ProductVariantSelector: React.FC<ProductVariantSelectorProps> = ({
  product,
  selectedCapacity,
  selectedDuration,
  currentVariant,
  priceInfo,
  handleCapacitySelect,
  handleDurationSelect,
  locale,
  getVariantPrice,
}) => {
  const t = useTranslations("productDetail");

  // Kiểm tra xem một capacity có giá = 0 hay không
  const isCapacityDisabled = (capacity: string): boolean => {
    if (!getVariantPrice || !selectedDuration) return false;
    const variantPrice = getVariantPrice(capacity, selectedDuration);
    const price = locale === "vi" ? variantPrice.priceVND : variantPrice.priceUSD;
    return price === 0;
  };

  // Kiểm tra xem một duration có giá = 0 hay không
  const isDurationDisabled = (duration: number): boolean => {
    if (!getVariantPrice || !selectedCapacity) return false;
    const variantPrice = getVariantPrice(selectedCapacity, duration);
    const price = locale === "vi" ? variantPrice.priceVND : variantPrice.priceUSD;
    return price === 0;
  };

  // Hàm định dạng giá tiền
  const formatPrice = (price: number, currency: "VND" | "USD"): string => {
    const options: Intl.NumberFormatOptions = { style: "currency", currency };
    if (currency === "VND") {
      options.minimumFractionDigits = 0;
      options.maximumFractionDigits = 0;
    } else {
      options.minimumFractionDigits = 2;
      options.maximumFractionDigits = 2;
    }
    return new Intl.NumberFormat(t("locale"), options).format(price);
  };

  // Hàm xử lý click cho capacity với kiểm tra disable
  const handleCapacityClick = (capacity: string) => {
    if (!isCapacityDisabled(capacity)) {
      handleCapacitySelect(capacity);
    }
  };

  // Hàm xử lý click cho duration với kiểm tra disable
  const handleDurationClick = (duration: number) => {
    if (!isDurationDisabled(duration)) {
      handleDurationSelect(duration);
    }
  };

  return (
    <div className="bg-gray-50 rounded-xl px-6 mb-6">
      <h3 className="text-lg font-semibold mb-4 text-gray-800">
        {t("customization.title")} {/* Tùy chỉnh sản phẩm */}
      </h3>
      {product && product.capacities && product.durations && (
        <div className="mb-6">
          {/* Chọn dung lượng */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              {t("customization.capacityLabel")}:{" "}
              {selectedCapacity
                ? `${selectedCapacity}`
                : t("customization.selectCapacity")}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {product.capacities.map((capacity) => {
                const isDisabled = isCapacityDisabled(capacity);
                return (
                  <button
                    key={capacity}
                    onClick={() => handleCapacityClick(capacity)}
                    disabled={isDisabled}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                      isDisabled
                        ? "bg-gray-200 border border-gray-300 text-gray-400 cursor-not-allowed opacity-50"
                        : selectedCapacity === capacity
                        ? "bg-cyan-500 text-white shadow-lg scale-105"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-cyan-300 hover:bg-cyan-50 cursor-pointer"
                    }`}
                  >
                    {capacity}
                    {isDisabled && (
                      <span className="block text-[10px] text-gray-500 mt-0.5">
                        Liên hệ
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
          {/* Chọn thời gian */}
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              {t("customization.durationLabel")}:{" "}
              {selectedDuration
                ? `${selectedDuration} ${t("customization.days")}`
                : t("customization.selectDuration")}
            </label>
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
              {product.durations.map((duration) => {
                const isDisabled = isDurationDisabled(duration);
                return (
                  <button
                    key={duration}
                    onClick={() => handleDurationClick(duration)}
                    disabled={isDisabled}
                    className={`px-3 py-2 rounded-lg text-xs font-semibold transition-all duration-200 ${
                      isDisabled
                        ? "bg-gray-200 border border-gray-300 text-gray-400 cursor-not-allowed opacity-50"
                        : selectedDuration === duration
                        ? "bg-orange-500 text-white shadow-lg scale-105"
                        : "bg-white border border-gray-300 text-gray-700 hover:border-orange-300 hover:bg-orange-50 cursor-pointer"
                    }`}
                  >
                    {duration} {t("customization.days")}
                    {isDisabled && (
                      <span className="block text-[10px] text-gray-500 mt-0.5">
                        Liên hệ
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
      {/* Giá sản phẩm */}
      <div className="mb-6">
        <div className="flex items-center space-x-4 mb-2">
          <span className="text-sm font-bold text-gray-700">
            {t("prices.retailPrice")}: {/* Giá bán lẻ */}
          </span>
          {priceInfo.showContactUs ? (
            <span className="text-md font-bold text-red-600">
              {locale === "vi"
                ? "Gói không khả dụng"
                : "Package unavailable"}
            </span>
          ) : (
            <div className="flex flex-col">
              <div className="flex items-center space-x-2">
                <span className="text-xl font-bold text-cyan-600">
                  {locale === "vi"
                    ? formatPrice(priceInfo.priceVND, "VND")
                    : formatPrice(priceInfo.priceUSD, "USD")}
                </span>
                {((locale === "vi" &&
                  priceInfo.originalPriceVND > priceInfo.priceVND) ||
                  (locale !== "vi" &&
                    priceInfo.originalPriceUSD > priceInfo.priceUSD)) && (
                  <span className="text-sx text-gray-500 line-through">
                    {locale === "vi"
                      ? formatPrice(priceInfo.originalPriceVND, "VND")
                      : formatPrice(priceInfo.originalPriceUSD, "USD")}
                  </span>
                )}
              </div>
              {selectedCapacity && selectedDuration && (
                <span className="text-xs text-gray-500">
                  {selectedCapacity} - {selectedDuration}{" "}
                  {t("customization.days")}
                </span>
              )}
            </div>
          )}
        </div>

        {!priceInfo.hasValidVariant && selectedCapacity && selectedDuration && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-2">
            <p className="text-sm text-yellow-800">
              ⚠️ {t("customization.variantNotAvailable")}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductVariantSelector;
