"use client";

import { useTranslations } from "next-intl";
import Image from "next/image";
import type React from "react";
import { memo, useCallback, useEffect, useState } from "react";
import {
  FaArrowRight,
  FaBullhorn,
  FaCheck,
  FaCode,
  FaHandshake,
  FaNetworkWired,
  FaTimes,
} from "react-icons/fa";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

interface PartnershipProgram {
  id: string;
  icon: React.ComponentType<{ className?: string }>;
  titleKey: string;
  descriptionKey: string;
  image: string;
}

const PartnershipPage: React.FC = () => {
  const t = useTranslations("partnership");
  const [activeModal, setActiveModal] = useState<string | null>(null);

  // Accessibility: Set document title for screen readers and SEO
  useEffect(() => {
    document.title = t("hero.title") || "Hợp tác cùng chúng tôi";
  }, [t]);

  // Performance: Cleanup body overflow on modal close
  useEffect(() => {
    return () => {
      document.body.style.overflow = "unset";
    };
  }, []);

  const partnershipPrograms: PartnershipProgram[] = [
    {
      id: "apiIntegration",
      icon: FaCode,
      titleKey: "programs.apiIntegration.title",
      descriptionKey: "programs.apiIntegration.description",
      image: "/img/09-1.webp",
    },
    {
      id: "marketing",
      icon: FaBullhorn,
      titleKey: "programs.marketing.title",
      descriptionKey: "programs.marketing.description",
      image: "/img/09-1.webp",
    },
    {
      id: "distribution",
      icon: FaHandshake,
      titleKey: "programs.distribution.title",
      descriptionKey: "programs.distribution.description",
      image: "/img/09-1-2.webp",
    },
    {
      id: "telecom",
      icon: FaNetworkWired,
      titleKey: "programs.telecom.title",
      descriptionKey: "programs.telecom.description",
      image: "/img/09-1-3.webp",
    },
  ];

  const openModal = useCallback((programId: string) => {
    setActiveModal(programId);
    document.body.style.overflow = "hidden";
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
    document.body.style.overflow = "unset";
  }, []);

  const handleZaloRedirect = useCallback(() => {
    window.open("https://zalo.me/0344535812", "_blank");
  }, []);

  const MainContactSection = memo(
    ({ className = "" }: { className?: string }) => (
      <div className={`space-y-6 ${className}`}>
        <button
          onClick={handleZaloRedirect}
          className="relative bg-gradient-to-r from-cyan-500 to-cyan-700 text-white px-8 py-3 rounded-full font-semibold hover:from-cyan-600 hover:to-cyan-800 transition-all duration-200 flex items-center space-x-2"
          aria-label={t("contact.form.submit") || "Gửi yêu cầu liên hệ"}
        >
          <span>{t("contact.form.submit") || "Gửi yêu cầu liên hệ"}</span>
          <FaArrowRight className="text-sm" />
        </button>
      </div>
    )
  );

  MainContactSection.displayName = "MainContactSection";

  const ModalContactSection = memo(
    ({
      className = "",
      programId,
    }: {
      className?: string;
      programId: string;
    }) => (
      <div className={`space-y-6 ${className}`}>
        <button
          onClick={handleZaloRedirect}
          className="relative bg-gradient-to-r from-cyan-500 to-cyan-700 text-white px-8 py-3 rounded-full font-semibold hover:from-cyan-600 hover:to-cyan-800 transition-all duration-200 flex items-center space-x-2"
          aria-label={t("contact.form.submit") || "Gửi yêu cầu liên hệ"}
        >
          <span>{t("contact.form.submit") || "Gửi yêu cầu liên hệ"}</span>
          <FaArrowRight className="text-sm" />
        </button>
      </div>
    )
  );

  ModalContactSection.displayName = "ModalContactSection";

  return (
    <>
      <section className="bg-gradient-to-r from-cyan-500 to-blue-600 py-20">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
              {t("hero.title") || "Hợp tác cùng chúng tôi"}
            </h1>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              {t("hero.description") ||
                "Tham gia các chương trình hợp tác để phát triển kinh doanh."}
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-800 mb-16">
            {t("programs.title") || "Chương trình hợp tác"}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {partnershipPrograms.map((program) => {
              return (
                <article
                  key={program.id}
                  className="bg-white rounded-3xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 flex flex-col min-h-[340px]"
                >
                  <div className="flex items-center gap-6 mb-6">
                    <Image
                      src={program.image || "/placeholder.svg"}
                      alt={t(program.titleKey) || program.titleKey}
                      width={112}
                      height={112}
                      className="w-28 h-28 object-contain"
                      loading="lazy"
                    />
                    <h3 className="text-xl font-bold text-gray-800">
                      {t(program.titleKey) || program.titleKey}
                    </h3>
                  </div>

                  <p className="text-gray-600 leading-relaxed mb-8 flex-grow">
                    {t(program.descriptionKey) || program.descriptionKey}
                  </p>

                  <button
                    onClick={() => openModal(program.id)}
                    className="flex items-center space-x-2 text-gray-800 font-semibold hover:text-cyan-600 transition-colors duration-200 mt-auto"
                    aria-label={`${
                      t("programs.learnMore") || "Tìm hiểu thêm"
                    } ${t(program.titleKey) || program.titleKey}`}
                  >
                    <span>{t("programs.learnMore") || "Tìm hiểu thêm"}</span>
                    <FaArrowRight className="text-sm" />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-cyan-50 py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 max-w-6xl mx-auto">
            <div className="lg:w-1/3 self-end">
              <Image
                src="/img/hoptac.webp"
                alt={t("contact.imageAlt") || "Hình minh họa hợp tác"}
                width={526}
                height={420}
                className="w-full h-auto"
                loading="lazy"
              />
            </div>

            <div className="lg:w-2/3">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">
                {t("contact.title") || "Liên hệ với chúng tôi"}
              </h2>

              <p className="text-gray-600 mb-8">
                {t("contact.description") ||
                  "Hãy gửi thông tin để chúng tôi liên hệ."}{" "}
                <a
                  href={`mailto:${t("contact.email") || "simhubglobal2022@gmail.com"}`}
                  className="text-cyan-600 font-semibold hover:underline"
                  aria-label={t("contact.emailLabel") || "Gửi email hỗ trợ"}
                >
                  {t("contact.email") || "simhubglobal2022@gmail.com"}
                </a>
              </p>

              <MainContactSection />
            </div>
          </div>
        </div>
      </section>

      {activeModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`modal-title-${activeModal}`}
        >
          <div className="bg-white rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto relative">
            <div className="h-4 bg-gradient-to-r from-cyan-500 to-cyan-700 rounded-t-lg"></div>

            <button
              onClick={closeModal}
              className="absolute top-6 right-6 text-gray-600 hover:text-gray-800 z-10"
              aria-label={t("common.closeModal") || "Đóng cửa sổ"}
            >
              <FaTimes className="text-xl" />
            </button>

            <div className="p-8 md:p-12">
              <h2
                id={`modal-title-${activeModal}`}
                className="text-2xl md:text-3xl font-bold text-gray-800 mb-4"
              >
                {t(`programs.${activeModal}.title`) || activeModal}
              </h2>

              <p className="text-lg font-semibold text-gray-800 mb-2">
                {t(`programs.${activeModal}.modalTitle`) ||
                  "Chi tiết chương trình"}
              </p>

              <p className="text-gray-600 mb-8">
                {t(`programs.${activeModal}.modalDescription`) ||
                  "Mô tả chương trình"}
              </p>

              <div className="mb-8">
                <h3 className="text-xl font-semibold text-cyan-600 mb-4">
                  {t("common.whyPartner") || "Lợi ích khi hợp tác"}
                </h3>
                <ul className="space-y-3">
                  {t
                    .raw(`programs.${activeModal}.benefits`)
                    ?.map((benefit: string, index: number) => (
                      <li key={index} className="flex items-start space-x-3">
                        <FaCheck className="text-green-600 mt-1 flex-shrink-0" />
                        <span className="text-gray-700">{benefit}</span>
                      </li>
                    )) || <li>Không có lợi ích được liệt kê</li>}
                </ul>
              </div>

              <div className="bg-cyan-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {t("contact.title") || "Liên hệ với chúng tôi"}
                </h3>
                <p className="text-gray-600 mb-6">
                  {t("contact.description") ||
                    "Hãy gửi thông tin để chúng tôi liên hệ."}{" "}
                  <a
                    href={`mailto:${
                      t("contact.email") || "simhubglobal2022@gmail.com"
                    }`}
                    className="text-cyan-600 font-semibold hover:underline"
                    aria-label={t("contact.emailLabel") || "Gửi email hỗ trợ"}
                  >
                    {t("contact.email") || "simhubglobal2022@gmail.com"}
                  </a>
                </p>
                <ModalContactSection programId={activeModal} />
              </div>

              <div className="mt-8">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {t("common.otherOptions") || "Các chương trình khác"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {partnershipPrograms
                    .filter((program) => program.id !== activeModal)
                    .map((program) => (
                      <button
                        key={program.id}
                        onClick={() => openModal(program.id)}
                        className="flex items-center space-x-4 p-4 border border-gray-200 rounded-lg hover:border-cyan-300 hover:bg-cyan-50 transition-all duration-200 text-left"
                        aria-label={`${
                          t("programs.learnMore") || "Tìm hiểu thêm"
                        } ${t(program.titleKey) || program.titleKey}`}
                      >
                        <Image
                          src={program.image || "/placeholder.svg"}
                          alt={t(program.titleKey) || program.titleKey}
                          width={56}
                          height={56}
                          className="w-14 h-14 object-contain"
                          loading="lazy"
                        />
                        <div>
                          <h4 className="font-semibold text-gray-800">
                            {t(program.titleKey) || program.titleKey}
                          </h4>
                          <p className="text-sm text-gray-600 line-clamp-2">
                            {t(program.descriptionKey) ||
                              program.descriptionKey}
                          </p>
                        </div>
                      </button>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        role="alert"
      />
    </>
  );
};

export default PartnershipPage;
