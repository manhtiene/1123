// frontend/app/[locale]/huong-dan/page.tsx
"use client";

import { useTranslations } from "next-intl";
import Head from "next/head";
import Image from "next/image";
import Link from "next/link";

export default function ESimGuide() {
  const t = useTranslations("ESimGuide");

  return (
    <>
      <Head>
        <title>{t("title")}</title>
        <meta name="description" content={t("meta.description")} />
        <meta name="keywords" content={t("meta.keywords")} />
        <meta name="robots" content="index, follow" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <article
        className="container mx-auto px-4 py-8 sm:px-6 lg:px-8"
        role="main"
      >
        <div className="max-w-6xl mx-auto">
          <section className="bg-white p-6 rounded-lg shadow-md">
            <h1 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-gray-800">
              {t("header")}
            </h1>

            <h2 className="text-2xl sm:text-3xl font-semibold text-cyan-400 mb-4">
              {t("ios.section_title")}
            </h2>

            <h3 className="text-xl sm:text-2xl font-semibold mb-2">
              {t("ios.step1.title")}
            </h3>
            <p className="mb-4 text-justify text-gray-700">
              <span className="text-red-600 font-semibold">
                {t("ios.step1.warning")}
              </span>{" "}
              {t("ios.step1.description")}
            </p>
            <ul className="list-disc pl-6 mb-4 text-justify text-gray-700">
              <li>
                {t("ios.step1.instructions.step1")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step1.instructions.settings_path")}
                </span>
              </li>
              <li>
                {t("ios.step1.instructions.step2")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step1.instructions.model_name")}
                </span>{" "}
                {t("ios.step1.instructions.step2_part2")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step1.instructions.above")}
                </span>
              </li>
              <li>
                {t("ios.step1.instructions.step3")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step1.instructions.carrier_lock")}
                </span>
                {t("ios.step1.instructions.step3_part2")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step1.instructions.no_sim_restrictions")}
                </span>
                {t("ios.step1.instructions.step3_part3")}
              </li>
            </ul>
            <div className="mb-6">
              <Image
                src="/img/b1-ktra-may-lock.png"
                alt={t("ios.step1.image_alt")}
                width={1080}
                height={720}
                priority
                className="w-full h-auto rounded-lg"
              />
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold mb-2">
              {t("ios.step2.title")}
            </h3>
            <ul className="list-disc pl-6 mb-4 text-justify text-gray-700">
              <li>
                {t("ios.step2.instructions.step1")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step2.instructions.cellular_path")}
                </span>
              </li>
              <li>
                {t("ios.step2.instructions.step2")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step2.instructions.add_esim")}
                </span>{" "}
                {t("ios.step2.instructions.step2_part2")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("ios.step2.instructions.add_cellular_plan")}
                </span>
                {t("ios.step2.instructions.step2_part3")}
              </li>
            </ul>
            <div className="mb-6">
              <Image
                src="/img/ios-ktra-co-ho-tro-esim-ko.png"
                alt={t("ios.step2.image_alt")}
                width={1080}
                height={720}
                className="w-full h-auto rounded-lg"
              />
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-cyan-400 mb-4">
              {t("ios.no_esim.title")}
            </h3>
            <p className="mb-4 text-justify text-gray-700">
              {t("ios.no_esim.description")}{" "}
              <Link href="/san-pham" className="text-cyan-400 hover:underline">
                {t("ios.no_esim.link_text")}
              </Link>{" "}
              {t("ios.no_esim.description_part2")}
            </p>

            <hr className="my-6 border-gray-300" />

            <h2 className="text-2xl sm:text-3xl font-semibold text-cyan-400 mb-4">
              {t("android.section_title")}
            </h2>
            <ul className="list-disc pl-6 mb-4 text-justify text-gray-700">
              <li>
                <span className="text-red-600 font-semibold">
                  {t("android.step1.label")}
                </span>
                : {t("android.step1.instructions.step1")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("android.step1.instructions.connections_path")}
                </span>
              </li>
              <li>
                <span className="text-red-600 font-semibold">
                  {t("android.step2.label")}
                </span>
                : {t("android.step2.instructions.step1")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("android.step2.instructions.sim_manager")}
                </span>
                {t("android.step2.instructions.step1_part2")}{" "}
                <span className="text-red-600 font-semibold">
                  {t("android.step2.instructions.add_mobile_plan")}
                </span>
                {t("android.step2.instructions.step1_part3")}
              </li>
            </ul>
            <div className="mb-6">
              <Image
                src="/img/android-ktra-co-ho-tro-esim.png"
                alt={t("android.image_alt")}
                width={1080}
                height={720}
                className="w-full h-auto rounded-lg"
              />
            </div>

            <h3 className="text-xl sm:text-2xl font-semibold text-cyan-400 mb-4">
              {t("android.no_esim.title")}
            </h3>
            <p className="text-justify text-gray-700">
              {t("android.no_esim.description")}{" "}
              <Link href="/san-pham" className="text-cyan-400 hover:underline">
                {t("android.no_esim.link_text")}
              </Link>{" "}
              {t("android.no_esim.description_part2")}
            </p>
          </section>
        </div>
      </article>
    </>
  );
}
