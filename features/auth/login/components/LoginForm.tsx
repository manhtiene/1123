// auth/login/Login.tsx
"use client";

import { fetchWithAuth } from "@/shared/lib/fetcher";
import { useTranslations } from "next-intl";
import Link from "next/link";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useLogin } from "../hooks/useLogin";

const LoginForm: React.FC = () => {
  const t = useTranslations("LoginPage");
  const router = useRouter();
  const { mutate: login, isLoading } = useLogin();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      await login({ email, password });

      // Gọi API /api/me để lấy thông tin user
      const res = await fetchWithAuth("/api/me", { credentials: "include" });

      if (res.ok) {
        const data = await res.json();
        const roles: string[] = data.roles || [];

        if (roles.includes("user")) {
          router.push("/");
        } else {
          router.push("/wfourtech");
        }
      } else {
        router.push("/");
      }
    } catch (error) {
      router.push("/");
    }
  };

  return (
    <div className="bg-gray-50 font-sans min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-100 py-3 px-4 sm:px-6 md:px-8 text-sm">
        <nav className="max-w-7xl mx-auto flex flex-wrap gap-1 text-xs sm:text-sm">
          <Link href="/">
            <span className="text-[#a9b02f]">{t("breadcrumb.home")}</span>
          </Link>
          {/* <span>/</span>
          <span className="text-[#a9b02f]">{t('breadcrumb.account')}</span> */}
          <span>/</span>
          <span className="text-gray-400">{t("breadcrumb.login")}</span>
        </nav>
      </div>

      {/* Main content */}
      <main className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8 mt-6 bg-white rounded-lg">
        <h1 className="text-lg sm:text-xl font-semibold mb-3">{t("title")}</h1>
        <p className="text-xs sm:text-sm mb-6 text-[#a9b02f]">
          {/* {t('register_prompt')}{' '}
          <a href="/tai-khoan/dang-ky" className="underline">
            {t('register_link')}
          </a> */}
        </p>

        {/* Login form */}
        <form className="max-w-xl mx-auto" onSubmit={handleSubmit}>
          <label
            htmlFor="email"
            className="block text-[10px] sm:text-xs font-semibold text-yellow-700 mb-1"
          >
            {t("form.email_label")} <span className="text-red-600">*</span>
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("form.email_placeholder")}
            required
            className="w-full border border-gray-300 rounded px-2 py-2 mb-4 text-gray-500 placeholder-gray-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <label
            htmlFor="password"
            className="block text-[10px] sm:text-xs font-semibold text-yellow-700 mb-1"
          >
            {t("form.password_label")} <span className="text-red-600">*</span>
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t("form.password_placeholder")}
            required
            className="w-full border border-gray-300 rounded px-2 py-2 mb-1 text-gray-500 placeholder-gray-400 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
          />

          <p className="text-[9px] sm:text-xs mb-6">
            {/* {t('forgot_password_prompt')}{' '}
            <a href="/tai-khoan/dang-ky" className="text-blue-600 hover:underline">
              {t('forgot_password_link')}
            </a> */}
          </p>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-md py-2 sm:py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium text-sm sm:text-base transition-colors"
          >
            {t("form.submit")}
          </button>
        </form>
      </main>
    </div>
  );
};

export default LoginForm;
