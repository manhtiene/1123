// frontend/features/client/product/components/ProductCartActions.tsx
"use client";

import { Minus, Plus, ShoppingCart } from "lucide-react";
import { useTranslations } from "next-intl";
import type React from "react";
import type { Variant } from "../../types/product-detail-type";

interface PriceInfo {
  showContactUs: boolean;
  showAddToCart: boolean;
  priceVND: number;
  priceUSD: number;
}

interface ProductCartActionsProps {
  quantity: number;
  priceInfo: PriceInfo;
  currentVariant: Variant | null;
  increaseQuantity: () => void;
  decreaseQuantity: () => void;
  handleAddToCart: () => void;
  locale?: string;
}

const ProductCartActions: React.FC<ProductCartActionsProps> = ({
  quantity,
  priceInfo,
  currentVariant,
  increaseQuantity,
  decreaseQuantity,
  handleAddToCart,
  locale = "vi",
}) => {
  const t = useTranslations("productDetail");

  // Kiểm tra có thể thêm vào giỏ hàng không
  const canAddToCart = () => {
    if (!currentVariant) return false;
    if (priceInfo.priceVND === 0 && priceInfo.priceUSD === 0) return false;
    if (!priceInfo.showAddToCart) return false;
    return true;
  };

  const isAddToCartDisabled = !canAddToCart();

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-6">
      <div className="flex flex-col sm:flex-row gap-3 flex-1">
        {/* Điều chỉnh số lượng */}
        <div className="flex items-center space-x-3">
          <span className="text-sm font-semibold">{t("actions.quantity")}</span>
          <div className="flex items-center border border-gray-300 rounded-lg">
            <button
              onClick={decreaseQuantity}
              className="p-2 hover:bg-gray-100 transition-colors"
              disabled={isAddToCartDisabled}
            >
              <Minus className="text-xs" />
            </button>
            <span className="px-4 py-2 font-semibold">{quantity}</span>
            <button
              onClick={increaseQuantity}
              className="p-2 hover:bg-gray-100 transition-colors"
              disabled={isAddToCartDisabled}
            >
              <Plus className="text-xs" />
            </button>
          </div>
        </div>

        {/* Nút thêm vào giỏ hàng */}
        <button
          onClick={handleAddToCart}
          disabled={isAddToCartDisabled}
          className={`flex items-center justify-center space-x-2 px-6 py-3 rounded-lg font-semibold transition-all duration-200 flex-1 ${
            !isAddToCartDisabled
              ? "border-2 border-cyan-500 text-cyan-500 hover:bg-cyan-500 hover:text-white"
              : "border-2 border-gray-300 text-gray-400 cursor-not-allowed bg-gray-50"
          }`}
        >
          <ShoppingCart />
          <span>
            {isAddToCartDisabled &&
            currentVariant &&
            (locale === "vi" ? priceInfo.priceVND : priceInfo.priceUSD) === 0
              ? t("actions.contactToOrder")
              : t("actions.addToCart")}
          </span>
        </button>
      </div>
    </div>
  );
};

export default ProductCartActions;
