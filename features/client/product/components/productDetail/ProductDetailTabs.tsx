"use client";
import {
  Check,
  CheckCircle,
  Clock,
  Smartphone,
  TriangleAlert,
} from "lucide-react";
import type React from "react";
import type { LocalizedString } from "../../types/product-detail-type";

interface ProductTabsProps {
  activeTab: "details" | "notes" | "video";
  setActiveTab: (tab: "details" | "notes" | "video") => void;
  productData: {
    network: string;
    carrier: string;
  };
  productDescription: LocalizedString;
  t: (key: string, params?: any) => string;
}

// Component để render video với xử lý khoảng trắng
const VideoPlayer: React.FC<{ src: string; title: string }> = ({
  src,
  title,
}) => {
  return (
    <div
      className="relative w-full overflow-hidden rounded-lg bg-black"
      style={{ paddingBottom: "56.25%" }}
    >
      <iframe
        className="absolute top-0 left-0 w-full h-full"
        src={src}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
        style={{
          border: "none",
          margin: 0,
          padding: 0,
          display: "block",
        }}
      />
    </div>
  );
};

// Thành phần hiển thị các tab chi tiết sản phẩm
const ProductDetailTabs: React.FC<ProductTabsProps> = ({
  activeTab,
  setActiveTab,
  productDescription,
  t,
}) => {
  const locale = t("locale") as keyof LocalizedString;

  // Danh sách tính năng
  const featuresList: string[] = [
    t("details.featuresList.0"),
    t("details.featuresList.1"),
    t("details.featuresList.2"),
    t("details.featuresList.3"),
  ].filter(Boolean);

  // Danh sách lưu ý
  const notesList: string[] = [
    t("importantNotes.notes.0"),
    t("importantNotes.notes.1"),
    t("importantNotes.notes.2"),
    t("importantNotes.notes.3"),
    t("importantNotes.notes.4"),
    t("importantNotes.notes.5"),
  ].filter(Boolean);

  return (
    <div className="mt-8 w-full">
      {/* Thanh tab */}
      <div className="flex border-b border-gray-200">
        <button
          onClick={() => setActiveTab("details")}
          className={`px-4 py-2 font-semibold text-sm transition-colors ${
            activeTab === "details"
              ? "border-b-2 border-cyan-500 text-cyan-500"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          {t("tabs.details")} {/* Chi tiết */}
        </button>
        <button
          onClick={() => setActiveTab("notes")}
          className={`px-4 py-2 font-semibold text-sm transition-colors ${
            activeTab === "notes"
              ? "border-b-2 border-cyan-500 text-cyan-500"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          {t("tabs.notes")} {/* Lưu ý */}
        </button>
        <button
          onClick={() => setActiveTab("video")}
          className={`px-4 py-2 font-semibold text-sm transition-colors ${
            activeTab === "video"
              ? "border-b-2 border-cyan-500 text-cyan-500"
              : "text-gray-600 hover:text-gray-800"
          }`}
        >
          {t("tabs.videoGuide")} {/* Hướng dẫn video */}
        </button>
      </div>

      <div className="mt-4">
        {/* Tab Chi tiết */}
        {activeTab === "details" && (
          <div className="space-y-4">
            {productDescription && (
              <div className="bg-gray-50 rounded-lg p-4">
                <h4 className="font-semibold text-base mb-3 text-gray-800">
                  {t("details.productDescription")} {/* Mô tả sản phẩm */}
                </h4>

                <div
                  className="
                    prose prose-sm max-w-none text-gray-700
                    [&_iframe]:block [&_iframe]:mx-auto [&_iframe]:my-4 [&_iframe]:w-full [&_iframe]:aspect-video
                    [&_figure]:relative [&_figure]:w-full [&_figure]:h-0 [&_figure]:pb-[56.25%] [&_figure]:overflow-hidden [&_figure]:rounded-lg [&_figure]:bg-black [&_figure]:my-4
                    [&_figure_iframe]:absolute [&_figure_iframe]:top-0 [&_figure_iframe]:left-0 [&_figure_iframe]:w-full [&_figure_iframe]:h-full [&_figure_iframe]:border-0
                    [&>p:last-child]:mb-0
                  "
                  dangerouslySetInnerHTML={{
                    __html: productDescription[locale],
                  }}
                />
              </div>
            )}

            <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
              <h4 className="font-semibold text-base mb-3 text-blue-800 flex items-center">
                <Clock className="mr-2" />
                {t("details.timeCalculation")} {/* Tính thời gian */}
              </h4>
              <p className="text-sm text-blue-700 leading-relaxed">
                {t("details.timeDescription")}
              </p>
            </div>

            <div className="bg-green-50 rounded-lg p-4 border border-green-200">
              <h4 className="font-semibold text-base mb-3 text-green-800 flex items-center">
                <CheckCircle className="mr-2" />
                {t("details.features")} {/* Tính năng */}
              </h4>
              <ul className="space-y-2 text-sm text-green-700">
                {featuresList.map((feature: string, index: number) => (
                  <li key={index} className="flex items-center space-x-2">
                    <Check className="text-green-500 text-xs" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* Tab Lưu ý */}
        {activeTab === "notes" && (
          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-300 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <TriangleAlert className="text-yellow-600 mr-2 text-lg" />
                <h4 className="font-semibold text-yellow-800">
                  {t("importantNotes.title")} {/* Lưu ý quan trọng */}
                </h4>
              </div>
              <ul className="space-y-3 text-sm text-yellow-800">
                {notesList.slice(0, 4).map((note: string, index: number) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-yellow-600 mt-1 font-bold">•</span>
                    <span className="leading-relaxed">{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-red-50 border border-red-300 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <TriangleAlert className="text-red-600 mr-2 text-lg" />
                <h4 className="font-semibold text-red-800">
                  {t("importantNotes.vpnTitle")} {/* Về VPN */}
                </h4>
              </div>
              <div className="space-y-2 text-sm text-red-700">
                {notesList.slice(4, 6).map((note: string, index: number) => (
                  <p key={index} className="flex items-start space-x-2">
                    <span className="text-red-600 mt-1 font-bold">⚠️</span>
                    <span>{note}</span>
                  </p>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Smartphone className="text-blue-600 mr-2 text-lg" />
                <h4 className="font-semibold text-blue-800">
                  {t("importantNotes.compatibilityTitle")} {/* Tương thích */}
                </h4>
              </div>
              <div className="text-sm text-blue-700 space-y-2">
                <p>{t("importantNotes.compatibilityNote")}</p>
                <div className="mt-3 p-3 bg-blue-100 rounded-lg">
                  <p className="font-semibold mb-1">
                    {t("importantNotes.contactSupport")} {/* Liên hệ hỗ trợ */}
                  </p>
                  <p>
                    <a
                      href="mailto:simhubglobal2022@gmail.com"
                      className="text-blue-700 hover:text-blue-900 font-medium"
                    >
                      Email: simhubglobal2022@gmail.com
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:0344535812"
                      className="text-blue-700 hover:text-blue-900 font-medium"
                    >
                      Hotline: 0344535812
                    </a>
                  </p>
                  <p>
                    <a
                      href="https://zalo.me/0344535812"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:text-blue-900 font-medium"
                    >
                      Zalo: 0344535812
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Tab Video hướng dẫn */}
        {activeTab === "video" && (
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h4 className="font-semibold text-base mb-3 text-gray-800">
                {t("videoGuide.title")} {/* Video hướng dẫn */}
              </h4>

              {/* Chỉ hiển thị video cố định hướng dẫn */}
              <VideoPlayer
                src="https://www.youtube.com/embed/bDPUtFWLaGQ?rel=0&showinfo=0&modestbranding=1"
                title="Video hướng dẫn"
              />

              <p className="mt-4 text-sm text-gray-700">
                {t("videoGuide.description")}
              </p>
            </div>

            <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
              <div className="flex items-center mb-3">
                <Smartphone className="text-blue-600 mr-2 text-lg" />
                <h4 className="font-semibold text-blue-800">
                  {t("importantNotes.compatibilityTitle")} {/* Tương thích */}
                </h4>
              </div>
              <div className="text-sm text-blue-700 space-y-2">
                <p>{t("importantNotes.compatibilityNote")}</p>
                <div className="mt-3 p-3 bg-blue-100 rounded-lg">
                  <p className="font-semibold mb-1">
                    {t("importantNotes.contactSupport")} {/* Liên hệ hỗ trợ */}
                  </p>
                  <p>
                    <a
                      href="mailto:simhubglobal2022@gmail.com"
                      className="text-blue-700 hover:text-blue-900 font-medium"
                    >
                      Email: simhubglobal2022@gmail.com
                    </a>
                  </p>
                  <p>
                    <a
                      href="tel:0344535812"
                      className="text-blue-700 hover:text-blue-900 font-medium"
                    >
                      Hotline: 0344535812
                    </a>
                  </p>
                  <p>
                    <a
                      href="https://zalo.me/0344535812"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-700 hover:text-blue-900 font-medium"
                    >
                      Zalo: 0344535812
                    </a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetailTabs;
