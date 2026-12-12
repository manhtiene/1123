"use client";

import { useTranslations } from "next-intl";

const Footer = () => {
  const t = useTranslations("footer");

  return (
    <>
      <style jsx global>{`
        html,
        body {
          height: 100%;
          margin: 0;
        }
        body {
          display: flex;
          flex-direction: column;
          min-height: 100vh;
        }
        main {
          flex: 1 0 auto;
        }
        footer {
          flex-shrink: 0;
        }
      `}</style>
      <footer className="bg-gray-800 text-white py-6 sm:py-8 px-4">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Contact Information */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-4">
                {t("contact.title")}
              </h3>
              <ul className="space-y-2 text-sm sm:text-base text-gray-300">
                <li>{t("contact.address")}</li>
                <li>
                  {t("contact.hotline")}:{" "}
                  <a
                    href="tel:0344535812"
                    className="text-purple-400 hover:underline"
                    aria-label={t("contact.hotline_number_1")}
                  >
                    {t("contact.hotline_number_1")}
                  </a>{" "}
                  -{" "}
                  <a
                    href="tel:0981633016"
                    className="text-purple-400 hover:underline"
                    aria-label={t("contact.hotline_number_2")}
                  >
                    {t("contact.hotline_number_2")}
                  </a>
                </li>
                <li>
                  {t("contact.email")}:{" "}
                  <a
                    href="mailto:simhubglobal2022@gmail.com"
                    className="text-purple-400 hover:underline"
                    aria-label={t("contact.email_address")}
                  >
                    {t("contact.email_address")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Website Categories */}
            <div>
              <h3 className="text-base sm:text-lg font-bold mb-4">
                {t("categories.title")}
              </h3>
              <ul className="space-y-2 text-sm sm:text-base">
                <li>
                  <a href="#" className="text-gray-300 hover:text-white">
                    {t("categories.asia")}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white">
                    {t("categories.europe")}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white">
                    {t("categories.america")}
                  </a>
                </li>
                <li>
                  <a href="#" className="text-gray-300 hover:text-white">
                    {t("categories.australia_africa")}
                  </a>
                </li>
              </ul>
            </div>

            {/* Payment Methods */}
            <div className="flex md:col-span-2 lg:col-span-1 md:justify-center">
              <div>
                <h3 className="text-base sm:text-lg font-bold mb-4 text-center md:text-left">
                  {t("payment_connect.title")}
                </h3>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-3 items-center">
                  <img
                    src="/img/cod.png"
                    alt={t("payment_connect.cod_alt")}
                    className="h-10"
                    loading="lazy"
                    width={40}
                    height={40}
                  />
                  <img
                    src="/img/bank.png"
                    alt={t("payment_connect.bank_alt")}
                    className="h-10 object-contain"
                    loading="lazy"
                    width={40}
                    height={40}
                  />
                  <a
                    href="https://www.facebook.com/simhubglobal/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("payment_connect.facebook_alt")}
                  >
                    <img
                      src="/img/Facebook_Logo_(2019).png"
                      alt={t("payment_connect.facebook_alt")}
                      className="h-10 w-10 hover:opacity-80 transition"
                      loading="lazy"
                      width={40}
                      height={40}
                    />
                  </a>
                  <a
                    href="https://zalo.me/0344535812"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={t("payment_connect.zalo_alt")}
                  >
                    <img
                      src="/img/zalo-icon.png"
                      alt={t("payment_connect.zalo_alt")}
                      className="h-10 w-10 hover:opacity-80 transition"
                      loading="lazy"
                      width={40}
                      height={40}
                    />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-6 sm:mt-8 pt-4 sm:pt-6 text-center text-gray-400 text-xs sm:text-sm">
            <p className="text-center text-sm text-white/80">
              © 2025{" "}
              <span className="text-[#1ca0e2] font-semibold">
                SIMHUB GLOBAL{" "}
              </span>
              . Designed by{" "}
              <a
                href="https://wfourtech.vn"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#ef4444] font-semibold hover:underline"
              >
                W-Four Tech
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
