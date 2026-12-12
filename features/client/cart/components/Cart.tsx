"use client";

import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import type React from "react";
import { useEffect, useState } from "react";
import { FaMinus, FaPlus, FaShoppingCart, FaTrash } from "react-icons/fa";

interface CartItem {
  id: string;
  productCode: string;
  variantCode: string;
  name: string;
  cover: string;
  price: number;
  originalPrice: number;
  quantity: number;
  duration: number;
  capacity: string;
}

const formatPrice = (
  price: number,
  currency: "VND" | "USD" = "VND",
  locale: "vi" | "en" = "vi"
) => {
  if (currency === "VND") {
    if (locale === "vi") {
      return `${price.toLocaleString("vi-VN")} VND`;
    }
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "VND",
      minimumFractionDigits: 0,
    }).format(price);
  }

  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
  }).format(price);
};

const Cart: React.FC = () => {
  const t = useTranslations("cart");
  const locale = useLocale() as "vi" | "en";

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [orderNote, setOrderNote] = useState("");
  const [isCartLoaded, setIsCartLoaded] = useState(false); // Thêm trạng thái theo dõi

  // Load cart from localStorage on component mount
  useEffect(() => {
    const fetchCartItems = async () => {
      const storedCart = localStorage.getItem("cart");
      if (storedCart) {
        try {
          const parsedCart = JSON.parse(storedCart);

          const productDetails = parsedCart.map((item: any) => ({
            id: `${item.productCode}-${item.variantCode}`,
            productCode: item.productCode,
            variantCode: item.variantCode,
            name: item.productName || "Sản phẩm không tên",
            cover: item.image || "/placeholder.svg",
            price: item.price,
            originalPrice: item.originalPrice || item.price,
            quantity: item.quantity,
            duration: item.variantInfo?.duration || 0,
            capacity: item.variantInfo?.capacity,
          }));

          setCartItems(productDetails);
        } catch (error) {}
      }
      setIsCartLoaded(true);
    };

    fetchCartItems();
  }, []);

  // Update localStorage when cartItems change, but only after cart is loaded
  useEffect(() => {
    if (isCartLoaded) {
      const fullCart = cartItems.map((item) => ({
        productCode: item.productCode,
        variantCode: item.variantCode,
        quantity: item.quantity,
        price: item.price,
        originalPrice: item.originalPrice,
        productName: item.name,
        image: item.cover,
        variantInfo: {
          capacity: item.capacity,
          duration: item.duration,
        },
      }));
      localStorage.setItem("cart", JSON.stringify(fullCart));
    }
  }, [cartItems, isCartLoaded]);

  const updateQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCartItems((items) =>
      items.map((item) =>
        item.id === id ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeItem = (id: string) => {
    setCartItems((items) => {
      const newItems = items.filter((item) => item.id !== id);
      if (newItems.length === 0) {
        localStorage.removeItem("cart");
      } else {
        const simplifiedCart = newItems.map((item) => ({
          productCode: item.productCode,
          variantCode: item.variantCode,
          quantity: item.quantity,
          price: item.price,
          originalPrice: item.originalPrice,
          productName: item.name,
          image: item.cover,
          variantInfo: {
            capacity: item.capacity,
            duration: item.duration,
          },
        }));
        localStorage.setItem("cart", JSON.stringify(simplifiedCart));
      }
      return newItems;
    });
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Breadcrumb */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white px-6 py-3">
        <nav className="container mx-auto flex items-center gap-2 text-sm">
          <a className="hover:underline font-medium" href="/">
            {t("breadcrumb.home")}
          </a>
          <span>/</span>
          <span>{t("breadcrumb.cart", { count: cartItems.length })}</span>
        </nav>
      </div>

      {/* Main content */}
      <main className="container mx-auto mt-8 mb-12 px-4">
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col lg:flex-row lg:space-x-8">
          {/* Cart Items */}
          <section className="flex-1">
            <div className="flex items-center space-x-3 mb-6">
              <FaShoppingCart className="text-cyan-500 text-2xl" />
              <h1 className="text-cyan-600 text-2xl font-bold">{t("title")}</h1>
            </div>

            {cartItems.length === 0 ? (
              <div className="text-center py-12">
                <FaShoppingCart className="text-gray-300 text-6xl mx-auto mb-4" />
                <p className="text-gray-500 text-lg mb-4">{t("empty.title")}</p>
                <a
                  href="/"
                  className="bg-cyan-500 text-white px-6 py-3 rounded-lg font-semibold hover:bg-cyan-600 transition-colors"
                >
                  {t("empty.description")}
                </a>
              </div>
            ) : (
              <>
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="border-b border-gray-200 pb-6 mb-6 last:border-b-0"
                  >
                    <div className="flex flex-col sm:flex-row items-start sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
                      {/* Product Image */}
                      <div className="relative">
                        <Image
                          src={
                            item.cover.startsWith("http")
                              ? item.cover
                              : `${
                                  process.env.NEXT_PUBLIC_IMAGE_URL ||
                                  "https://api.simhubglobal.com"
                                }${item.cover}`
                          }
                          alt={item.name || "Sản phẩm trong giỏ hàng"}
                          className="w-20 h-20 object-cover rounded-lg"
                          width={80}
                          height={80}
                          unoptimized
                        />
                        {item.originalPrice > 0 &&
                          item.originalPrice > item.price && (
                            <div className="absolute -top-2 -right-2 bg-cyan-500 text-white text-xs px-2 py-1 rounded-full">
                              {t("product.discount", {
                                percent: Math.round(
                                  ((item.originalPrice - item.price) /
                                    item.originalPrice) *
                                    100
                                ),
                              })}
                            </div>
                          )}
                      </div>

                      {/* Product Info */}
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-800 mb-2">
                          {item.name}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-2">
                          <span>
                            🗓️ {t("product.days", { days: item.duration })}
                          </span>
                          <span>
                            📊 {t("product.data", { data: `${item.capacity}` })}
                          </span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-cyan-600 font-bold text-lg">
                            {formatPrice(
                              item.price,
                              // locale === "vi" ? "VND" : "USD",
                              locale === "vi" ? "VND" : "VND",
                              locale
                            )}
                          </span>
                          <span className="text-gray-400 line-through text-sm">
                            {formatPrice(
                              item.originalPrice,
                              // locale === "vi" ? "VND" : "USD",
                              locale === "vi" ? "VND" : "VND",
                              locale
                            )}
                          </span>
                        </div>
                      </div>

                      {/* Quantity Control */}
                      <div className="flex items-center space-x-3">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity - 1)
                            }
                            className="p-2 hover:bg-gray-100 transition-colors"
                            disabled={item.quantity <= 1}
                          >
                            <FaMinus className="text-xs" />
                          </button>
                          <span className="px-4 py-2 font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.id, item.quantity + 1)
                            }
                            className="p-2 hover:bg-gray-100 transition-colors"
                          >
                            <FaPlus className="text-xs" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeItem(item.id)}
                          className="text-red-500 hover:text-red-700 p-2 transition-colors"
                          title={t("actions.remove")}
                        >
                          <FaTrash />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </>
            )}
          </section>

          {/* Order Summary Sidebar */}
          {cartItems.length > 0 && (
            <aside className="w-full lg:w-80 bg-gray-50 rounded-xl p-6 mt-8 lg:mt-0 h-fit">
              <h2 className="text-lg font-bold text-gray-800 mb-6 border-b border-gray-200 pb-3">
                {t("summary.title")}
              </h2>

              {/* Order Items Summary */}
              <div className="space-y-4 mb-6">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col text-sm text-gray-700"
                  >
                    <div className="font-medium text-gray-800">{item.name}</div>
                    <div className="flex justify-between text-gray-600">
                      <span>
                        {item.capacity} / {item.duration}{" "}
                        {locale === "vi" ? "ngày" : "days"}
                      </span>
                      <span className="font-semibold text-gray-800">
                        {formatPrice(
                          item.price * item.quantity,
                          // locale === "vi" ? "VND" : "USD",
                          locale === "vi" ? "VND" : "VND",
                          locale
                        )}
                      </span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">{t("summary.subtotal")}</span>
                  <span className="font-semibold">
                    {formatPrice(
                      subtotal,
                      // locale === "vi" ? "VND" : "USD",
                      locale === "vi" ? "VND" : "VND",
                      locale
                    )}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t("summary.shipping")}</span>
                  <span className="text-green-600 font-semibold">
                    {t("summary.shippingFree")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">{t("summary.discount")}</span>
                  <span className="text-green-600 font-semibold">
                    -
                    {formatPrice(
                      cartItems.reduce(
                        (sum, item) =>
                          sum +
                          (item.originalPrice - item.price) * item.quantity,
                        0
                      ),
                      // locale === "vi" ? "VND" : "USD",
                      locale === "vi" ? "VND" : "VND",
                      locale
                    )}
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="border-t border-gray-200 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-800">
                    {t("summary.total")}
                  </span>
                  <span className="text-2xl font-bold text-cyan-600">
                    {formatPrice(
                      subtotal,
                      // locale === "vi" ? "VND" : "USD",
                      locale === "vi" ? "VND" : "VND",
                      locale
                    )}
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <button
                onClick={() => {
                  window.location.href = "/thanh-toan";
                }}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 mb-4"
              >
                {t("actions.checkout")}
              </button>

              {/* Continue Shopping */}
              <div className="text-center">
                <a
                  href="/"
                  className="text-cyan-600 hover:text-cyan-800 text-sm font-medium transition-colors"
                >
                  {t("actions.continueShopping")}
                </a>
              </div>

              {/* Security Badge */}
              <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-200">
                <div className="flex items-center space-x-2 text-green-700 text-sm">
                  <span>🔒</span>
                  <span className="font-semibold">{t("security.title")}</span>
                </div>
                <p className="text-green-600 text-xs mt-1">
                  {t("security.description")}
                </p>
              </div>
            </aside>
          )}
        </div>
      </main>
    </div>
  );
};

export default Cart;
