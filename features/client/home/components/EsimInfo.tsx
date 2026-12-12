// frontend/features/client/home/components/EsimInfo.tsx
"use client";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { useState } from "react";
import ESimSupportModal from "./ESimSupportModal";

export default function EsimInfo() {
  const t = useTranslations("EsimInfo");
  const [showESimModal, setShowESimModal] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Define carousel data for each section using translations
  const carouselData = {
    0: {
      title: t("sections.check_esim_support.title"),
      description: t("sections.check_esim_support.description"),
      image: "/img/Gif-1.gif",
    },
    1: {
      title: t("sections.online_payment.title"),
      description: t("sections.online_payment.description"),
      image: "/img/Gif-2.gif",
    },
    2: {
      title: t("sections.easy_setup.title"),
      description: t("sections.easy_setup.description"),
      image: "/img/Gif-3.gif",
    },
  };

  const handleSlideChange = (slideId: number) => {
    setActiveSlide(slideId);
  };

  const currentCarouselData =
    carouselData[activeSlide as keyof typeof carouselData];

  return (
    <div>
      <div className="container mx-auto py-4 sm:py-6 lg:py-8 px-1 md:px-0">
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
          {/* Left Column */}
          <div className="bg-[#F4FCFF] p-4 sm:p-6 lg:p-8 xl:p-10 rounded-lg shadow-sm">
            <div className="mb-6 lg:mb-8">
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-3 lg:mb-4 text-[#2FC1FF] leading-tight">
                {t("title")}
              </h1>
              <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
                {t("description")}
              </p>
            </div>

            <div className="space-y-3 lg:space-y-4">
              {/* Navigation Buttons */}
              <div
                className={`p-3 sm:p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                  activeSlide === 0
                    ? "bg-[#E6F7FF] border-2 border-[#2FC1FF] shadow-md"
                    : "bg-blue-50 border border-blue-200 hover:bg-blue-100 hover:shadow-sm"
                }`}
                onClick={() => handleSlideChange(0)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSlideChange(0)}
              >
                <h3
                  className={`text-base sm:text-lg font-semibold mb-2 ${
                    activeSlide === 0 ? "text-[#2FC1FF]" : "text-blue-700"
                  }`}
                >
                  {t("sections.check_esim_support.title")}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {t("sections.check_esim_support.description")}{" "}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowESimModal(true);
                    }}
                    className="text-blue-500 underline hover:text-blue-700 font-medium transition-colors"
                    aria-label={t("sections.check_esim_support.link")}
                  >
                    {t("sections.check_esim_support.link")}
                  </button>
                </p>
              </div>

              <div
                className={`p-3 sm:p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                  activeSlide === 1
                    ? "bg-[#E6F7FF] border-2 border-[#2FC1FF] shadow-md"
                    : "bg-blue-50 border border-blue-200 hover:bg-blue-100 hover:shadow-sm"
                }`}
                onClick={() => handleSlideChange(1)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSlideChange(1)}
              >
                <h3
                  className={`text-base sm:text-lg font-semibold mb-2 ${
                    activeSlide === 1 ? "text-[#2FC1FF]" : "text-blue-700"
                  }`}
                >
                  {t("sections.online_payment.title")}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {t("sections.online_payment.description")}
                </p>
              </div>

              <div
                className={`p-3 sm:p-4 rounded-lg border cursor-pointer transition-all duration-300 ${
                  activeSlide === 2
                    ? "bg-[#E6F7FF] border-2 border-[#2FC1FF] shadow-md"
                    : "bg-blue-50 border border-blue-200 hover:bg-blue-100 hover:shadow-sm"
                }`}
                onClick={() => handleSlideChange(2)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleSlideChange(2)}
              >
                <h3
                  className={`text-base sm:text-lg font-semibold mb-2 ${
                    activeSlide === 2 ? "text-[#2FC1FF]" : "text-blue-700"
                  }`}
                >
                  {t("sections.easy_setup.title")}
                </h3>
                <p className="text-gray-600 text-sm sm:text-base">
                  {t("sections.easy_setup.description")}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Interactive Carousel */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm lg:max-w-md xl:max-w-lg">
              {/* Carousel Container */}
              <div className="relative w-full h-64 sm:h-80 md:h-96 lg:h-[400px] xl:h-[450px] bg-gradient-to-br rounded-lg overflow-hidden shadow-lg">
                {/* Current Image */}
                <div className="w-full h-full flex items-center justify-center p-4">
                  <div className="relative w-full h-full max-w-[200px] sm:max-w-[250px] lg:max-w-[300px]">
                    <Image
                      src={currentCarouselData.image || "/placeholder.svg"}
                      alt={`${currentCarouselData.title} animation for eSIM setup`}
                      fill
                      className="object-contain rounded-lg"
                      unoptimized // Giữ nguyên cho GIF
                      sizes="(max-width: 768px) 200px, 300px"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              {/* Current Section Title */}
              <div className="text-center mt-4 sm:mt-6">
                <h3 className="text-base sm:text-lg lg:text-xl font-semibold text-[#2FC1FF] mb-2 leading-tight">
                  {currentCarouselData.title}
                </h3>
                <p className="text-xs sm:text-sm lg:text-base text-gray-600 leading-relaxed px-2">
                  {currentCarouselData.description}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* eSIM Support Modal */}
      <ESimSupportModal
        isOpen={showESimModal}
        onClose={() => setShowESimModal(false)}
      />
    </div>
  );
}