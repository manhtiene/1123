import type { Metadata } from "next";
import type React from "react";

import { AdminPageProvider } from "@/features/admin/contexts/AdminPageContext";
import { SidebarProvider } from "@/features/admin/contexts/SidebarContext";
import "@/shared/styles/globals.css";
import "suneditor/dist/css/suneditor.min.css";

import { AdminClientWrapper } from "@/shared/components/AdminClientWrapper";
import QueryProvider from "@/shared/components/QueryProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  title: "W Four Tech Admin",
  description: "Admin Dashboard",
};

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className="h-full">
      <body className="h-full">
        <AdminClientWrapper>
          <QueryProvider>
            <SidebarProvider>
              <AdminPageProvider>
                <div className="h-screen flex flex-col overflow-hidden">
                  {children}
                </div>
                <ToastContainer />
              </AdminPageProvider>
            </SidebarProvider>
          </QueryProvider>
        </AdminClientWrapper>
      </body>
    </html>
  );
}
