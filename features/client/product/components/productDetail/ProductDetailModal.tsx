// frontend/features/client/product/components/ProductDetailModal.tsx
"use client";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import type React from "react";

interface ImageModalProps {
  isModalOpen: boolean;
  currentImageIndex: number;
  imageTransition: boolean;
  staticProductImages: string[];
  handleModalClick: (e: React.MouseEvent) => void;
  closeModal: () => void;
  showPrevImage: () => void;
  showNextImage: () => void;
}

// Thành phần modal hiển thị hình ảnh
const ProductDetailModal: React.FC<ImageModalProps> = ({
  isModalOpen,
  currentImageIndex,
  imageTransition,
  staticProductImages,
  handleModalClick,
  closeModal,
  showPrevImage,
  showNextImage,
}) => {
  return (
    <>
      {isModalOpen && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-80 z-50 p-4"
          onClick={handleModalClick}
        >
          <div className="relative max-w-4xl w-full mx-auto">
            {/* Nút đóng modal */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl font-bold z-50 bg-black bg-opacity-50 rounded-full w-10 h-10 flex items-center justify-center"
            >
              <X />
            </button>
            <div className="relative">
              {/* Nút xem ảnh trước */}
              <button
                onClick={showPrevImage}
                className="absolute top-1/2 left-4 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-3 z-40 transition-all duration-200"
              >
                <ChevronLeft className="text-xl" />
              </button>
              {/* Hình ảnh trong modal */}
              <Image
                src={
                  staticProductImages[currentImageIndex] || "/placeholder.svg"
                }
                alt="Sản phẩm eSIM"
                className={`w-full h-auto rounded-lg max-h-[80vh] object-contain transition-opacity duration-300 ${
                  imageTransition ? "opacity-70" : "opacity-100"
                }`}
                width={800}
                height={600}
                loading="lazy"
                unoptimized
              />
              {/* Nút xem ảnh tiếp theo */}
              <button
                onClick={showNextImage}
                className="absolute top-1/2 right-4 -translate-y-1/2 bg-black bg-opacity-50 hover:bg-opacity-70 text-white rounded-full p-3 z-40 transition-all duration-200"
              >
                <ChevronRight className="text-xl" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductDetailModal;
