"use client";

import { AlertTriangle, X } from "lucide-react";
import { useTranslations } from "next-intl";
import type React from "react";
import { useState } from "react";

// Define props interface
interface ESimSupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

// Define type for supportedDevices structure
interface DeviceCategory {
  [key: string]: string[];
}

interface SupportedDevices {
  Apple: DeviceCategory;
  Samsung: DeviceCategory;
  Google: DeviceCategory;
  Huawei: DeviceCategory;
  Oppo: DeviceCategory;
  Sony: DeviceCategory;
  Others: DeviceCategory;
}

const ESimSupportModal: React.FC<ESimSupportModalProps> = ({
  isOpen,
  onClose,
}) => {
  const t = useTranslations("");
  const [activeTab, setActiveTab] = useState<keyof SupportedDevices>("Apple");

  if (!isOpen) return null;

  const supportedDevices: SupportedDevices = {
    Apple: {
      iPhone: t.raw("supportedDevices.Apple.iPhone"),
      iPad: t.raw("supportedDevices.Apple.iPad"),
      AppleWatch: t.raw("supportedDevices.Apple.AppleWatch"),
    },
    Samsung: {
      Galaxy: t.raw("supportedDevices.Samsung.Galaxy"),
      FoldFlip: t.raw("supportedDevices.Samsung.FoldFlip"),
      Note: t.raw("supportedDevices.Samsung.Note"),
    },
    Google: {
      Pixel: t.raw("supportedDevices.Google.Pixel"),
      PixelWatch: t.raw("supportedDevices.Google.PixelWatch"),
    },
    Huawei: {
      Mate: t.raw("supportedDevices.Huawei.Mate"),
      P: t.raw("supportedDevices.Huawei.P"),
    },
    Oppo: {
      Find: t.raw("supportedDevices.Oppo.Find"),
      Reno: t.raw("supportedDevices.Oppo.Reno"),
      A: t.raw("supportedDevices.Oppo.A"),
    },
    Sony: {
      Xperia: t.raw("supportedDevices.Sony.Xperia"),
    },
    Others: {
      Xiaomi: t.raw("supportedDevices.Others.Xiaomi"),
      Motorola: t.raw("supportedDevices.Others.Motorola"),
      OnePlus: t.raw("supportedDevices.Others.OnePlus"),
      Vivo: t.raw("supportedDevices.Others.Vivo"),
      Nokia: t.raw("supportedDevices.Others.Nokia"),
      Others: t.raw("supportedDevices.Others.Others"),
    },
  };

  const tabs: (keyof SupportedDevices)[] = [
    "Apple",
    "Samsung",
    "Google",
    "Huawei",
    "Oppo",
    "Sony",
    "Others",
  ];

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  const warningNotes = {
    Apple: t.raw("warningNotes.Apple"),
    Samsung: t.raw("warningNotes.Samsung"),
    Google: t.raw("warningNotes.Google"),
  };

  return (
    <>
      <style>
        {`
          .custom-scroll::-webkit-scrollbar {
            display: none;
          }
          .custom-scroll {
            scrollbar-width: none;
            overflow-y: auto;
            -ms-overflow-style: none;
          }
        `}
      </style>
      <div
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-2 sm:p-4"
        onClick={handleBackdropClick}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div
          className="bg-white rounded-2xl max-w-5xl w-full max-h-[80vh] shadow-2xl border-t-4 border-b-4 border-red-500 flex flex-col" // Added flex flex-col and max-h-[80vh] here
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-4 sm:p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
            <h2
              id="modal-title"
              className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-800"
            >
              {t("header.title")}
            </h2>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition focus:outline-none focus:ring-2 focus:ring-sky-500"
              aria-label={t("header.closeAriaLabel")}
            >
              <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-600" />
            </button>
          </div>
          {/* Content - now scrollable */}
          <div className="flex-1 overflow-y-auto custom-scroll">
            {" "}
            {/* This div now handles scrolling */}
            <div className="p-4 sm:p-6">
              {" "}
              {/* Original padding for content */}
              {/* Warning Section */}
              <div className="mb-6 sm:mb-8 bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-md flex items-start">
                <AlertTriangle
                  className="w-5 h-5 text-yellow-600 mr-2 flex-shrink-0 mt-1"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-yellow-800 mb-2">
                    {t("warningSection.title")}
                  </h3>
                  <p className="text-gray-700 text-sm text-justify">
                    {t.rich("warningSection.description", {
                      strong: (chunks) => <strong>{chunks}</strong>,
                    })}
                  </p>
                  <ul className="list-disc pl-5 mt-2 text-gray-700 text-sm text-justify">
                    {t
                      .raw("warningSection.list")
                      .map((item: string, index: number) => (
                        <li key={index}>{item}</li>
                      ))}
                  </ul>
                  <p className="mt-2 text-gray-700 text-sm text-justify">
                    {t("warningSection.contactNote")}
                  </p>
                </div>
              </div>
              {/* Method 1: Quick Lookup */}
              <div className="mb-6 sm:mb-8">
                <h3 className="text-lg sm:text-xl font-semibold text-[#2FC1FF] mb-3 sm:mb-4 text-center">
                  {t("method1.title")}
                </h3>
                {/* Tabs */}
                <div className="flex flex-wrap justify-center border-b border-gray-200 mb-3 sm:mb-4 gap-1">
                  {tabs.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveTab(tab)}
                      className={`px-3 py-2 text-xs sm:text-sm font-medium flex-1 text-center sm:flex-initial transition-colors ${
                        activeTab === tab
                          ? "border-b-2 border-[#2FC1FF] text-[#2FC1FF] bg-blue-50"
                          : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
                      } focus:outline-none focus:ring-2 focus:ring-sky-500 rounded-t-md`}
                      aria-label={`Select ${tab} devices tab`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                {/* Tab Content */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="text-gray-600">
                    {Object.entries(supportedDevices[activeTab]).map(
                      ([category, items]) => (
                        <div key={category} className="mb-4">
                          <h4 className="text-base sm:text-lg font-medium text-gray-700 mb-2">
                            {category}
                          </h4>
                          <ul className="list-disc pl-5 space-y-1 text-sm sm:text-base text-justify">
                            {items.map((item: string, index: number) => (
                              <li key={index}>{item}</li>
                            ))}
                          </ul>
                        </div>
                      )
                    )}
                    {/* Warning notes for specific brands */}
                    {warningNotes[activeTab as keyof typeof warningNotes] && (
                      <div className="mt-4 bg-red-50 p-3 rounded border border-red-200">
                        <p className="text-sm">
                          <strong className="text-red-600">
                            {t("warningNotes.label")}
                          </strong>{" "}
                          {t("warningNotes.description", { brand: activeTab })}
                        </p>
                        <ul className="list-disc pl-5 text-sm mt-2 space-y-1">
                          {warningNotes[
                            activeTab as keyof typeof warningNotes
                          ].map((note: string, index: number) => (
                            <li key={index}>{note}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
              {/* Method 2: Check on Device */}
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-semibold text-[#2FC1FF] mb-3 sm:mb-4 text-start">
                  {t("method2.title")}
                </h3>
                <p className="text-gray-700 text-sm text-justify mb-4">
                  {t.rich("method2.description", {
                    a: (chunks) => (
                      <a
                        href="/huong-dan"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-semibold mx-1"
                      >
                        {chunks}
                      </a>
                    ),
                  })}
                </p>
              </div>
              {/* Physical SIM Alternative */}
              <div className="text-center bg-blue-50 p-4 rounded-lg">
                <h3 className="text-lg font-bold text-[#2FC1FF] mb-2">
                  {t("physicalSim.title")}
                </h3>
                <p className="text-sm text-[#272727]">
                  {t.rich("physicalSim.description", {
                    a: (chunks) => (
                      <a
                        href="#"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-semibold"
                      >
                        {chunks}
                      </a>
                    ),
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ESimSupportModal;
