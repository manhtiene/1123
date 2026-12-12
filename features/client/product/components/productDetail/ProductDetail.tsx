"use client";
import { useTranslations } from "next-intl";
import type React from "react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useProductDetail } from "../../hooks/useProduct";
import type { LocalizedString } from "../../types/product-detail-type";
import ProductCartActions from "./ProductCartActions";
import ProductDetailModal from "./ProductDetailModal";
import ProductDetailTabs from "./ProductDetailTabs";
import ProductImageGallery from "./ProductImageGallery";
import ProductInfo from "./ProductInfo";
import ProductVariantSelector from "./ProductVariantSelector";

interface CartItem {
  productCode: string;
  variantCode: string;
  productName: string;
  image: string;
  price: number;
  originalPrice: number;
  quantity: number;
  variantInfo: {
    duration: number;
    capacity: string;
  };
}

interface TransformedCartItem {
  id: string;
  name: string;
  cover: string;
  price: number;
  originalPrice: number;
  quantity: number;
  duration: number;
  capacity: string;
}

// Hàm chuyển đổi dữ liệu giỏ hàng
const transformCartItem = (item: CartItem): TransformedCartItem => ({
  id: `${item.productCode}-${item.variantCode}`,
  name: item.productName || "Sản phẩm không tên",
  cover: item.image || "/placeholder.svg",
  price: item.price,
  originalPrice: item.originalPrice || item.price,
  quantity: item.quantity,
  duration: item.variantInfo?.duration || 0,
  capacity: item.variantInfo?.capacity,
});

interface ProductDetailProps {
  productCode: string;
}

// Thành phần chính của trang chi tiết sản phẩm
const ProductDetailComponent: React.FC<ProductDetailProps> = ({
  productCode,
}) => {
  const t = useTranslations("productDetail");
  const locale = t("locale") as keyof LocalizedString;

  // Trạng thái của trang
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [imageTransition, setImageTransition] = useState(false);
  const [activeTab, setActiveTab] = useState<"details" | "notes" | "video">(
    "details"
  );
  const [showNotification, setShowNotification] = useState(false);
  const [selectedCapacity, setSelectedCapacity] = useState<string | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<number | null>(null);

  // Lấy dữ liệu sản phẩm từ hook
  const { data, isLoading, error } = useProductDetail(productCode);
  const product = data?.product;
  const category = data?.category;
  const variants = data?.variants;

  // Tự động chọn variant mặc định khi dữ liệu tải xong
  useEffect(() => {
    if (
      product?.capacities &&
      product.capacities.length > 0 &&
      selectedCapacity === null
    ) {
      setSelectedCapacity(product.capacities[0]);
    }
    if (
      product?.durations &&
      product.durations.length > 0 &&
      selectedDuration === null
    ) {
      setSelectedDuration(product.durations[0]);
    }
  }, [product, selectedCapacity, selectedDuration]);

  // Variant được chọn
  const selectedVariant = useMemo(() => {
    if (!selectedCapacity || !selectedDuration || !variants) {
      return null;
    }
    console.log("DEBUG selectedVariant: ", {
      selectedCapacity,
      selectedDuration,
      variants: variants.map((v) => ({
        capacity: v.capacity,
        duration: v.duration,
      })),
    });
    return (
      variants.find(
        (v: (typeof variants)[number]) =>
          String(v.capacity || "").trim().toLowerCase() ===
            String(selectedCapacity || "").trim().toLowerCase() &&
          v.duration === selectedDuration
      ) || null
    );
  }, [selectedCapacity, selectedDuration, variants]);

  // Variant mặc định
  const defaultVariant = useMemo(() => {
    if (variants && variants.length > 0) {
      const sortedVariants = [...variants].sort(
        (a, b) => a.duration - b.duration
      );
      return sortedVariants[0];
    }
    return null;
  }, [variants]);

  const currentVariant = selectedVariant || defaultVariant;

  // Thông tin giá
  const priceInfo = useMemo(() => {
    const PRICE_ZERO_THRESHOLD = 0.01;
    if (!product) {
      return {
        showContactUs: true,
        showPrice: false,
        showAddToCart: false,
        priceVND: 0,
        priceUSD: 0,
        originalPriceVND: 0,
        originalPriceUSD: 0,
        hasValidVariant: false,
      };
    }

    if (currentVariant) {
      const vndPrice = currentVariant.vndPrice.final ?? 0;
      const usdPrice = currentVariant.usdPrice.final ?? 0;
      const originalVndPrice = currentVariant.vndPrice.original ?? vndPrice;
      const originalUsdPrice = currentVariant.usdPrice.original ?? usdPrice;
      const hasValidPrice =
        vndPrice > PRICE_ZERO_THRESHOLD && usdPrice > PRICE_ZERO_THRESHOLD;

      return {
        showContactUs: !hasValidPrice,
        showPrice: hasValidPrice,
        showAddToCart: hasValidPrice,
        priceVND: vndPrice,
        priceUSD: usdPrice,
        originalPriceVND: originalVndPrice,
        originalPriceUSD: originalUsdPrice,
        hasValidVariant: true,
      };
    }

    const minVND = product.priceRange?.vnd?.min ?? 0;
    const minUSD = product.priceRange?.usd?.min ?? 0;
    const hasValidPrice =
      minVND > PRICE_ZERO_THRESHOLD && minUSD > PRICE_ZERO_THRESHOLD;

    return {
      showContactUs: !hasValidPrice,
      showPrice: hasValidPrice,
      showAddToCart: hasValidPrice,
      priceVND: minVND,
      priceUSD: minUSD,
      originalPriceVND: minVND,
      originalPriceUSD: minUSD,
      hasValidVariant: false,
    };
  }, [product, currentVariant]);

  // Hàm lấy URL hình ảnh
  const getImageUrl = useCallback((mediaItem: { url: string } | string) => {
    const url = typeof mediaItem === "string" ? mediaItem : mediaItem.url;
    return url?.startsWith("http")
      ? url
      : `${
          process.env.NEXT_PUBLIC_IMAGE_URL || "https://api.simhubglobal.com"
        }${url}`;
  }, []);

  // Danh sách URL hình ảnh gallery
  const galleryUrls = useMemo(() => {
    if (!product) return ["/placeholder.svg"];
    const urls = [];
    if (product.cover) {
      urls.push(getImageUrl(product.cover));
    }
    if (product.gallery) {
      urls.push(...product.gallery.map((item) => getImageUrl(item)));
    }
    return urls.length > 0 ? urls : ["/placeholder.svg"];
  }, [product, getImageUrl]);

  // Chuyển đổi hình ảnh với hiệu ứng
  const handleImageTransition = useCallback((newIndex: number) => {
    setImageTransition(true);
    setCurrentImageIndex(newIndex);
    setTimeout(() => setImageTransition(false), 300);
  }, []);

  const handleThumbnailClick = useCallback(
    (index: number) => handleImageTransition(index),
    [handleImageTransition]
  );

  const openModal = useCallback((index: number) => {
    setCurrentImageIndex(index);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
  }, []);

  const showPrevImage = useCallback(() => {
    const galleryLength = product?.gallery?.length || 0;
    const newIndex =
      currentImageIndex === 0
        ? galleryLength > 0
          ? galleryLength - 1
          : 0
        : currentImageIndex - 1;
    handleImageTransition(newIndex);
  }, [currentImageIndex, handleImageTransition, product]);

  const showNextImage = useCallback(() => {
    const galleryLength = product?.gallery?.length || 0;
    const newIndex =
      currentImageIndex === (galleryLength > 0 ? galleryLength - 1 : 0)
        ? 0
        : currentImageIndex + 1;
    handleImageTransition(newIndex);
  }, [currentImageIndex, handleImageTransition, product]);

  const handleModalClick = useCallback(
    (e: React.MouseEvent) => {
      if (e.target === e.currentTarget) {
        closeModal();
      }
    },
    [closeModal]
  );

  // Tăng số lượng
  const increaseQuantity = useCallback(() => {
    setQuantity((prev) => prev + 1);
  }, []);

  // Giảm số lượng
  const decreaseQuantity = useCallback(() => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  }, []);

  // Thêm vào giỏ hàng
  const handleAddToCart = useCallback(() => {
    if (!currentVariant || !priceInfo.showAddToCart || !product) {
      return;
    }

    const getCartFromStorage = (): CartItem[] => {
      try {
        const cartData = localStorage.getItem("cart");
        return cartData ? JSON.parse(cartData) : [];
      } catch (error) {
        return [];
      }
    };

    const saveCartToStorage = (cartItems: CartItem[]) => {
      try {
        localStorage.setItem("cart", JSON.stringify(cartItems));
      } catch (error) {}
    };

    const getProductImageUrl = () => {
      if (product.cover) {
        const coverUrl =
          typeof product.cover === "string" ? product.cover : product.cover.url;
        return coverUrl?.startsWith("http")
          ? coverUrl
          : `${
              process.env.NEXT_PUBLIC_IMAGE_URL ||
              "https://api.simhubglobal.com"
            }${coverUrl}`;
      }
      return "/uploads/images/esim.png";
    };

    const cartItem: CartItem = {
      productCode: productCode,
      variantCode:
        currentVariant.code ||
        `${productCode}-${selectedCapacity}-${selectedDuration}`,
      productName: product.name[locale] || "Sản phẩm không tên",
      image: getProductImageUrl(),
      // price: locale === "vi" ? priceInfo.priceVND : priceInfo.priceUSD,
      price: locale === "vi" ? priceInfo.priceVND : priceInfo.priceVND,
      // originalPrice:
      //   locale === "vi"
      //     ? priceInfo.originalPriceVND
      //     : priceInfo.originalPriceUSD,
      originalPrice:
        locale === "vi"
          ? priceInfo.originalPriceVND
          : priceInfo.originalPriceVND,
      quantity: quantity,
      variantInfo: {
        duration: selectedDuration || currentVariant.duration || 0,
        capacity: selectedCapacity || currentVariant.capacity,
      },
    };

    const currentCart: CartItem[] = getCartFromStorage();
    const existingItemIndex = currentCart.findIndex(
      (item: CartItem) =>
        item.productCode === cartItem.productCode &&
        item.variantCode === cartItem.variantCode
    );

    if (existingItemIndex >= 0) {
      currentCart[existingItemIndex].quantity += cartItem.quantity;
    } else {
      currentCart.push(cartItem);
    }

    saveCartToStorage(currentCart);
    const transformedCart = currentCart.map(transformCartItem);

    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);

    window.dispatchEvent(
      new CustomEvent("cartUpdated", {
        detail: {
          cart: currentCart,
          transformedCart: transformedCart,
        },
      })
    );
  }, [
    currentVariant,
    priceInfo,
    productCode,
    quantity,
    locale,
    selectedCapacity,
    selectedDuration,
    product,
  ]);

  // Trạng thái tải dữ liệu
  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-500"></div>
        <p className="ml-4 text-gray-600">{t("loading")}</p> {/* Đang tải */}
      </div>
    );
  }

  // Trạng thái lỗi
  if (error || !product) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen text-red-600">
        <p className="text-lg mb-2">{t("error.fetchFailed")}</p>{" "}
        <p className="text-sm">{error?.message || t("error.noProductFound")}</p>{" "}
      </div>
    );
  }

  return (
    <>
      {showNotification && (
        <div className="fixed top-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-fade-in-out">
          {t("actions.addedToCart")}
        </div>
      )}

      <div className="container flex flex-col space-y-8 p-6 bg-white rounded-xl shadow-lg mx-auto my-8">
        {/* Phần trên: Hình + Thông tin */}
        <div className="flex flex-col lg:flex-row lg:space-x-8">
          {/* Gallery hình ảnh - chiếm 7/12 */}
          <div className=" lg:w-7/12 flex justify-center">
            <ProductImageGallery
              galleryUrls={galleryUrls}
              currentImageIndex={currentImageIndex}
              imageTransition={imageTransition}
              productName={product.name[locale]}
              handleThumbnailClick={handleThumbnailClick}
              openModal={openModal}
            />
          </div>

          {/* Thông tin + Hành động - chiếm 5/12 */}
          <div className=" lg:w-5/12 mt-8 lg:mt-0 space-y-4">
            <ProductInfo
              productName={product.name}
              category={category}
              locale={locale}
            />
            <ProductVariantSelector
              product={product}
              selectedCapacity={selectedCapacity}
              selectedDuration={selectedDuration}
              currentVariant={currentVariant}
              priceInfo={priceInfo}
              handleCapacitySelect={setSelectedCapacity}
              handleDurationSelect={setSelectedDuration}
              locale={locale}
            />
            <ProductCartActions
              quantity={quantity}
              priceInfo={priceInfo}
              currentVariant={currentVariant}
              increaseQuantity={increaseQuantity}
              decreaseQuantity={decreaseQuantity}
              handleAddToCart={handleAddToCart}
            />
          </div>
        </div>

        {/* Phần dưới: Tabs chi tiết */}
        <div className="">
          <ProductDetailTabs
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            productData={{
              network: category?.networkName?.[0]?.[locale] || "Mạng",
              carrier: category?.displayName[locale] || "Nhà cung cấp",
            }}
            productDescription={product.description || { vi: "", en: "" }}
            t={t}
          />
        </div>
      </div>

      {/* Modal hình ảnh */}
      <ProductDetailModal
        isModalOpen={isModalOpen}
        currentImageIndex={currentImageIndex}
        imageTransition={imageTransition}
        staticProductImages={galleryUrls}
        handleModalClick={handleModalClick}
        closeModal={closeModal}
        showPrevImage={showPrevImage}
        showNextImage={showNextImage}
      />
    </>
  );
};

export default ProductDetailComponent;
