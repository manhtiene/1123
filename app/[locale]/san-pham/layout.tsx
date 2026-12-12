
//layout
"use client";

import Sidebar from "@/features/client/product/components/productList/SideBar";
import { ProductFilterProvider } from "@/features/client/product/contexts/ProductFilterContext";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function ProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const t = useTranslations("ProductLayout");
  const pathname = usePathname();
  // Hỗ trợ cả /vi/san-pham và /en/products
  const isRootProductPage =
    pathname === "/vi/san-pham" ||
    pathname === "/en/products" ||
    pathname.endsWith("/san-pham") ||
    pathname.endsWith("/products");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Debug để kiểm tra
  console.log("pathname:", pathname);
  console.log("isRootProductPage:", isRootProductPage);

  if (!isRootProductPage) {
    return <>{children}</>;
  }

  return (
    <ProductFilterProvider>
      <div className="container mx-auto flex min-h-screen items-center justify-center bg-gray-50">
        <div className="flex w-full bg-white shadow-lg rounded-lg overflow-hidden min-h-screen">
          {/* Sidebar cho màn hình lớn */}
          <aside className="hidden lg:block w-64 border-r p-2 bg-white">
            <Sidebar />
          </aside>
          {/* Nội dung chính */}
          <main className="flex-1 p-2">
            {/* Nút mở Sidebar trên màn hình nhỏ */}
            <div className="lg:hidden flex justify-end mb-4">
              <button
                onClick={() => {
                  console.log("Opening sidebar");
                  setIsSidebarOpen(true);
                }}
                className="bg-cyan-500 text-white px-4 py-2 rounded"
              >
                {t("categories")}
              </button>
            </div>
            {children}
          </main>
        </div>
        {/* Sidebar trượt cho màn hình nhỏ */}
        {isSidebarOpen && (
          <>
            <div
              className="fixed inset-0 bg-black bg-opacity-50 z-40"
              onClick={() => setIsSidebarOpen(false)}
            />
            <aside
              className="fixed top-0 left-0 w-64 h-full bg-white shadow-lg transform transition-transform duration-300 z-50"
              style={{
                transform: isSidebarOpen
                  ? "translateX(0)"
                  : "translateX(-100%)",
              }}
            >
              <Sidebar onClose={() => setIsSidebarOpen(false)} />
            </aside>
          </>
        )}
      </div>
      
    </ProductFilterProvider>
  );
}