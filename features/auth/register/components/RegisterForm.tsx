"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import { useRegister } from "../hooks/useRegister";

const RegisterForm = () => {
  const t = useTranslations("Register");

  const { register, error } = useRegister();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  return (
    <div className="bg-white min-h-screen">
      <nav className=" text-[13px] px-4 sm:px-6 py-2">
        <div className="container mx-auto">
          <ul className="flex flex-wrap gap-x-1 text-[#b5b5b5] text-xs sm:text-sm">
            <li>
              <a href="#" className="text-[#b5b52f] hover:underline">
                {t("breadcrumb.home")}
              </a>
              <span className="mx-1">/</span>
            </li>
            <li>
              <a href="#" className="text-[#b5b52f] hover:underline">
                {t("breadcrumb.account")}
              </a>
              <span className="mx-1">/</span>
            </li>
            <li className="text-[#b5b5b5]">{t("breadcrumb.register")}</li>
          </ul>
        </div>
      </nav>

      <main className="container mx-auto px-4 sm:px-6 py-8 sm:py-10">
        <section
          className="bg-white rounded-lg p-6 sm:p-8 max-w-4xl mx-auto"
          aria-label={t("aria.section")}
        >
          <h1 className="text-[18px] sm:text-[20px] font-semibold mb-2">
            {t("title")}
          </h1>
          <p className="text-[#b5b52f] text-xs sm:text-sm mb-6 sm:mb-8">
            {t("login_prompt")}{" "}
            <a href="/tai-khoan/dang-nhap" className="underline">
              {t("login_link")}
            </a>
          </p>

          <form
            className="max-w-xl mx-auto"
            aria-label={t("aria.form")}
            onSubmit={(e) => {
              e.preventDefault();
              register(formData);
            }}
          >
            <h2 className="text-[#b5b52f] font-semibold text-center mb-6 text-xs sm:text-sm">
              {t("form.title")}
            </h2>

            {[
              {
                id: "ho",
                label: t("form.last_name_label"),
                type: "text",
                placeholder: t("form.last_name_placeholder"),
              },
              {
                id: "ten",
                label: t("form.first_name_label"),
                type: "text",
                placeholder: t("form.first_name_placeholder"),
              },
              {
                id: "sdt",
                label: t("form.phone_label"),
                type: "tel",
                placeholder: t("form.phone_placeholder"),
              },
              {
                id: "email",
                label: t("form.email_label"),
                type: "email",
                placeholder: t("form.email_placeholder"),
              },
              {
                id: "matkhau",
                label: t("form.password_label"),
                type: "password",
                placeholder: t("form.password_placeholder"),
              },
            ].map(({ id, label, type, placeholder }) => {
              if (id === "email") {
                return (
                  <div key={id} className="mb-4">
                    <label
                      htmlFor={id}
                      className="block text-[11px] sm:text-[13px] font-semibold text-[#b5b52f] mb-1"
                    >
                      <span className="text-red-700 text-[9px] sm:text-[10px] align-top">
                        *
                      </span>{" "}
                      {label}
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder={t("form.email_placeholder")}
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          email: e.target.value,
                        }))
                      }
                      className="w-full border border-gray-300 rounded px-2 sm:px-3 py-2 text-xs sm:text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#b5b52f]"
                    />
                  </div>
                );
              }
              if (id === "matkhau") {
                return (
                  <div key={id} className="mb-4">
                    <label
                      htmlFor={id}
                      className="block text-[11px] sm:text-[13px] font-semibold text-[#b5b52f] mb-1"
                    >
                      <span className="text-red-700 text-[9px] sm:text-[10px] align-top">
                        *
                      </span>{" "}
                      {label}
                    </label>
                    <input
                      id="matkhau"
                      name="matkhau"
                      type="password"
                      placeholder={t("form.password_placeholder")}
                      value={formData.password}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          password: e.target.value,
                        }))
                      }
                      className="w-full border border-gray-300 rounded px-2 sm:px-3 py-2 text-xs sm:text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#b5b52f]"
                    />
                  </div>
                );
              }
              return (
                <div key={id} className="mb-4">
                  <label
                    htmlFor={id}
                    className="block text-[11px] sm:text-[13px] font-semibold text-[#b5b52f] mb-1"
                  >
                    <span className="text-red-700 text-[9px] sm:text-[10px] align-top">
                      *
                    </span>{" "}
                    {label}
                  </label>
                  <input
                    id={id}
                    name={id}
                    type={type}
                    placeholder={placeholder}
                    className="w-full border border-gray-300 rounded px-2 sm:px-3 py-2 text-xs sm:text-sm placeholder:text-gray-400 focus:outline-none focus:ring-1 focus:ring-[#b5b52f]"
                  />
                </div>
              );
            })}

            <button
              type="submit"
              className="w-full bg-yellow-500 text-white font-normal text-sm sm:text-base rounded-md py-3 hover:bg-yellow-600 transition-colors"
            >
              {t("form.submit")}
            </button>
            {error && (
              <p className="text-red-500 text-xs mt-2 text-center">{error}</p>
            )}
          </form>
        </section>
      </main>
    </div>
  );
};

export default RegisterForm;
