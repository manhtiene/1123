// about.tsx
"use client";
import Head from "next/head";
import Image from "next/image";
import { ArrowRight, Award, ClipboardCheck, HandCoins, Link } from "lucide-react";
import { useTranslations } from "next-intl";

const About = () => {
  const t = useTranslations("About");

  return (
    <>
      <Head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{t("title")}</title>
        <Link
          href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap"
        />
      </Head>
      <div className="relative bg-white overflow-x-hidden font-inter">
        {/* Main background full screen image */}
        <Image
          alt={t("images.background_alt")}
          className="fixed top-0 left-0 w-full h-full object-cover opacity-15 pointer-events-none select-none -z-10"
          src="https://storage.googleapis.com/a1aa/image/00d8ec9b-acb6-4b71-d24f-b29357950b5a.jpg"
          fill
          priority
          sizes="100vw"
        />
        {/* Content container */}
        <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-12 gap-8 relative z-10 items-center">
          {/* Text content */}
          <div className="md:col-span-4 flex flex-col justify-center order-1 md:order-1 text-center md:text-left ipad:text-center">
            <p className="font-gv italic text-lg text-gray-700 mb-1">
              {t("intro")}
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-red-600 text-shadow-red leading-tight">
              {t("title")}
            </h2>
            <input
              aria-label="Input field"
              className="mt-6 border border-gray-300 bg-gray-100 h-12 px-4 w-full max-w-lg mx-auto md:mx-0 ipad:mx-auto"
              type="text"
            />
            <button
              className="mt-6 inline-flex items-center gap-2 bg-red-600 text-white rounded-full px-6 py-2 border-2 border-red-600 hover:bg-white hover:text-red-600 transition-colors duration-300 max-w-max mx-auto md:mx-0 ipad:mx-auto"
              data-testid="view-details-btn"
              aria-label={t("view_details")}
            >
              {t("view_details")}
              <ArrowRight className="text-green-500 w-5 h-5" />
            </button>
          </div>
          {/* Images */}
          <div className="md:col-span-8 flex flex-col md:flex-row order-2 md:order-2 justify-center items-center ipad:flex-row">
            <div className="flex flex-col gap-4 w-full max-w-md">
              <Image
                alt={t("images.milk_tea_alt")}
                className="rounded-3xl object-cover w-full"
                src="/img/sp2.webp"
                width={600}
                height={400}
                sizes="(max-width: 768px) 100vw, 600px"
                loading="lazy"
              />
            </div>
            <div className="w-full max-w-xs">
              <Image
                alt={t("images.tea_package_alt")}
                className="rounded-3xl object-cover w-full"
                src="/img/sp1.webp"
                width={400}
                height={400}
                sizes="(max-width: 768px) 100vw, 400px"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        {/* Feature cards */}
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col sm:flex-row justify-center gap-8 relative z-10 ipad:flex-row">
          <div className="flex items-center gap-6 bg-white rounded-full shadow-lg px-6 py-5 max-w-sm w-full">
            <div className="flex items-center justify-center bg-red-600 rounded-full w-14 h-14 flex-shrink-0">
              <Award className="text-white w-6 h-6" aria-hidden="true" />
            </div>
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-gray-900 leading-tight">
                {t("features.quality.title")}
              </p>
              <p className="text-gray-500 leading-tight mt-1">
                {t("features.quality.description")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 bg-white rounded-full shadow-lg px-6 py-5 max-w-sm w-full">
            <div className="flex items-center justify-center bg-red-600 rounded-full w-14 h-14 flex-shrink-0">
              <ClipboardCheck className="text-white w-6 h-6" aria-hidden="true" />
            </div>
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-gray-900 leading-tight">
                {t("features.safety.title")}
              </p>
              <p className="text-gray-500 leading-tight mt-1">
                {t("features.safety.description")}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6 bg-white rounded-full shadow-lg px-6 py-5 max-w-sm w-full text-center ipad:text-center">
            <div className="flex items-center justify-center bg-red-600 rounded-full w-14 h-14 flex-shrink-0">
              <HandCoins className="text-white w-6 h-6" aria-hidden="true" />
            </div>
            <div className="text-xs sm:text-sm">
              <p className="font-bold text-gray-900 leading-tight">
                {t("features.price.title")}
              </p>
              <p className="text-gray-500 leading-tight mt-1">
                {t("features.price.description")}
              </p>
            </div>
          </div>
        </div>
      </div>
      <style jsx global>{`
        body {
          margin: 0;
          padding: 0;
          overflow-x: hidden;
        }
        .font-inter {
          font-family: "Inter", sans-serif;
        }
        .font-gv {
          font-family: "Great Vibes", cursive;
        }
        .text-shadow-red {
          text-shadow: 2px 2px 2px #b30000;
        }
        @media (min-width: 768px) and (max-width: 1024px) {
          .ipad\\:text-center {
            text-align: center;
          }
          .ipad\\:mx-auto {
            margin-left: auto;
            margin-right: auto;
          }
          .ipad\\:flex-row {
            flex-direction: row;
          }
          .md\\:col-span-4 {
            grid-column: span 12 / span 12;
          }
          .md\\:col-span-8 {
            grid-column: span 12 / span 12;
          }
          .md\\:text-left {
            text-align: center;
          }
          .md\\:flex-row {
            flex-direction: row;
          }
          .md\\:order-1 {
            order: 1;
          }
          .md\\:order-2 {
            order: 2;
          }
        }
      `}</style>
    </>
  );
};

export default About;