// frontend/features/client/product/components/ProductInfo.tsx
"use client";
import { Globe, Wifi } from "lucide-react";
import { useTranslations } from "next-intl";
import React from "react";
import type {
  Category,
  LocalizedString,
} from "../../types/product-detail-type";
import { getLocalizedCountries } from "../../utils/localization";

interface ProductInfoProps {
  productName: LocalizedString;
  category: Category | undefined;
  locale: keyof LocalizedString;
}

// Thành phần hiển thị thông tin sản phẩm
const ProductInfo: React.FC<ProductInfoProps> = React.memo(
  ({ productName, category, locale }) => {
    const t = useTranslations("productDetail");

    return (
      <div className="w-full">
        {/* Tên sản phẩm */}
        <h2 className="text-2xl lg:text-3xl font-bold mb-4 text-gray-800">
          {productName[locale]}
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-6">
          {/* Quốc gia */}
          <div className="flex items-center space-x-2 bg-blue-50 p-3 rounded-lg">
            <Globe className="text-blue-500" />
            <div>
              <p className="text-sm font-semibold">{t("specs.country")}</p>
              <p className="text-xs text-gray-600">
                {getLocalizedCountries(category?.country, locale)}
              </p>
            </div>
          </div>
          {/* Mạng */}
          <div className="flex items-center space-x-2 bg-orange-50 p-3 rounded-lg">
            <Wifi className="text-orange-500" />
            <div>
              <p className="text-sm font-semibold">{t("specs.network")}</p>
              <p className="text-xs text-gray-600">
                {/* {category?.networkName?.[0]?.[locale] || "Mạng"} */}
                {category?.networkName
                  ?.map((n) => n?.[locale])
                  .filter(Boolean)
                  .join(", ") || "Mạng"}
              </p>
            </div>
          </div>
        </div>
        <hr className="border-gray-300 mb-6" />
      </div>
    );
  }
);

ProductInfo.displayName = "ProductInfo";
export default ProductInfo;
