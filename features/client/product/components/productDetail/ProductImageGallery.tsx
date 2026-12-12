// frontend/features/client/product/components/ProductImageGallery.tsx
"use client";
import Image from "next/image";
import React from "react";

interface ProductImageGalleryProps {
  galleryUrls: string[];
  currentImageIndex: number;
  imageTransition: boolean;
  productName: string;
  handleThumbnailClick: (index: number) => void;
  openModal: (index: number) => void;
}

// Thành phần hiển thị gallery hình ảnh sản phẩm
const ProductImageGallery: React.FC<ProductImageGalleryProps> = React.memo(
  ({
    galleryUrls,
    currentImageIndex,
    imageTransition,
    productName,
    handleThumbnailClick,
    openModal,
  }) => {
    return (
      <div className="flex flex-col items-center flex-1 lg:w-1/2">
        {/* Hình ảnh chính */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-lg lg:w-[500px] lg:h-[500px] md:w-[400px] md:h-[400px] w-[300px] h-[300px]">
            <Image
              src={galleryUrls[currentImageIndex] || "/placeholder.svg"}
              alt={productName}
              className={`rounded-lg cursor-pointer hover:scale-105 transition-transform duration-300 ${
                imageTransition ? "opacity-70" : "opacity-100"
              }`}
              layout="fill"
              objectFit="cover"
              unoptimized
              onClick={() => openModal(currentImageIndex)} // Mở modal khi nhấp vào ảnh
            />
          </div>
        </div>
        {/* Các ảnh thu nhỏ */}
        <div className="flex space-x-2 mt-4 justify-center overflow-x-auto w-full pb-2">
          {galleryUrls.map((image, index) => (
            <div
              key={index}
              className="flex-shrink-0 cursor-pointer"
              onClick={() => handleThumbnailClick(index)} // Chuyển đổi ảnh khi nhấp vào thumbnail
            >
              <Image
                src={image || "/placeholder.svg"}
                alt={`${productName} Thumbnail ${index + 1}`}
                className={`border-2 w-16 h-16 object-cover rounded-lg transition-all duration-200 hover:scale-110 ${
                  currentImageIndex === index
                    ? "border-cyan-500 shadow-lg"
                    : "border-gray-200 hover:border-gray-300"
                }`}
                width={64}
                height={64}
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>
    );
  }
);

ProductImageGallery.displayName = "ProductImageGallery";
export default ProductImageGallery;
