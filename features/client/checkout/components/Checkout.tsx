"use client";
import { Lock, MapPin, QrCode, Tag, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type React from "react";
import type { ReactElement } from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useDiscountPercent } from "../hooks/useDiscountPercent";

const formatPrice = (price: number) => {
  return new Intl.NumberFormat("vi-VN", {
    style: "currency",
    currency: "VND",
    minimumFractionDigits: 0,
  }).format(price);
};

// Updated cart item interface to match the new localStorage structure
interface CartItemFromStorage {
  productCode: string;
  variantCode: string;
  quantity: number;
  price: number;
  originalPrice: number;
  productName: string;
  image: string;
  variantInfo: {
    capacity: string;
    duration: number;
  };
}

// Define the enhanced cart item with additional computed properties
interface CartItem extends CartItemFromStorage {
  id: string;
  name: string;
  type: "esim" | "physical";
  days: number;
  data: string;
}

// Define the order response interface
interface OrderResponse {
  message: string;
  data: {
    code: string;
    email: string;
    phone: string;
    shippingAddress: string;
    note: string;
    products: Array<{
      productCode: string;
      variantCode: string;
      quantity: number;
      finalPrice: number;
    }>;
    totalPrice: number;
    orderStatus: string;
    paymentStatus: string;
    qrImageUrl: string;
    _id: string;
    createdAt: string;
    updatedAt: string;
    __v: number;
  };
  errorCode: null | string;
}

// Define the create order DTO
interface CreateOrderDto {
  email: string;
  phone: string;
  shippingAddress: string;
  note: string;
  paymentMethod: string;
  discountCode?: string;
  products: Array<{
    productCode: string;
    variantCode: string;
    quantity: number;
    finalPrice: number;
  }>;
}

// OrderService
const OrderService = {
  createOrder: async (data: CreateOrderDto): Promise<OrderResponse> => {
    const apiUrl = process.env.NEXT_PUBLIC_API_URL || "";
    const response = await fetch(`${apiUrl}/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Không thể tạo đơn hàng: ${errorText}`);
    }
    return response.json();
  },
};

// Order Summary Component - Moved outside Checkout and memoized
const OrderSummaryContent = ({
  orderItems,
  subtotal,
  discountAmount,
  discountCode,
  appliedDiscountCode,
  discountPercent,
  isLoadingDiscount,
  discountError,
  handleDiscountCodeChange,
  handleApplyDiscount,
  handleRemoveDiscount,
  formatPrice,
  locale,
  t,
}: {
  orderItems: CartItem[];
  subtotal: number;
  discountAmount: number;
  discountCode: string;
  appliedDiscountCode: string;
  discountPercent: number;
  isLoadingDiscount: boolean;
  discountError: string;
  handleDiscountCodeChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  handleApplyDiscount: () => Promise<void>;
  handleRemoveDiscount: () => void;
  formatPrice: (price: number) => string;
  locale: string;
  t: ReturnType<typeof useTranslations>;
}): ReactElement => (
  <>
    <h3 className="text-xl font-bold text-gray-800 mb-6">
      {t("orderSummary.title")}
    </h3>
    <div className="space-y-4 mb-6">
      {orderItems.map((item) => (
        <div
          key={item.id}
          className="flex items-center space-x-4 pb-4 border-b border-gray-200"
        >
          <div className="relative">
            <Image
              src={item.image || "/placeholder.svg"}
              alt={item.name || "Sản phẩm"}
              className="w-16 h-16 object-cover rounded-lg"
              width={64}
              height={64}
              unoptimized
            />
            <span className="absolute -top-2 -right-2 bg-cyan-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
              {item.quantity}
            </span>
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-800 text-sm mb-1">
              {item.name}
            </h4>
            <p className="text-xs text-gray-600">
              {t("orderSummary.quantity", {
                quantity: item.quantity ?? 1,
              })}
            </p>
            <div className="flex items-center space-x-2 text-xs text-gray-600 mt-1">
              <span>
                🗓️ {item.days} {locale === "vi" ? "ngày" : "days"}
              </span>
              <span>📊 {item.data}</span>
            </div>
          </div>
          <div className="text-right">
            <span className="font-bold text-cyan-600">
              {formatPrice(item.price)}
            </span>
            {item.originalPrice > item.price && (
              <div className="text-xs text-gray-500 line-through">
                {formatPrice(item.originalPrice)}
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
    {/* Discount Code Section */}
    <div className="mb-6">
      <div className="flex space-x-2 mb-3">
        <div className="flex-1 relative">
          <Tag className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={discountCode}
            onChange={handleDiscountCodeChange}
            placeholder={
              locale === "vi"
                ? "Nhập mã giảm giá (SHGB123456)"
                : "Enter discount code (SHGB123456)"
            }
            disabled={!!appliedDiscountCode}
            maxLength={10} // SHGB + 6 digits
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:bg-gray-100"
          />
        </div>
        {!appliedDiscountCode ? (
          <button
            onClick={handleApplyDiscount}
            disabled={isLoadingDiscount || !discountCode.trim()}
            className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoadingDiscount ? (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
            ) : locale === "vi" ? (
              "Áp dụng"
            ) : (
              "Apply"
            )}
          </button>
        ) : (
          <button
            onClick={handleRemoveDiscount}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
          >
            {locale === "vi" ? "Xóa" : "Remove"}
          </button>
        )}
      </div>
      {/* Error Message */}
      {discountError && (
        <p className="text-red-500 text-sm mb-2">{discountError}</p>
      )}
      {/* Loading State */}
      {isLoadingDiscount && appliedDiscountCode && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-2">
          <div className="flex items-center space-x-2">
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
            <p className="text-blue-800 text-sm">
              {locale === "vi"
                ? "Đang kiểm tra mã giảm giá..."
                : "Checking discount code..."}
            </p>
          </div>
        </div>
      )}
      {/* Success Message */}
      {appliedDiscountCode && !isLoadingDiscount && discountPercent > 0 && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-3">
          <p className="text-green-800 text-sm font-semibold">
            ✅{" "}
            {locale === "vi"
              ? `Mã "${appliedDiscountCode}" đã được áp dụng`
              : `Code "${appliedDiscountCode}" has been applied`}
          </p>
          <p className="text-green-700 text-xs">
            {locale === "vi"
              ? `Giảm ${discountPercent}% cho đơn hàng`
              : `Discount ${discountPercent}% on your order`}
          </p>
        </div>
      )}
    </div>
    <div className="space-y-3 mb-6">
      <div className="flex justify-between text-sm">
        <span className="text-gray-600">{t("orderSummary.subtotal")}</span>
        <span className="font-semibold">{formatPrice(subtotal)}</span>
      </div>
      {discountAmount > 0 && (
        <div className="flex justify-between text-sm">
          <span className="text-green-600">
            Giảm giá ({appliedDiscountCode}) - {discountPercent}%
          </span>
          <span className="font-semibold text-green-600">
            -{formatPrice(discountAmount)}
          </span>
        </div>
      )}
    </div>
    <div className="border-t border-gray-200 pt-4 mb-6">
      <div className="flex justify-between items-center">
        <span className="text-lg font-bold text-gray-800">
          {t("orderSummary.total")}
        </span>
        <span className="text-2xl font-bold text-cyan-600">
          {formatPrice(subtotal - discountAmount)}
        </span>
      </div>
    </div>
    {/* <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
      <h4 className="font-semibold text-blue-800 mb-2">{t("vat.title")}</h4>
      <p className="text-xs text-blue-700 leading-relaxed">
        {t("vat.description")}{" "}
        <a href="#" className="underline">
          {t("vat.link")}
        </a>{" "}
        {t("vat.note")}
      </p>
    </div> */}
    <div className="bg-gray-50 rounded-lg p-4">
      <h4 className="font-semibold text-gray-800 mb-2">{t("support.title")}</h4>
      <div className="text-sm text-gray-600 space-y-1">
        <p>{t("support.email")}</p>
        <p>{t("support.phone")} - 0981633016</p>
      </div>
    </div>
  </>
);

const Checkout = () => {
  const t = useTranslations("checkout");
  const router = useRouter();
  const locale = useLocale();

  // All useState hooks first - maintain consistent order
  const [orderItems, setOrderItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [orderResponse, setOrderResponse] = useState<OrderResponse | null>(
    null
  );

  // Discount code states
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscountCode, setAppliedDiscountCode] = useState("");
  const [discountError, setDiscountError] = useState("");

  // Form data state
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    orderNotes: "",
    paymentMethod: "digital_payment", // Default payment method
    deliveryMethod: "",
  });

  // Always call the hook - it handles the conditional logic internally
  const {
    discountPercent,
    isValid: isDiscountCodeValid,
    loading: isLoadingDiscount,
    error: discountFetchError,
  } = useDiscountPercent(appliedDiscountCode);

  // Load cart data from localStorage with the new structure
  useEffect(() => {
    const loadCartFromLocalStorage = async () => {
      try {
        setIsLoading(true);
        setError(null);
        const cartData = localStorage.getItem("cart");
        if (!cartData) {
          setOrderItems([]);
          return;
        }
        const parsedCart: CartItemFromStorage[] = JSON.parse(cartData);
        // Validate and enhance cart data
        const enhancedItems: CartItem[] = parsedCart.map((item) => {
          // Calculate data display
          const dataAmountGB = item.variantInfo?.capacity;
          const dataDisplay = `${dataAmountGB}`;
          return {
            ...item,
            id: `${item.productCode}-${item.variantCode}`,
            name: item.productName || `Sản phẩm ${item.productCode}`,
            type: item.productCode.includes("esim")
              ? ("esim" as const)
              : ("physical" as const),
            days: item.variantInfo?.duration || 30,
            data: dataDisplay,
            quantity: Number(item.quantity) || 1,
            price: Number(item.price) || 0,
            originalPrice:
              Number(item.originalPrice) || Number(item.price) || 0,
          };
        });
        setOrderItems(enhancedItems);
      } catch (error) {
        setError(
          locale === "vi"
            ? "Không thể tải dữ liệu giỏ hàng"
            : "Unable to load cart data"
        );
        setOrderItems([]);
      } finally {
        setIsLoading(false);
      }
    };

    loadCartFromLocalStorage();
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "cart") {
        loadCartFromLocalStorage();
      }
    };
    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, [locale]); // Added locale to dependency array

  useEffect(() => {
    if (appliedDiscountCode && !isLoadingDiscount) {
      if (discountFetchError) {
        setDiscountError(
          locale === "vi"
            ? "Mã giảm giá không hợp lệ hoặc đã hết hạn"
            : "Invalid or expired discount code"
        );
        setAppliedDiscountCode("");
      } else if (isDiscountCodeValid && discountPercent > 0) {
        setDiscountError("");
      } else if (isDiscountCodeValid && discountPercent === 0) {
        setDiscountError(
          locale === "vi"
            ? "Mã giảm giá không có giá trị"
            : "Discount code has no value"
        );
        setAppliedDiscountCode("");
      } else if (!isDiscountCodeValid) {
        setDiscountError(
          locale === "vi"
            ? "Mã giảm giá không đúng định dạng"
            : "Invalid discount code format"
        );
        setAppliedDiscountCode("");
      }
    }
  }, [
    appliedDiscountCode,
    isLoadingDiscount,
    discountFetchError,
    isDiscountCodeValid,
    discountPercent,
    locale,
  ]);

  // Memoized calculations
  const hasEsim = useMemo(
    () => orderItems.some((item) => item.type === "esim"),
    [orderItems]
  );
  const hasPhysical = useMemo(
    () => orderItems.some((item) => item.type === "physical"),
    [orderItems]
  );

  // Calculate pricing with discount
  const subtotal = useMemo(() => {
    return orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [orderItems]);

  // Calculate discount amount using the hook data
  const discountAmount = useMemo(() => {
    if (!appliedDiscountCode || !isDiscountCodeValid || discountPercent <= 0) {
      return 0;
    }
    return (subtotal * discountPercent) / 100;
  }, [appliedDiscountCode, isDiscountCodeValid, discountPercent, subtotal]);

  // Validate email and phone
  const isEmailValid = useCallback(
    (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    []
  );
  const isPhoneValid = useCallback(
    (phone: string) => /^\d{9,10}$/.test(phone),
    []
  );

  // Check if all required fields are filled and valid
  const isFormValid = useMemo(() => {
    return (
      formData.firstName.trim() !== "" &&
      formData.lastName.trim() !== "" &&
      formData.email.trim() !== "" &&
      isEmailValid(formData.email) &&
      formData.phone.trim() !== "" &&
      isPhoneValid(formData.phone) &&
      formData.paymentMethod !== ""
    );
  }, [formData, isEmailValid, isPhoneValid]);

  // Handlers
  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { name, value } = e.target;
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    },
    []
  );

  // Handle discount code input change
  const handleDiscountCodeChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const value = e.target.value.toUpperCase();
      setDiscountCode(value);
      // Clear error when user starts typing
      if (discountError) {
        setDiscountError("");
      }
    },
    [discountError]
  );

  // Handle discount code application
  const handleApplyDiscount = useCallback(async () => {
    if (!discountCode.trim()) {
      setDiscountError(
        locale === "vi"
          ? "Vui lòng nhập mã giảm giá"
          : "Please enter a discount code"
      );
      return;
    }
    // Clear previous errors
    setDiscountError("");
    // Validate format first (SHGB + 6 digits)
    if (!/^SHGB\d{6}$/.test(discountCode)) {
      setDiscountError(
        locale === "vi"
          ? "Mã giảm giá phải có định dạng SHGB + 6 chữ số (ví dụ: SHGB123456)"
          : "Discount code must follow the format SHGB + 6 digits (e.g., SHGB123456)"
      );
      return;
    }
    setAppliedDiscountCode(discountCode);
  }, [discountCode, locale]); // Added locale to dependency array

  // Remove applied discount
  const handleRemoveDiscount = useCallback(() => {
    setAppliedDiscountCode("");
    setDiscountCode("");
    setDiscountError("");
  }, []);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (!isFormValid) {
        alert(t("alerts.fillAllRequiredFields"));
        return;
      }
      setIsSubmitting(true);
      try {
        const orderData: CreateOrderDto = {
          email: formData.email,
          phone: formData.phone,
          shippingAddress: formData.address,
          note: formData.orderNotes || "Không có ghi chú",
          paymentMethod: formData.paymentMethod,
          discountCode: appliedDiscountCode || undefined, // Only send if applied
          products: orderItems.map((item) => ({
            productCode: item.productCode,
            variantCode: item.variantCode,
            quantity: item.quantity,
            finalPrice: item.price,
          })),
        };
        const response = await OrderService.createOrder(orderData);
        localStorage.removeItem("cart");
        // Dispatch custom event to notify other components in the same window
        window.dispatchEvent(new Event("cartUpdated")); // Thêm dòng này
        setOrderResponse(response);
        setShowPaymentModal(true);
      } catch (error) {
        const errorMessage =
          error instanceof Error
            ? error.message
            : locale === "vi"
            ? "Lỗi không xác định"
            : "Unknown error";
        alert(
          locale === "vi"
            ? `Có lỗi xảy ra khi tạo đơn hàng: ${errorMessage}`
            : `An error occurred while creating the order: ${errorMessage}`
        );
      } finally {
        setIsSubmitting(false);
      }
    },
    [isFormValid, formData, appliedDiscountCode, orderItems, t, locale] // Added locale to dependency array
  );

  const handlePaymentConfirmed = useCallback(() => {
    setShowPaymentModal(false);
    alert(
      locale === "vi"
        ? "Cảm ơn bạn đã xác nhận thanh toán! Chúng tôi sẽ xử lý đơn hàng của bạn."
        : "Thank you for confirming the payment! We will process your order shortly."
    );
    router.push("/");
  }, [router, locale]); // Added locale to dependency array

  if (isLoading) {
    return (
      <div className="bg-gray-50 min-h-screen font-sans flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-500 mx-auto mb-4"></div>
          <p className="text-gray-600">
            {locale === "vi" ? "Đang tải giỏ hàng..." : "Loading cart..."}
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-gray-50 min-h-screen font-sans">
        <header className="bg-gradient-to-r from-cyan-500 to-blue-500 py-4 px-4 shadow-lg">
          <div className="container mx-auto">
            <h1 className="text-white font-bold text-xl">{t("title")}</h1>
          </div>
        </header>
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-red-600 mb-4">Lỗi</h2>
            <p className="text-gray-600 mb-6">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200"
            >
              {locale === "vi" ? "Thử lại" : "Retry"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (orderItems.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen font-sans">
        <header className="bg-gradient-to-r from-cyan-500 to-blue-500 py-4 px-4 shadow-lg">
          <div className="container mx-auto">
            <h1 className="text-white font-bold text-xl">{t("title")}</h1>
          </div>
        </header>
        <div className="container mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Giỏ hàng trống
            </h2>
            <p className="text-gray-600 mb-6">
              Giỏ hàng của bạn đang trống. Vui lòng thêm sản phẩm trước khi
              thanh toán.
            </p>
            <button
              onClick={() => window.history.back()}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-6 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200"
            >
              Tiếp tục mua sắm
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen font-sans">
      {/* Payment Modal */}
      {showPaymentModal && orderResponse && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-gray-800">
                  {locale === "vi" ? "Thanh toán đơn hàng" : "Order Payment"}
                </h3>
                <button
                  onClick={() => {
                    setShowPaymentModal(false);
                    router.push("/");
                  }}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              <div className="text-center mb-6">
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-4">
                  <p className="text-green-800 font-semibold">
                    {locale === "vi"
                      ? orderResponse.message
                      : "Order created successfully!"}
                  </p>
                  <p className="text-green-700 text-sm mt-1">
                    {locale === "vi" ? "Mã đơn hàng:" : "Order code:"}{" "}
                    <span className="font-mono">{orderResponse.data.code}</span>
                  </p>
                </div>
                <p className="text-gray-700 mb-4">
                  {locale === "vi"
                    ? "Vui lòng quét mã QR bên dưới để thanh toán"
                    : "Please scan the QR code below to make a payment"}
                </p>
                <div className="bg-white border-2 border-gray-200 rounded-lg p-4 mb-4">
                  <Image
                    src={
                      orderResponse.data.qrImageUrl?.startsWith("http")
                        ? orderResponse.data.qrImageUrl
                        : `${
                            process.env.NEXT_PUBLIC_IMAGE_URL ||
                            "https://api.simhubglobal.com"
                          }${
                            orderResponse.data.qrImageUrl || "/placeholder.svg"
                          }`
                    }
                    alt="QR Code"
                    width={250}
                    height={250}
                    className="mx-auto"
                    unoptimized
                  />
                </div>
                <div className="text-left bg-gray-50 rounded-lg p-4 mb-6">
                  <h4 className="font-semibold text-gray-800 mb-2">
                    {locale === "vi"
                      ? "Thông tin đơn hàng:"
                      : "Order information:"}
                  </h4>
                  <div className="text-sm text-gray-600 space-y-1">
                    <p>
                      <span className="font-medium">
                        {locale === "vi" ? "Tổng tiền:" : "Total:"}
                      </span>{" "}
                      {formatPrice(orderResponse.data.totalPrice)}
                    </p>
                    <p>
                      <span className="font-medium">
                        {locale === "vi" ? "Trạng thái:" : "Status:"}
                      </span>{" "}
                      {orderResponse.data.orderStatus}
                    </p>
                    <p>
                      <span className="font-medium">
                        {locale === "vi" ? "Thanh toán:" : "Payment:"}
                      </span>{" "}
                      {orderResponse.data.paymentStatus}
                    </p>
                  </div>
                </div>
              </div>
              <button
                onClick={handlePaymentConfirmed}
                className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-bold py-3 px-6 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-200"
              >
                {locale === "vi" ? "Tôi đã chuyển khoản" : "I have transferred"}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Header */}
      <header className="bg-gradient-to-r from-cyan-500 to-blue-500 py-4 px-4 shadow-lg">
        <div className="container mx-auto">
          <h1 className="text-white font-bold text-xl">{t("title")}</h1>
        </div>
      </header>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Order Summary (mobile) */}
          <aside className="lg:hidden w-full bg-white rounded-xl shadow-lg p-6 h-fit">
            <OrderSummaryContent
              orderItems={orderItems}
              subtotal={subtotal}
              discountAmount={discountAmount}
              discountCode={discountCode}
              appliedDiscountCode={appliedDiscountCode}
              discountPercent={discountPercent}
              isLoadingDiscount={isLoadingDiscount}
              discountError={discountError}
              handleDiscountCodeChange={handleDiscountCodeChange}
              handleApplyDiscount={handleApplyDiscount}
              handleRemoveDiscount={handleRemoveDiscount}
              formatPrice={formatPrice}
              locale={locale}
              t={t}
            />
          </aside>
          <section className="flex-1 bg-white rounded-xl shadow-lg p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">
              {t("paymentInfo")}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t("personalInfo.firstName")}{" "}
                    <span className="text-red-500">
                      {t("personalInfo.required")}
                    </span>
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    placeholder={t("personalInfo.firstName")}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    {t("personalInfo.lastName")}{" "}
                    <span className="text-red-500">
                      {t("personalInfo.required")}
                    </span>
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    placeholder={t("personalInfo.lastName")}
                    required
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t("personalInfo.email")}{" "}
                  <span className="text-red-500">
                    {t("personalInfo.required")}
                  </span>
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder={t("personalInfo.emailPlaceholder")}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t("personalInfo.phone")}{" "}
                  <span className="text-red-500">
                    {t("personalInfo.required")}
                  </span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder={t("personalInfo.phonePlaceholder")}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t("personalInfo.address")}{" "}
                </label>
                <div className="flex">
                  <span className="bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg px-3 py-3 text-gray-600 flex items-center">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder={t("personalInfo.addressPlaceholder")}
                    className="flex-1 border border-gray-300 rounded-r-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t("orderNotes.title")} ({t("orderNotes.optional")})
                </label>
                <textarea
                  name="orderNotes"
                  value={formData.orderNotes}
                  onChange={handleInputChange}
                  placeholder={t("orderNotes.placeholder")}
                  rows={3}
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-cyan-500"
                ></textarea>
              </div>
              <div>
                <h3 className="font-semibold text-gray-800 mb-4">
                  {t("payment.title")}
                </h3>
                <div className="space-y-3">
                  {(hasEsim || hasPhysical) && (
                    <label className="flex items-start space-x-3 p-4 border-2 border-cyan-300 bg-cyan-50 rounded-lg cursor-pointer">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="digital_payment"
                        checked={formData.paymentMethod === "digital_payment"}
                        onChange={handleInputChange}
                        className="mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <QrCode className="text-cyan-500" />
                          <span className="font-semibold">
                            {t("payment.digitalPayment.title")}
                          </span>
                          <span className="bg-cyan-500 text-white text-xs px-2 py-1 rounded-full">
                            {locale === "vi" ? "Khuyến nghị" : "Recommended"}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">
                          {t("payment.digitalPayment.description")}
                        </p>
                      </div>
                    </label>
                  )}
                </div>
              </div>
              <button
                type="submit"
                disabled={isSubmitting || !isFormValid}
                className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-4 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>
                      {locale === "vi" ? "Đang xử lý..." : "Processing..."}
                    </span>
                  </>
                ) : (
                  <>
                    <Lock />
                    <span>{t("submitOrder")}</span>
                  </>
                )}
              </button>
            </form>
          </section>
          {/* Order Summary (desktop) */}
          <aside className="hidden lg:block w-full lg:w-96 bg-white rounded-xl shadow-lg p-6 h-fit">
            <OrderSummaryContent
              orderItems={orderItems}
              subtotal={subtotal}
              discountAmount={discountAmount}
              discountCode={discountCode}
              appliedDiscountCode={appliedDiscountCode}
              discountPercent={discountPercent}
              isLoadingDiscount={isLoadingDiscount}
              discountError={discountError}
              handleDiscountCodeChange={handleDiscountCodeChange}
              handleApplyDiscount={handleApplyDiscount}
              handleRemoveDiscount={handleRemoveDiscount}
              formatPrice={formatPrice}
              locale={locale}
              t={t}
            />
          </aside>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
