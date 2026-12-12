import BackToTop from "@/features/BackToTop";
import Footer from "@/features/client/home/components/Footer";
import NavigationMenu from "@/features/client/home/navigation/components/NavigationMenu";
import { ProductFilterProvider } from "@/features/client/product/contexts/ProductFilterContext";
import FloatingButtons from "@/features/FloatingActionButton";
import QueryProvider from "@/shared/components/QueryProvider";
import { NextIntlClientProvider } from "next-intl";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import type React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { hasLocale, routing } from "../../language/i18n/routing";
import "../../shared/styles/globals.css";

export async function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const headerStore = await headers();
  const encoded = headerStore.get("x-internal-auth-context");

  if (encoded) {
    try {
    } catch {}
  }

  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = (await import(`../../language/messages/${locale}.json`))
    .default;

  return (
    <html lang={locale}>
      <head>
        <title>{messages.meta.title}</title>
        <meta name="description" content={messages.meta.description} />
        <meta name="keywords" content={messages.meta.keywords} />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#5bc0eb" />
        <link rel="icon" href="/YhIBoUS0.ico" />
        <link rel="apple-touch-icon" href="/simhubglobal.com.jpg" />

        {/* Open Graph */}
        <meta property="og:title" content={messages.meta.title} />
        <meta property="og:description" content={messages.meta.description} />
        <meta property="og:url" content="https://simhubglobal.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/simhubglobal.com.jpg" />

        {/* fb*/}
        <meta property="og:type" content="website" />
        <meta property="og:title" content={messages.meta.title} />
        <meta property="og:description" content={messages.meta.description} />
        <meta property="og:image" content="/simhubglobal.com.jpg" />
        <meta
          property="og:url"
          content="https://www.facebook.com/simhubglobal/"
        />
        <meta property="og:site_name" content="SimHub Global" />
      </head>
      <body>
        <QueryProvider>
          <NextIntlClientProvider locale={locale} messages={messages}>
            <ProductFilterProvider>
              <NavigationMenu />
              <main>{children}</main>
              <FloatingButtons />
              <BackToTop />
              <Footer />
              <ToastContainer position="top-right" autoClose={3000} />
            </ProductFilterProvider>
          </NextIntlClientProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
