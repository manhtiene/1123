// frontend/features/admin/components/quan-ly-san-pham/quan-ly-bien-the/ProductVariantList.tsx
"use client";

import {
  useAdminProductVariants,
  useDeleteAdminProductVariant,
} from "@/features/admin/hooks/products/variants/useAdminProductVariants";
import { AdminProductVariant } from "@/features/admin/types/products/variants/adminProductVariants.types";
import { useMemo, useState, useEffect } from "react";
import { toast } from "react-toastify";
import { Pencil, Trash2, Loader2, Filter, X, ChevronLeft, ChevronRight, ChevronDown, ChevronUp } from "lucide-react";
import ProductVariantUpdateModal from "./ProductVariantCard";

interface ProductVariantListProps {
  productCode: string;
  onClose: () => void;
}

/** Helper: compare string có hỗ trợ TV + số */
const cmpStr = (a = "", b = "", dir: "asc" | "desc" = "asc") => {
  const base = a.localeCompare(b, "vi", { sensitivity: "base", numeric: true });
  return dir === "asc" ? base : -base;
};
/** Helper: compare number an toàn */
const cmpNum = (a: number = 0, b: number = 0, dir: "asc" | "desc" = "asc") =>
  dir === "asc" ? a - b : b - a;
/** Helper: tiền tệ */
const formatVND = (n?: number) =>
  (n ?? 0).toLocaleString("vi-VN", { style: "currency", currency: "VND", maximumFractionDigits: 0 });
const formatUSD = (n?: number) =>
  (n ?? 0).toLocaleString("en-US", { style: "currency", currency: "USD" });

/** Các lựa chọn sắp xếp client-side */
const SORT_OPTIONS = [
  { value: "createdDesc", label: "Mới nhất" },
  { value: "createdAsc", label: "Cũ nhất" },
  { value: "codeAsc", label: "Mã A → Z" },
  { value: "codeDesc", label: "Mã Z → A" },
  { value: "durationAsc", label: "Thời hạn ↑" },
  { value: "durationDesc", label: "Thời hạn ↓" },
  { value: "vndAsc", label: "Giá VND ↑" },
  { value: "vndDesc", label: "Giá VND ↓" },
  { value: "usdAsc", label: "Giá USD ↑" },
  { value: "usdDesc", label: "Giá USD ↓" },
] as const;

export default function ProductVariantList({ productCode, onClose }: ProductVariantListProps) {
  const { data: variants, isLoading, error } = useAdminProductVariants(productCode);
  const deleteMutation = useDeleteAdminProductVariant(productCode);

  // UI: bộ lọc nâng cao
  const [q, setQ] = useState(""); // tìm theo mã
  const [duration, setDuration] = useState<string>("all");
  const [status, setStatus] = useState<"all" | "active" | "inactive">("all");
  const [vndMin, setVndMin] = useState<string>("");
  const [vndMax, setVndMax] = useState<string>("");
  const [sortBy, setSortBy] = useState<string>("createdDesc");

  // Mobile: Thu gọn bộ lọc
  const [showFilters, setShowFilters] = useState(false);

  // Pagination client-side
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(10);

  // Xoá
  const [deletingCode, setDeletingCode] = useState<string | null>(null);
  const [confirmDeleteCode, setConfirmDeleteCode] = useState<string | null>(null);

  // Sửa
  const [editingVariant, setEditingVariant] = useState<AdminProductVariant | null>(null);

  // Reset trang khi filter/sort thay đổi
  useEffect(() => {
    setPage(1);
  }, [q, duration, status, vndMin, vndMax, sortBy, perPage]);

  const list: AdminProductVariant[] = variants?.data ?? [];

  // Option cho select thời hạn (bỏ dung lượng)
  const durationOptions = useMemo(() => {
    const set = new Set<number>();
    list.forEach(v => { if (typeof v.duration === "number") set.add(v.duration); });
    return Array.from(set).sort((a, b) => a - b);
  }, [list]);

  // Áp dụng lọc
  const filtered = useMemo(() => {
    const qLower = q.trim().toLowerCase();
    const min = vndMin ? Number(vndMin.replace(/[^\d]/g, "")) : undefined;
    const max = vndMax ? Number(vndMax.replace(/[^\d]/g, "")) : undefined;

    return list.filter((v) => {
      // tìm theo mã
      if (qLower && !v.code?.toLowerCase().includes(qLower)) return false;
      // duration
      if (duration !== "all" && Number(duration) !== Number(v.duration)) return false;
      // status
      if (status === "active" && !v.isActive) return false;
      if (status === "inactive" && v.isActive) return false;
      // vnd range
      const price = Number(v.vndPrice?.final ?? 0);
      if (min !== undefined && price < min) return false;
      if (max !== undefined && price > max) return false;
      return true;
    });
  }, [list, q, duration, status, vndMin, vndMax]);

  // Sắp xếp client-side
  const sorted = useMemo(() => {
    const arr = [...filtered];
    arr.sort((a, b) => {
      switch (sortBy) {
        case "codeAsc": return cmpStr(a.code, b.code, "asc");
        case "codeDesc": return cmpStr(a.code, b.code, "desc");
        case "durationAsc": return cmpNum(Number(a.duration ?? 0), Number(b.duration ?? 0), "asc");
        case "durationDesc": return cmpNum(Number(a.duration ?? 0), Number(b.duration ?? 0), "desc");
        case "vndAsc": return cmpNum(Number(a.vndPrice?.final ?? 0), Number(b.vndPrice?.final ?? 0), "asc");
        case "vndDesc": return cmpNum(Number(a.vndPrice?.final ?? 0), Number(b.vndPrice?.final ?? 0), "desc");
        case "usdAsc": return cmpNum(Number(a.usdPrice?.final ?? 0), Number(b.usdPrice?.final ?? 0), "asc");
        case "usdDesc": return cmpNum(Number(a.usdPrice?.final ?? 0), Number(b.usdPrice?.final ?? 0), "desc");
        case "createdAsc": {
          const da = new Date((a as any).createdAt ?? 0).getTime();
          const db = new Date((b as any).createdAt ?? 0).getTime();
          return da - db;
        }
        case "createdDesc":
        default: {
          const da = new Date((a as any).createdAt ?? 0).getTime();
          const db = new Date((b as any).createdAt ?? 0).getTime();
          return db - da;
        }
      }
    });
    return arr;
  }, [filtered, sortBy]);

  // Phân trang client-side
  const total = sorted.length;
  const totalPages = Math.max(1, Math.ceil(total / perPage));
  const pageItems = useMemo(() => {
    const start = (page - 1) * perPage;
    return sorted.slice(start, start + perPage);
  }, [sorted, page, perPage]);

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg p-6">
          <Loader2 className="w-8 h-8 animate-spin mx-auto" />
          <p className="mt-2 text-sm text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-6 max-w-sm w-full">
          <p className="text-red-600">Đã xảy ra lỗi khi tải danh sách biến thể.</p>
          <button
            onClick={onClose}
            className="mt-4 w-full px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded"
          >
            Đóng
          </button>
        </div>
      </div>
    );
  }

  const clearFilters = () => {
    setQ("");
    setDuration("all");
    setStatus("all");
    setVndMin("");
    setVndMax("");
    setSortBy("createdDesc");
    setPerPage(10);
  };

  const hasActiveFilters = q || duration !== "all" || status !== "all" || vndMin || vndMax;

  return (
    <>
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="bg-white rounded-lg shadow-lg mx-auto container max-h-[100vh] flex flex-col">
          {/* Header - Sticky */}
          <div className="flex items-center justify-between p-4 border-b bg-white rounded-t-lg sticky top-0 z-10">
            <h3 className="text-base sm:text-lg font-semibold">Danh sách biến thể sản phẩm</h3>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors -mr-2"
              aria-label="Đóng"
            >
              <X className="w-5 h-5 text-red-600" />
            </button>
          </div>

          {/* Content - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4">
            {/* Thanh điều khiển chính */}
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mb-4">
              {/* Tìm kiếm */}
              <div className="flex-1">
                <div className="relative">
                  <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder="Tìm theo mã biến thể..."
                    className="w-full pl-3 pr-10 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {q && (
                    <button
                      onClick={() => setQ("")}
                      className="absolute right-2 top-1/2 -translate-y-1/2 p-1 hover:bg-gray-100 rounded"
                    >
                      <X className="w-4 h-4 text-gray-400" />
                    </button>
                  )}
                </div>
              </div>

              {/* Sắp xếp */}
              <div className="w-full sm:w-48">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-2.5 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              </div>

              {/* Nút bộ lọc (Mobile) */}
              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center justify-center gap-2 px-4 py-2.5 border rounded-lg text-sm font-medium transition-colors ${
                  hasActiveFilters 
                    ? "bg-blue-50 border-blue-500 text-blue-700" 
                    : "bg-white hover:bg-gray-50"
                }`}
              >
                <Filter className="w-4 h-4" />
                <span className="hidden sm:inline">Lọc</span>
                {hasActiveFilters && (
                  <span className="bg-blue-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    !
                  </span>
                )}
                {showFilters ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>

            {/* Bộ lọc mở rộng */}
            {showFilters && (
              <div className="mb-4 p-4 bg-gray-50 rounded-lg border">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Thời hạn</label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Tất cả</option>
                      {durationOptions.map((d) => (
                        <option key={d} value={String(d)}>{d} ngày</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Trạng thái</label>
                    <select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as any)}
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">Tất cả</option>
                      <option value="active">Hoạt động</option>
                      <option value="inactive">Không hoạt động</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Giá VND từ</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={vndMin}
                      onChange={(e) => setVndMin(e.target.value)}
                      placeholder="100,000"
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Giá VND đến</label>
                    <input
                      type="text"
                      inputMode="numeric"
                      value={vndMax}
                      onChange={(e) => setVndMax(e.target.value)}
                      placeholder="2,000,000"
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium text-gray-700 mb-1.5 block">Hiển thị</label>
                    <select
                      value={perPage}
                      onChange={(e) => setPerPage(Number(e.target.value))}
                      className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      {[10, 20, 50, 100].map(n => (
                        <option key={n} value={n}>{n} mục</option>
                      ))}
                    </select>
                  </div>

                  <div className="flex items-end">
                    <button
                      onClick={clearFilters}
                      disabled={!hasActiveFilters}
                      className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border rounded-lg text-sm font-medium hover:bg-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <X className="w-4 h-4" />
                      Xóa bộ lọc
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Thông tin tổng quan */}
            <div className="flex items-center justify-between mb-3 text-sm">
              <span className="text-gray-600">
                {total > 0 ? (
                  <>Tìm thấy <span className="font-semibold text-gray-900">{total}</span> biến thể</>
                ) : (
                  <span className="text-gray-500">Không có biến thể phù hợp</span>
                )}
              </span>
            </div>

            {/* Danh sách - Desktop: Table, Mobile: Cards */}
            {pageItems.length > 0 ? (
              <>
                {/* Desktop Table - Hidden on mobile */}
                <div className="hidden lg:block overflow-x-auto rounded-lg border">
                  <table className="w-full border-collapse">
                    <thead className="bg-gray-50">
                      <tr className="text-sm">
                        <th className="border-b p-3 text-left font-semibold text-gray-700">Mã biến thể</th>
                        <th className="border-b p-3 text-right font-semibold text-gray-700">Dung lượng</th>
                        <th className="border-b p-3 text-right font-semibold text-gray-700">Thời hạn</th>
                        <th className="border-b p-3 text-right font-semibold text-gray-700">Giá VND</th>
                        <th className="border-b p-3 text-right font-semibold text-gray-700">Giá USD</th>
                        <th className="border-b p-3 text-center font-semibold text-gray-700">Trạng thái</th>
                        <th className="border-b p-3 text-center font-semibold text-gray-700">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pageItems.map((variant) => (
                        <tr key={variant.code} className="text-sm hover:bg-gray-50 transition-colors">
                          <td className="border-b p-3">
                            <code className="text-xs bg-gray-100 px-2 py-1 rounded">{variant.code}</code>
                          </td>
                          <td className="border-b p-3 text-right">{variant.capacity} GB</td>
                          <td className="border-b p-3 text-right">{variant.duration} ngày</td>
                          <td className="border-b p-3 text-right font-medium">{formatVND(variant.vndPrice?.final)}</td>
                          <td className="border-b p-3 text-right text-gray-600">{formatUSD(variant.usdPrice?.final)}</td>
                          <td className="border-b p-3 text-center">
                            <span
                              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${
                                variant.isActive 
                                  ? "bg-green-100 text-green-700" 
                                  : "bg-gray-100 text-gray-600"
                              }`}
                            >
                              {variant.isActive ? "Hoạt động" : "Tắt"}
                            </span>
                          </td>
                          <td className="border-b p-3 text-center">
                            <div className="inline-flex items-center gap-2">
                              <button
                                onClick={() => setEditingVariant(variant)}
                                className="p-1.5 text-blue-600 hover:bg-blue-50 rounded transition-colors"
                                title="Chỉnh sửa"
                              >
                                <Pencil className="w-4 h-4" />
                              </button>
                              <button
                                disabled={deletingCode === variant.code}
                                onClick={() => setConfirmDeleteCode(variant.code)}
                                className="p-1.5 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50"
                                title="Xóa"
                              >
                                {deletingCode === variant.code ? (
                                  <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                  <Trash2 className="w-4 h-4" />
                                )}
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Mobile Cards - Hidden on desktop */}
                <div className="lg:hidden space-y-3">
                  {pageItems.map((variant) => (
                    <div 
                      key={variant.code} 
                      className="bg-white border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                    >
                      {/* Header */}
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded font-mono">
                            {variant.code}
                          </code>
                        </div>
                        <span
                          className={`ml-2 inline-flex items-center px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap ${
                            variant.isActive 
                              ? "bg-green-100 text-green-700" 
                              : "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {variant.isActive ? "Hoạt động" : "Tắt"}
                        </span>
                      </div>

                      {/* Info Grid */}
                      <div className="grid grid-cols-2 gap-3 mb-3 text-sm">
                        <div>
                          <span className="text-gray-500 text-xs">Dung lượng</span>
                          <p className="font-medium text-gray-900">{variant.capacity} GB</p>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs">Thời hạn</span>
                          <p className="font-medium text-gray-900">{variant.duration} ngày</p>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs">Giá VND</span>
                          <p className="font-semibold text-gray-900">{formatVND(variant.vndPrice?.final)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500 text-xs">Giá USD</span>
                          <p className="font-medium text-gray-600">{formatUSD(variant.usdPrice?.final)}</p>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2 pt-3 border-t">
                        <button
                          onClick={() => setEditingVariant(variant)}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium hover:bg-blue-100 transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                          Sửa
                        </button>
                        <button
                          disabled={deletingCode === variant.code}
                          onClick={() => setConfirmDeleteCode(variant.code)}
                          className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2 bg-red-50 text-red-700 rounded-lg text-sm font-medium hover:bg-red-100 transition-colors disabled:opacity-50"
                        >
                          {deletingCode === variant.code ? (
                            <Loader2 className="w-4 h-4 animate-spin" />
                          ) : (
                            <>
                              <Trash2 className="w-4 h-4" />
                              Xóa
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed">
                <p className="text-gray-500">Không có biến thể nào</p>
              </div>
            )}
          </div>

          {/* Footer - Pagination (Sticky) */}
          {totalPages > 1 && (
            <div className="border-t bg-white p-4 rounded-b-lg sticky bottom-0">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div className="text-sm text-gray-600 text-center sm:text-left">
                  Trang {page} / {totalPages} · <span className="font-medium">{total}</span> biến thể
                </div>
                <div className="flex items-center justify-center gap-2">
                  <button
                    onClick={() => setPage(1)}
                    disabled={page === 1}
                    className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Đầu
                  </button>
                  <button
                    onClick={() => setPage((p) => Math.max(p - 1, 1))}
                    disabled={page === 1}
                    className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="px-3 text-sm font-medium">
                    {page}
                  </span>
                  <button
                    onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
                    disabled={page === totalPages}
                    className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setPage(totalPages)}
                    disabled={page === totalPages}
                    className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Cuối
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal sửa */}
      {editingVariant && (
        <ProductVariantUpdateModal
          productCode={productCode}
          initialVariant={editingVariant}
          onClose={() => setEditingVariant(null)}
        />
      )}

      {/* Modal xác nhận xoá */}
      {confirmDeleteCode && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[60] p-4">
          <div className="bg-white p-6 rounded-lg shadow-xl max-w-sm w-full">
            <h3 className="text-lg font-semibold mb-2">Xác nhận xóa</h3>
            <p className="text-gray-600 mb-6">
              Bạn có chắc chắn muốn xóa biến thể{" "}
              <code className="bg-gray-100 px-2 py-1 rounded text-sm">{confirmDeleteCode}</code>?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmDeleteCode(null)}
                className="flex-1 px-4 py-2.5 bg-gray-100 hover:bg-gray-200 rounded-lg font-medium transition-colors"
              >
                Hủy
              </button>
              <button
                onClick={() => {
                  setDeletingCode(confirmDeleteCode);
                  deleteMutation.mutate(confirmDeleteCode, {
                    onSuccess: () => {
                      toast.success("Xóa biến thể thành công!");
                      setDeletingCode(null);
                      setConfirmDeleteCode(null);
                    },
                    onError: () => {
                      toast.error("Xóa biến thể thất bại!");
                      setDeletingCode(null);
                      setConfirmDeleteCode(null);
                    },
                  });
                }}
                disabled={deletingCode === confirmDeleteCode}
                className="flex-1 px-4 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg font-medium transition-colors disabled:opacity-50 inline-flex items-center justify-center gap-2"
              >
                {deletingCode === confirmDeleteCode ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Đang xóa...
                  </>
                ) : (
                  "Xóa"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}