// frontend/features/client/home/components/Banner.tsx
import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useEffect, useRef, useState, useCallback } from "react";
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import SearchBanner from "./SearchBanner";
import Image from "next/image"; // Giữ import Next Image để tối ưu

// Danh sách hình ảnh với các kích thước responsive
const images = [
    {
    src: "/banner/Banner1.webp",
    alt: "Promotional banner 1 for eSIM deals",
    srcset: "/banner/Banner2.webp 768w, /banner/Banner2.jpg 1200w",
  },
  {
    src: "/banner/Banner2.webp",
    alt: "Promotional banner 2 for travel SIM cards",
    srcset: "/banner/Banner2.webp 768w, /banner/Banner1.webp 1200w",
  },
  {
    src: "/banner/Banner3.jpg",
    alt: "Promotional banner 3 for eSIM deals",
    srcset: "/banner/Banner3.jpg 768w, /banner/Banner2.webp 1200w",
  },

];

// Hàm preload hình ảnh bất đồng bộ
const preloadImages = async (imageUrls: string[]): Promise<void> => {
  const preloadPromises = imageUrls.map((url) => {
    return new Promise<void>((resolve, reject) => {
      const img = document.createElement("img"); // Sửa: Sử dụng document.createElement để tránh shadow import Image
      img.src = url;
      img.onload = () => resolve();
      img.onerror = () => reject();
    });
  });
  try {
    await Promise.all(preloadPromises);
  } catch (error) {}
};

const Banner: React.FC = () => {
  const paginationRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<any>(null);
  const [isReady, setIsReady] = useState(false);
  const [imageError, setImageError] = useState<number[]>([]);

  useEffect(() => {
    // Đảm bảo HTML được tải trước
    if (paginationRef.current) {
      setIsReady(true);
    }

    // Preload hình ảnh bất đồng bộ
    const loadImages = async () => {
      await preloadImages(images.map((img) => img.src));
    };
    loadImages();
  }, []);

  const handleImageError = useCallback((index: number) => {
    setImageError((prev) => [...prev, index]);
  }, []);

  const handlePrevSlide = useCallback(() => {
    swiperRef.current?.slidePrev();
  }, []);

  const handleNextSlide = useCallback(() => {
    swiperRef.current?.slideNext();
  }, []);

  return (
    <div className="container mx-auto px-1">
      <div className="relative w-full h-auto aspect-[16/9] md:aspect-auto">
        {isReady && paginationRef.current ? (
          <Swiper
            spaceBetween={0}
            slidesPerView={1}
            pagination={{
              clickable: true,
              el: paginationRef.current,
            }}
            autoplay={{
              delay: 5000,
              disableOnInteraction: false,
            }}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            onSwiper={(swiper) => (swiperRef.current = swiper)}
            modules={[Pagination, Autoplay, EffectFade]}
            className="w-full h-full"
            role="region"
            aria-label="Image carousel"
            aria-roledescription="carousel"
          >
            {images.map((img, index) => (
              <SwiperSlide key={index}>
                {imageError.includes(index) ? (
                  <div className="w-full h-full bg-gray-200 flex items-center justify-center rounded-t-[10px] border-t-[1px] border-red-500 border-double">
                    <span>Image failed to load</span>
                  </div>
                ) : (
                  <div className="w-full h-full relative rounded-t-[2px] overflow-hidden border-t-[6px] border-red-500 border-double">
                    <Image
                      src={img.src}
                      sizes="(max-width: 768px) 768px, 1200px"
                      alt={img.alt}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      onError={() => handleImageError(index)}
                      width={1200} // Giữ width/height để tránh CLS
                      height={675}
                    />
                  </div>
                )}
              </SwiperSlide>
            ))}
          </Swiper>
        ) : (
          <div
            className="w-full h-[300px] bg-gray-200 animate-pulse"
            aria-label="Loading carousel"
          ></div>
        )}

        {/* Pagination + Buttons */}
        <div className="absolute bottom-3 left-0 right-0 px-4 sm:px-8 lg:px-10 flex justify-between items-center z-10">
          {/* Pagination */}
          <div
            ref={paginationRef}
            className="flex gap-2"
            aria-label="Carousel pagination"
          ></div>

          {/* Navigation Buttons - Hidden on iPad and Mobile */}
          <div className="hidden lg:flex gap-3">
            <button
              onClick={handlePrevSlide}
              className="w-10 h-10 rounded-full bg-[#05bcdd] flex items-center justify-center shadow hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-gray-300"
              aria-label="Previous slide"
              disabled={!isReady}
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={handleNextSlide}
              className="w-10 h-10 rounded-full bg-[#05bcdd] flex items-center justify-center shadow hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-gray-300"
              aria-label="Next slide"
              disabled={!isReady}
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>

        {/* Pagination Style */}
        <style jsx>{`
          div :global(.swiper-pagination-bullet) {
            width: 12px;
            height: 12px;
            background: #05bcdd;
            border-radius: 9999px;
            opacity: 0.5;
            transition: all 0.3s ease;
            border: 1px solid white;
          }
          div :global(.swiper-pagination-bullet-active) {
            width: 32px;
            height: 12px;
            border-radius: 9999px;
            background: #05bcdd;
            opacity: 1;
            border: 1px solid white;
          }
        `}</style>
      </div>
      <div className="w-full">
        <SearchBanner />
      </div>
    </div>
  );
};

export default Banner;
