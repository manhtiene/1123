//fix UI 21/11/2025
// frontend/features/admin/components/quan-ly-san-pham/ProductList.tsx
"use client";

import {
  useAdminProductDetail,
  useAdminProducts,
  useDeleteAdminProduct,
} from "@/features/admin/hooks/products/useAdminProducts";
import { Eye, ListOrdered, Pencil, Trash2, Filter, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import ProductForm from "./ProductForm";
import ProductVariantList from "./quan-ly-bien-the/ProductVariantList";

/**
 * Quy ước sortBy:
 * - createdAtAsc  : Cũ -> Mới
 * - createdAtDesc : Mới -> Cũ
 * - nameAsc       : Tên A -> Z (client-side)
 * - nameDesc      : Tên Z -> A (client-side)
 *
 * Lưu ý: API chỉ hỗ trợ thời gian, trả về full list → ta sẽ luôn làm sort & paginate ở FE.
 */

const SORT_OPTIONS = [
  { value: "createdAtDesc", label: "Thời gian: Mới → Cũ" },
  { value: "createdAtAsc", label: "Thời gian: Cũ → Mới" },
  { value: "nameAsc", label: "Tên: A → Z" },
  { value: "nameDesc", label: "Tên: Z → A" },
] as const;

// so sánh tên theo chuẩn TV, bỏ dấu, có thứ tự số
function compareName(a?: string, b?: string, dir: "asc" | "desc" = "asc") {
  const sa = (a ?? "").trim();
  const sb = (b ?? "").trim();
  const base = sa.localeCompare(sb, "vi", { sensitivity: "base", numeric: true });
  return dir === "asc" ? base : -base;
}

export default function ProductList() {
  // UI state
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [sortBy, setSortBy] = useState<string>("createdAtDesc");
  const [search, setSearch] = useState(""); // lọc nhanh theo tên (client)

  // Modal state
  const [showForm, setShowForm] = useState(false);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [confirmDeleteCode, setConfirmDeleteCode] = useState<string | null>(null);
  const [viewDetailCode, setViewDetailCode] = useState<string | null>(null);
  const [variantModalCode, setVariantModalCode] = useState<string | null>(null);

  // Data — vẫn gọi hook như cũ (API trả full list)
  // sortBy gửi lên API chỉ để tương thích nếu backend có áp dụng thời gian;
  // nhưng FE vẫn sort lại để luôn đúng.
  const { data, isLoading, isError } = useAdminProducts({
    page: 1,
    limit: 999999, // đảm bảo lấy hết (nếu backend có limit mặc định)
    sortBy: sortBy.startsWith("createdAt") ? sortBy : "createdAtDesc",
  });

  const deleteMutation = useDeleteAdminProduct();

  // Lọc theo tên (client)
  const filtered = useMemo(() => {
    const items = data?.items ?? [];
    if (!search.trim()) return items;
    const s = search.trim().toLowerCase();
    return items.filter((p) => p.name?.vi?.toLowerCase().includes(s));
  }, [data?.items, search]);

  // Sort client-side cho tất cả chế độ (kể cả createdAt để đảm bảo nhất quán)
  const sorted = useMemo(() => {
    const arr = [...filtered];
    switch (sortBy) {
      case "nameAsc":
        arr.sort((a, b) => compareName(a.name?.vi, b.name?.vi, "asc"));
        break;
      case "nameDesc":
        arr.sort((a, b) => compareName(a.name?.vi, b.name?.vi, "desc"));
        break;
      case "createdAtAsc":
        arr.sort((a, b) => {
          const da = new Date((a as any).createdAt ?? 0).getTime();
          const db = new Date((b as any).createdAt ?? 0).getTime();
          return da - db;
        });
        break;
      case "createdAtDesc":
      default:
        arr.sort((a, b) => {
          const da = new Date((a as any).createdAt ?? 0).getTime();
          const db = new Date((b as any).createdAt ?? 0).getTime();
          return db - da;
        });
        break;
    }
    return arr;
  }, [filtered, sortBy]);

  // Pagination client-side
  const totalItems = sorted.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));
  const pageItems = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return sorted.slice(start, start + itemsPerPage);
  }, [sorted, currentPage, itemsPerPage]);

  // Khi đổi sort/search/page-size → về trang 1; và giữ currentPage hợp lệ
  useEffect(() => {
    setCurrentPage(1);
  }, [sortBy, search, itemsPerPage]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  if (isLoading) {
    return (
      <div className="p-3 sm:p-6 lg:p-8">
        <div className="animate-pulse h-6 w-48 bg-gray-200 rounded mb-4" />
        <div className="animate-pulse h-10 w-full bg-gray-100 rounded mb-4" />
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-12 bg-gray-50 rounded border" />
          ))}
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-3 sm:p-6 lg:p-8">
        <p className="text-red-600">Không tải được dữ liệu. Vui lòng thử lại.</p>
      </div>
    );
  }

  return (
    <div className="p-3 sm:p-6 lg:p-8">
      <h2 className="text-lg font-bold mb-4">Danh sách sản phẩm</h2>

      {/* Bộ điều khiển lọc/sắp xếp - Mobile Optimized */}
      <div className="mb-4 flex flex-col gap-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-gray-600 flex-shrink-0" />
            <label className="font-medium text-sm whitespace-nowrap">Sắp xếp:</label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="flex-1 sm:flex-none px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2">
            <label className="font-medium text-sm whitespace-nowrap">Mỗi trang:</label>
            <select
              value={itemsPerPage}
              onChange={(e) => setItemsPerPage(Number(e.target.value))}
              className="flex-1 sm:flex-none px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {[10, 20, 50, 100].map((n) => (
                <option key={n} value={n}>
                  {n}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Tìm nhanh theo tên (VI)…"
            className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent pr-9"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              title="Xoá tìm kiếm"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Desktop View - Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border w-12 text-center">#</th>
              <th className="p-2 border">Code</th>
              <th className="p-2 border">Tên</th>
              <th className="p-2 border">Ảnh</th>
              <th className="p-2 border">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {pageItems.length === 0 ? (
              <tr>
                <td colSpan={5} className="p-4 text-center text-gray-500">
                  Không có sản phẩm nào.
                </td>
              </tr>
            ) : (
              pageItems.map((product, index) => (
                <tr key={product.code} className="hover:bg-gray-50">
                  <td className="p-2 border text-center">
                    {(currentPage - 1) * itemsPerPage + index + 1}
                  </td>
                  <td className="p-2 border font-mono">{product.code}</td>
                  <td className="p-2 border">{product.name?.vi}</td>
                  <td className="p-2 border">
                    <div className="w-12 h-12 flex items-center justify-center overflow-hidden border rounded bg-white mx-auto">
                      <Image
                        src={
                          product.cover?.url?.startsWith("http")
                            ? product.cover.url
                            : `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.cover?.url ?? ""}`
                        }
                        alt={product.name?.vi ?? "product"}
                        width={48}
                        height={48}
                        className="object-contain max-w-full max-h-full"
                        unoptimized
                      />
                    </div>
                  </td>
                  <td className="p-2 border">
                    <div className="flex gap-3 justify-center">
                      <button
                        className="text-blue-500 hover:text-blue-700"
                        onClick={() => {
                          setSelectedCode(product.code);
                          setShowForm(true);
                        }}
                        title="Sửa"
                      >
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button
                        className="text-green-600 hover:text-green-800"
                        onClick={() => setViewDetailCode(product.code)}
                        title="Xem"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                      <button
                        className="text-purple-600 hover:text-purple-800"
                        onClick={() => setVariantModalCode(product.code)}
                        title="Biến thể"
                      >
                        <ListOrdered className="w-4 h-4" />
                      </button>
                      <button
                        className="text-red-500 hover:text-red-700"
                        onClick={() => setConfirmDeleteCode(product.code)}
                        title="Xoá"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Mobile View - Card Layout */}
      <div className="md:hidden space-y-3">
        {pageItems.length === 0 ? (
          <div className="p-4 text-center text-gray-500 bg-white rounded-lg border">
            Không có sản phẩm nào.
          </div>
        ) : (
          pageItems.map((product, index) => (
            <div
              key={product.code}
              className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm"
            >
              <div className="flex gap-3">
                {/* Số thứ tự */}
                <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </div>

                {/* Ảnh sản phẩm */}
                <div className="flex-shrink-0">
                  <div className="w-16 h-16 flex items-center justify-center overflow-hidden border rounded bg-white">
                    <Image
                      src={
                        product.cover?.url?.startsWith("http")
                          ? product.cover.url
                          : `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.cover?.url ?? ""}`
                      }
                      alt={product.name?.vi ?? "product"}
                      width={64}
                      height={64}
                      className="object-contain max-w-full max-h-full"
                      unoptimized
                    />
                  </div>
                </div>

                {/* Thông tin sản phẩm */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-sm text-gray-900 mb-1 line-clamp-2">
                    {product.name?.vi}
                  </h3>
                  <p className="text-xs text-gray-500 font-mono truncate">
                    {product.code}
                  </p>
                </div>
              </div>

              {/* Action buttons */}
              <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-4 gap-2">
                <button
                  className="flex flex-col items-center justify-center gap-1 py-2 text-blue-500 hover:bg-blue-50 rounded-md transition-colors"
                  onClick={() => {
                    setSelectedCode(product.code);
                    setShowForm(true);
                  }}
                >
                  <Pencil className="w-4 h-4" />
                  <span className="text-xs">Sửa</span>
                </button>
                <button
                  className="flex flex-col items-center justify-center gap-1 py-2 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                  onClick={() => setViewDetailCode(product.code)}
                >
                  <Eye className="w-4 h-4" />
                  <span className="text-xs">Xem</span>
                </button>
                <button
                  className="flex flex-col items-center justify-center gap-1 py-2 text-purple-600 hover:bg-purple-50 rounded-md transition-colors"
                  onClick={() => setVariantModalCode(product.code)}
                >
                  <ListOrdered className="w-4 h-4" />
                  <span className="text-xs">Biến thể</span>
                </button>
                <button
                  className="flex flex-col items-center justify-center gap-1 py-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                  onClick={() => setConfirmDeleteCode(product.code)}
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="text-xs">Xoá</span>
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Pagination */}
      {totalPages >= 1 && (
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 mt-4 text-sm">
          <div className="text-gray-600 text-center sm:text-left">
            Tổng: <span className="font-medium">{totalItems}</span> sản phẩm
          </div>
          <div className="flex justify-center sm:justify-end gap-2 items-center">
            <button
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Trước
            </button>
            <span className="px-2">
              Trang {currentPage}/{totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Sau
            </button>
          </div>
        </div>
      )}

      {/* Modals */}
      {showForm && selectedCode && (
        <ProductForm
          formKey="edit"
          code={selectedCode}
          onClose={() => {
            setShowForm(false);
            setSelectedCode(null);
          }}
        />
      )}

      {viewDetailCode && (
        <ProductDetailModal
          code={viewDetailCode}
          onClose={() => setViewDetailCode(null)}
        />
      )}

      {confirmDeleteCode && (
        <ConfirmDeleteModal
          code={confirmDeleteCode}
          onCancel={() => setConfirmDeleteCode(null)}
          onConfirm={() => {
            deleteMutation.mutate(confirmDeleteCode, {
              onSuccess: () => {
                toast.success("Xoá sản phẩm thành công!");
                setConfirmDeleteCode(null);
              },
              onError: () => {
                toast.error("Xoá sản phẩm thất bại!");
              },
            });
          }}
        />
      )}

      {variantModalCode && (
        <ProductVariantList
          productCode={variantModalCode}
          onClose={() => setVariantModalCode(null)}
        />
      )}
    </div>
  );
}




function ProductDetailModal({
  code,
  onClose,
}: {
  code: string;
  onClose: () => void;
}) {
  const { data, isLoading } = useAdminProductDetail(code);
  const [showDescVI, setShowDescVI] = useState(true);
  const [showDescEN, setShowDescEN] = useState(true);

  // Đóng modal khi nhấn ESC
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  // Ngăn scroll body khi modal mở
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white p-6 rounded-lg shadow-xl">
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <span>Đang tải...</span>
          </div>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const { product } = data;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      {/* Modal Container */}
      <div className="bg-white mx-auto container shadow-xl flex flex-col max-h-[100dvh] rounded-t-2xl sm:rounded-lg">
        
        {/* Sticky Header */}
        <div className="flex items-center justify-between p-4 border-b bg-white sticky top-0 z-10 rounded-t-2xl sm:rounded-t-lg">
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-1 bg-gray-300 rounded-full sm:hidden" />
          
          <div className="pt-2 sm:pt-0">
            <h3 className="text-lg font-semibold">Chi tiết sản phẩm</h3>
            <p className="text-sm text-gray-500 font-mono">{product.code}</p>
          </div>
          
          <button
            onClick={onClose}
            className="p-2 -mr-2 rounded-full hover:bg-gray-100 active:bg-gray-200 transition-colors touch-manipulation"
            aria-label="Đóng"
          >
            <X className="w-6 h-6 text-red-600" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overscroll-contain">
          {/* Hero Section - Ảnh bìa */}
          <div className="bg-gray-50 p-4 flex justify-center">
            <img
              src={
                product.cover.url.startsWith("http")
                  ? product.cover.url
                  : `${process.env.NEXT_PUBLIC_IMAGE_URL}${product.cover.url}`
              }
              alt="cover"
              className="w-40 h-40 sm:w-48 sm:h-48 object-contain bg-white rounded-lg border shadow-sm"
            />
          </div>

          {/* Info Sections */}
          <div className="p-4 space-y-4">
            {/* Thông tin cơ bản */}
            <section>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Thông tin cơ bản
              </h4>
              <div className="bg-gray-50 rounded-lg divide-y divide-gray-200">
                <InfoRow label="Danh mục" value={product.productCategoryCode} />
                <InfoRow label="Tên (VI)" value={product.name.vi} />
                <InfoRow label="Tên (EN)" value={product.name.en} />
                <InfoRow
                  label="Trạng thái"
                  value={
                    <span
                      className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${
                        product.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-200 text-gray-600"
                      }`}
                    >
                      {product.isActive ? "Đang hoạt động" : "Ngưng hoạt động"}
                    </span>
                  }
                />
              </div>
            </section>

    {/* Mô tả - Full width trên tất cả thiết bị */}
            {(product.description?.vi || product.description?.en) && (
              <section>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Mô tả
                </h4>
                <div className="space-y-3">
                  {/* Mô tả VI */}
                  {product.description?.vi && (
                    <div className="bg-gray-50 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setShowDescVI(!showDescVI)}
                        className="w-full flex items-center justify-between p-3 hover:bg-gray-100 transition-colors"
                      >
                        <span className="text-xs text-gray-500 font-medium">Tiếng Việt</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gray-400 transition-transform ${
                            showDescVI ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {showDescVI && (
                        <div className="px-3 pb-3">
                          <div
                            className="prose prose-sm max-w-none text-gray-700 
                            [&_.se-video-container]:w-full [&_.se-video-container]:my-4
                            [&_.se-video-container_figure]:relative [&_.se-video-container_figure]:w-full 
                            [&_.se-video-container_figure]:h-0 [&_.se-video-container_figure]:pb-[56.25%]
                            [&_.se-video-container_iframe]:absolute [&_.se-video-container_iframe]:top-0 
                            [&_.se-video-container_iframe]:left-0 [&_.se-video-container_iframe]:w-full 
                            [&_.se-video-container_iframe]:h-full [&_.se-video-container_iframe]:rounded-lg"
                            dangerouslySetInnerHTML={{ __html: product.description.vi }}
                          />
                        </div>
                      )}
                    </div>
                  )}
                  {/* Mô tả EN */}
                  {product.description?.en && (
                    <div className="bg-gray-50 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setShowDescEN(!showDescEN)}
                        className="w-full flex items-center justify-between p-3 hover:bg-gray-100 transition-colors"
                      >
                        <span className="text-xs text-gray-500 font-medium">English</span>
                        <ChevronDown
                          className={`w-4 h-4 text-gray-400 transition-transform ${
                            showDescEN ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      {showDescEN && (
                        <div className="px-3 pb-3">
                          <div
                            className="prose prose-sm max-w-none text-gray-700
                            [&_.se-video-container]:w-full [&_.se-video-container]:my-4
                            [&_.se-video-container_figure]:relative [&_.se-video-container_figure]:w-full 
                            [&_.se-video-container_figure]:h-0 [&_.se-video-container_figure]:pb-[56.25%]
                            [&_.se-video-container_iframe]:absolute [&_.se-video-container_iframe]:top-0 
                            [&_.se-video-container_iframe]:left-0 [&_.se-video-container_iframe]:w-full 
                            [&_.se-video-container_iframe]:h-full [&_.se-video-container_iframe]:rounded-lg"
                            dangerouslySetInnerHTML={{ __html: product.description.en }}
                          />
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </section>
            )}
            {/* Thư viện ảnh */}
            {product.gallery && product.gallery.length > 0 && (
              <section>
                <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                  Thư viện ảnh ({product.gallery.length})
                </h4>
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 snap-x snap-mandatory">
                  {product.gallery.map((m, i) => (
                    <img
                      key={i}
                      src={
                        m.url.startsWith("http")
                          ? m.url
                          : `${process.env.NEXT_PUBLIC_IMAGE_URL}${m.url}`
                      }
                      alt={`gallery-${i}`}
                      className="w-24 h-24 flex-shrink-0 object-contain bg-white border rounded-lg snap-start"
                    />
                  ))}
                </div>
              </section>
            )}

            {/* Cấu hình sản phẩm */}
            <section>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Cấu hình
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-blue-50 rounded-lg p-3">
                  <p className="text-xs text-blue-600 font-medium mb-2">Dung lượng</p>
                  <div className="flex flex-wrap gap-1">
                    {product.capacities.map((cap, i) => (
                      <span
                        key={i}
                        className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded text-xs font-medium"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-green-50 rounded-lg p-3">
                  <p className="text-xs text-green-600 font-medium mb-2">Thời hạn</p>
                  <div className="flex flex-wrap gap-1">
                    {product.durations.map((dur, i) => (
                      <span
                        key={i}
                        className="bg-green-100 text-green-700 px-2 py-0.5 rounded text-xs font-medium"
                      >
                        {dur} ngày
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Giá */}
            <section>
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Khoảng giá
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-orange-50 rounded-lg p-3">
                  <p className="text-xs text-orange-600 font-medium mb-1">VND</p>
                  <p className="text-sm font-semibold text-orange-700">
                    {product.priceRange.vnd.min.toLocaleString()} -{" "}
                    {product.priceRange.vnd.max.toLocaleString()}₫
                  </p>
                </div>
                <div className="bg-purple-50 rounded-lg p-3">
                  <p className="text-xs text-purple-600 font-medium mb-1">USD</p>
                  <p className="text-sm font-semibold text-purple-700">
                    ${product.priceRange.usd.min} - ${product.priceRange.usd.max}
                  </p>
                </div>
              </div>
            </section>

            {/* Thời gian - 2 cột */}
            <section className="pb-4">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">
                Thời gian
              </h4>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 font-medium mb-1">Tạo lúc</p>
                  <p className="text-sm text-gray-900">
                    {new Date(product.createdAt).toLocaleString("vi-VN")}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 font-medium mb-1">Cập nhật</p>
                  <p className="text-sm text-gray-900">
                    {new Date(product.updatedAt).toLocaleString("vi-VN")}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}

// Component helper cho info row
function InfoRow({
  label,
  value,
}: {
  label: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4 px-3 py-2.5">
      <span className="text-xs text-gray-500 sm:w-24 flex-shrink-0">{label}</span>
      <span className="text-sm text-gray-900 break-words">{value}</span>
    </div>
  );
}
function ConfirmDeleteModal({
  code,
  onConfirm,
  onCancel,
}: {
  code: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white p-4 sm:p-6 rounded shadow-lg max-w-sm w-full">
        <h3 className="text-lg font-semibold mb-4">Xác nhận xoá</h3>
        <p className="text-sm sm:text-base">
          Bạn có chắc chắn muốn xoá sản phẩm{" "}
          <span className="font-mono font-medium break-all">{code}</span>?
        </p>
        <div className="mt-6 flex flex-col sm:flex-row justify-end gap-2 sm:gap-3">
          <button
            onClick={onCancel}
            className="w-full sm:w-auto px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded transition-colors"
          >
            Huỷ
          </button>
          <button
            onClick={onConfirm}
            className="w-full sm:w-auto px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded transition-colors"
          >
            Xoá
          </button>
        </div>
      </div>
    </div>
  );
}