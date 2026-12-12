// fix UI 21/11/2025
"use client";

import { fetchWithAuth } from "@/shared/lib/fetcher";
import { LogOut, Menu, X } from "lucide-react";
import Image from "next/image";
import { useSidebar } from "../contexts/SidebarContext";

const AdminHeader = () => {
  const { isSidebarOpen, isMobileMenuOpen, toggleMobileMenu, isMobile } =
    useSidebar();

  return (
    <div className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-[20] shadow-sm">
      <div className="flex items-center justify-between px-4 sm:px-6 py-3 h-16">
        {isMobile && (
          <button
            onClick={toggleMobileMenu}
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-md transition-colors"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        )}

        <div className="flex items-center relative z-[10]">
          {(isSidebarOpen && !isMobile) || isMobile ? (
            <Image
              src="/img/logow.jpeg"
              alt="W FOUR TECH"
              width={isMobile ? 180 : 220}
              height={40}
              className="h-auto max-w-[180px] sm:max-w-[220px] relative z-[10001]"
            />
          ) : (
            <div className="w-10 h-10 flex items-center justify-center relative z-[10001]">
              <span className="text-red-600 font-bold text-xl">W</span>
            </div>
          )}
        </div>

        <div className="flex items-center">
          <button
            onClick={async () => {
              try {
                const res = await fetchWithAuth(
                  `${process.env.NEXT_PUBLIC_API_URL}/auth/logout`,
                  {
                    method: "POST",
                    headers: {
                      "Content-Type": "application/json",
                    },
                    credentials: "include",
                  }
                );
                if (res.ok) {
                  window.location.href = "/";
                } else {
                  console.error("Logout failed");
                }
              } catch (err) {
                console.error("Logout error:", err);
              }
            }}
            className="flex items-center gap-2 px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 text-gray-800 rounded"
          >
            <LogOut className="w-4 h-4" />
            Đăng xuất
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminHeader;
