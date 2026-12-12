// up dated at: 2025-11-21

// frontend/features/admin/components/quan-ly-san-pham/quan-ly-danh-muc/ProductCategoryList.tsx
import {
  useAdminProductCategories,
  useDeleteAdminProductCategory,
} from "@/features/admin/hooks/products/categories/useAdminProductsCategories";
import { AdminProductCategory } from "@/features/admin/types/products/categories/adminProductCategories.types";
import { useState, useMemo, useEffect } from "react";
import ProductForm from "../ProductForm";
import ProductCategoryForm from "./ProductCategoryForm";
import { Eye, Pencil, Trash2, PlusCircle, Filter, X } from "lucide-react";

/**
 * Tối ưu responsive:
 * - Trên màn nhỏ (mobile) hiển thị dạng card (không cần vuốt ngang).
 * - Trên md+ vẫn dùng table truyền thống.
 * - Modal tối ưu: max-height, overflow-y-auto, khóa body scroll khi mở modal.
 * - Các text dài được wrap hoặc truncate hợp lý.
 * - Nút to hơn, khoảng chạm rộng cho mobile.
 */

export default function ProductCategoryList() {
  const { data, isLoading, isError } = useAdminProductCategories();
  const deleteMutation = useDeleteAdminProductCategory();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCategory, setEditingCategory] =
    useState<AdminProductCategory | null>(null);

  // State cho xem chi tiết danh mục (modal)
  const [viewingCategory, setViewingCategory] =
    useState<AdminProductCategory | null>(null);

  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [currentCategoryCode, setCurrentCategoryCode] = useState<string | null>(
    null
  );

  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState<string>("createdAtAsc");
  const pageSize = 10;

  const [confirmingCode, setConfirmingCode] = useState<string | null>(null);

  // Khóa body scroll khi có modal mở để tránh nội dung phía sau cuộn
  useEffect(() => {
    const anyModalOpen =
      isModalOpen ||
      !!viewingCategory ||
      isProductModalOpen ||
      !!confirmingCode;
    if (typeof window !== "undefined") {
      document.body.style.overflow = anyModalOpen ? "hidden" : "";
    }
    return () => {
      if (typeof window !== "undefined") document.body.style.overflow = "";
    };
  }, [isModalOpen, viewingCategory, isProductModalOpen, confirmingCode]);

  // Handler thay đổi sort
  const handleSortChange = (newSortBy: string) => {
    setSortBy(newSortBy);
    setCurrentPage(1);
  };

  // Sắp xếp data theo ngày tạo
  const sortedData = useMemo(() => {
    if (!data) return [];

    const sortedArray = [...data].sort((a, b) => {
      const dateA = new Date(a.createdAt).getTime();
      const dateB = new Date(b.createdAt).getTime();

      if (sortBy === "createdAtAsc") {
        return dateA - dateB; // cũ nhất trước
      } else {
        return dateB - dateA; // mới nhất trước
      }
    });

    return sortedArray;
  }, [data, sortBy]);

  const paginatedData = sortedData.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const totalPages = sortedData
    ? Math.max(1, Math.ceil(sortedData.length / pageSize))
    : 1;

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
        <p className="text-red-600">Đã xảy ra lỗi khi tải danh mục.</p>
      </div>
    );
  }

  const formatDate = (iso?: string) =>
    iso ? new Date(iso).toLocaleString("vi-VN") : "-";

  return (
    <div className="p-3 sm:p-6 lg:p-8 bg-white rounded shadow">
      <div className="flex flex-col gap-3 mb-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <p className="text-md md:text-lg font-bold">
            Danh sách danh mục sản phẩm
          </p>

          <button
            className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
            onClick={() => {
              setEditingCategory(null);
              setIsModalOpen(true);
            }}
            aria-label="Tạo danh mục mới"
            title="Tạo danh mục mới"
          >
            <PlusCircle className="w-4 h-4" />
            <span className="text-sm font-medium">Tạo danh mục mới</span>
          </button>
        </div>

        {/* Sort controls */}
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-600 flex-shrink-0" />
          <label className="font-medium text-sm whitespace-nowrap">
            Sắp xếp:
          </label>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            className="flex-1 sm:flex-none px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            aria-label="Sắp xếp danh mục"
          >
            <option value="createdAtAsc">Cũ nhất trước</option>
            <option value="createdAtDesc">Mới nhất trước</option>
          </select>
        </div>
      </div>

      {/* Desktop View - Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border border-gray-200">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-2 border w-12 text-center">#</th>
              <th className="p-2 border">Mã danh mục</th>
              <th className="p-2 border">Tên hiển thị</th>
              <th className="p-2 border">Loại</th>
              <th className="p-2 border">Trạng thái</th>
              <th className="p-2 border">Ngày tạo</th>
              <th className="p-2 border">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((category: AdminProductCategory, index) => (
              <tr key={category.code} className="hover:bg-gray-50">
                <td className="p-2 border text-center">
                  {(currentPage - 1) * pageSize + index + 1}
                </td>
                <td className="p-2 border">
                  <div className="font-mono text-sm break-all">
                    {category.code}
                  </div>
                </td>
                <td className="p-2 border">
                  <div className="text-sm">{category.displayName?.vi}</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {category.displayName?.en}
                  </div>
                </td>
                <td className="p-2 border">{category.type}</td>
                <td className="p-2 border">
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      category.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {category.isActive ? "Hoạt động" : "Ngưng"}
                  </span>
                </td>
                <td className="p-2 border">
                  <div className="text-sm">
                    {formatDate(category.createdAt)}
                  </div>
                </td>
                <td className="p-2 border">
                  <div className="flex gap-2 justify-center">
                    <button
                      className="p-2 rounded hover:bg-blue-50 focus:outline-none text-blue-500"
                      onClick={() => setViewingCategory(category)}
                      title="Xem chi tiết"
                      aria-label={`Xem chi tiết ${category.code}`}
                    >
                      <Eye className="w-4 h-4" />
                    </button>

                    <button
                      className="p-2 rounded hover:bg-yellow-50 focus:outline-none text-yellow-600"
                      onClick={() => {
                        setEditingCategory(category);
                        setIsModalOpen(true);
                      }}
                      title="Sửa danh mục"
                      aria-label={`Sửa ${category.code}`}
                    >
                      <Pencil className="w-4 h-4" />
                    </button>

                    <button
                      className="p-2 rounded hover:bg-red-50 focus:outline-none text-red-500"
                      onClick={() => setConfirmingCode(category.code)}
                      disabled={deleteMutation.isPending}
                      title="Xoá danh mục"
                      aria-label={`Xoá ${category.code}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>

                    <button
                      className="p-2 rounded hover:bg-green-50 focus:outline-none text-green-600"
                      onClick={() => {
                        setCurrentCategoryCode(category.code);
                        setIsProductModalOpen(true);
                      }}
                      title="Thêm sản phẩm"
                      aria-label={`Thêm sản phẩm vào ${category.code}`}
                    >
                      <PlusCircle className="w-4 h-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile View - Card Layout */}
      <div className="md:hidden space-y-3">
        {paginatedData.map((category: AdminProductCategory, index) => (
          <div
            key={category.code}
            className="bg-white rounded-lg border border-gray-200 p-3 shadow-sm"
          >
            <div className="flex gap-3">
              {/* Số thứ tự */}
              <div className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-sm font-medium text-gray-600">
                {(currentPage - 1) * pageSize + index + 1}
              </div>

              {/* Thông tin danh mục */}
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-sm text-gray-900 mb-1">
                  {category.displayName?.vi}
                </h3>
                <p className="text-xs text-gray-500 mb-2">
                  {category.displayName?.en}
                </p>

                <div className="space-y-1 text-xs text-gray-600">
                  <p className="font-mono break-all">{category.code}</p>
                  <div className="flex flex-wrap gap-2 items-center">
                    <span className="bg-blue-100 text-blue-700 px-2 py-0.5 rounded">
                      {category.type}
                    </span>
                    <span
                      className={`px-2 py-0.5 rounded ${
                        category.isActive
                          ? "bg-green-100 text-green-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {category.isActive ? "Hoạt động" : "Ngưng"}
                    </span>
                  </div>
                  <p className="text-gray-500">
                    {formatDate(category.createdAt)}
                  </p>
                </div>

                {/* Thông tin bổ sung */}
                {(category.continent?.length > 0 ||
                  category.country?.length > 0) && (
                  <div className="mt-2 pt-2 border-t border-gray-100 space-y-1 text-xs">
                    {category.continent && category.continent.length > 0 && (
                      <div className="flex gap-1 flex-wrap">
                        <span className="font-medium text-gray-700">
                          Châu lục:
                        </span>
                        <span className="text-gray-600">
                          {category.continent
                            .slice(0, 3)
                            .map((c) => c.vi)
                            .join(", ")}
                          {category.continent.length > 3 && "..."}
                        </span>
                      </div>
                    )}
                    {category.country && category.country.length > 0 && (
                      <div className="flex gap-1 flex-wrap">
                        <span className="font-medium text-gray-700">
                          Quốc gia:
                        </span>
                        <span className="text-gray-600">
                          {category.country
                            .slice(0, 3)
                            .map((c) => c.vi)
                            .join(", ")}
                          {category.country.length > 3 && "..."}
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Action buttons */}
            <div className="mt-3 pt-3 border-t border-gray-100 grid grid-cols-4 gap-2">
              <button
                className="flex flex-col items-center justify-center gap-1 py-2 text-blue-500 hover:bg-blue-50 rounded-md transition-colors"
                onClick={() => setViewingCategory(category)}
              >
                <Eye className="w-4 h-4" />
                <span className="text-xs">Xem</span>
              </button>
              <button
                className="flex flex-col items-center justify-center gap-1 py-2 text-yellow-600 hover:bg-yellow-50 rounded-md transition-colors"
                onClick={() => {
                  setEditingCategory(category);
                  setIsModalOpen(true);
                }}
              >
                <Pencil className="w-4 h-4" />
                <span className="text-xs">Sửa</span>
              </button>
              <button
                className="flex flex-col items-center justify-center gap-1 py-2 text-red-500 hover:bg-red-50 rounded-md transition-colors"
                onClick={() => setConfirmingCode(category.code)}
                disabled={deleteMutation.isPending}
              >
                <Trash2 className="w-4 h-4" />
                <span className="text-xs">Xoá</span>
              </button>
              <button
                className="flex flex-col items-center justify-center gap-1 py-2 text-green-600 hover:bg-green-50 rounded-md transition-colors"
                onClick={() => {
                  setCurrentCategoryCode(category.code);
                  setIsProductModalOpen(true);
                }}
              >
                <PlusCircle className="w-4 h-4" />
                <span className="text-xs">Thêm SP</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-sm">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Trang trước"
            >
              Trước
            </button>
            <span className="px-2">
              Trang {currentPage}/{totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-1.5 rounded bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              aria-label="Trang sau"
            >
              Sau
            </button>
          </div>

          {/* Jump to page */}
          <div className="flex items-center justify-center sm:justify-end gap-2">
            <label className="text-xs whitespace-nowrap">Đi tới trang</label>
            <input
              type="number"
              min={1}
              max={totalPages}
              value={currentPage}
              onChange={(e) => {
                const v = Number(e.target.value || 1);
                if (v >= 1 && v <= totalPages) setCurrentPage(v);
              }}
              className="w-16 px-2 py-1 border rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              aria-label="Đi tới trang"
            />
          </div>
        </div>
      )}

      {/* ProductForm modal (thêm sản phẩm) */}
      {isProductModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsProductModalOpen(false)}
            aria-hidden="true"
          />
          <div>
            <ProductForm
              formKey="create"
              productCategoryCode={currentCategoryCode || ""}
              onClose={() => setIsProductModalOpen(false)}
            />
          </div>
        </div>
      )}

      {/* ProductCategoryForm modal (tạo / sửa) */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setIsModalOpen(false)}
            aria-hidden="true"
          />
          <div>
            <ProductCategoryForm
              initialValues={editingCategory}
              onClose={() => setIsModalOpen(false)}
            />
          </div>
        </div>
      )}

      {/* Confirm delete */}
      {confirmingCode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setConfirmingCode(null)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-sm bg-white rounded shadow-xl p-6">
            <h3 className="text-lg font-semibold mb-2">Xác nhận xoá</h3>
            <p className="mb-4 text-sm break-all">
              Bạn có chắc chắn muốn xoá danh mục{" "}
              <span className="font-mono font-medium">{confirmingCode}</span>?
            </p>
            <div className="flex flex-col sm:flex-row justify-end gap-2">
              <button
                onClick={() => setConfirmingCode(null)}
                className="w-full sm:w-auto px-4 py-2 bg-gray-200 rounded hover:bg-gray-300 transition-colors"
              >
                Huỷ
              </button>
              <button
                onClick={() => {
                  deleteMutation.mutate(confirmingCode!, {
                    onSuccess: () => setConfirmingCode(null),
                    onError: () => setConfirmingCode(null),
                  });
                }}
                className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition-colors"
              >
                Xoá
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal hiển thị chi tiết danh mục */}
      {viewingCategory && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={() => setViewingCategory(null)}
            aria-hidden="true"
          />
          <div className="relative w-full max-w-lg max-h-[100vh] overflow-y-auto bg-white rounded shadow-xl p-4 sm:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold">Chi tiết danh mục</h3>

              <button
                onClick={() => setViewingCategory(null)}
                className="p-2 rounded hover:bg-gray-100 transition-colors"
              >
                <X className="w-6 h-6 text-red-600" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Mã danh mục:</div>
                <div className="font-mono break-all">
                  {viewingCategory.code}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Loại:</div>
                <div>{viewingCategory.type}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Trạng thái:</div>
                <div>
                  <span
                    className={`px-2 py-1 rounded text-xs ${
                      viewingCategory.isActive
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {viewingCategory.isActive ? "Hoạt động" : "Ngưng"}
                  </span>
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Tên (VI):</div>
                <div>{viewingCategory.displayName.vi}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Tên (EN):</div>
                <div>{viewingCategory.displayName.en}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Châu lục:</div>
                <div className="flex flex-wrap gap-1">
                  {(viewingCategory.continent || []).length > 0 ? (
                    viewingCategory.continent.map((c, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 px-2 py-1 rounded text-xs"
                      >
                        {c.vi}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">-</span>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Quốc gia:</div>
                <div className="flex flex-wrap gap-1">
                  {(viewingCategory.country || []).length > 0 ? (
                    viewingCategory.country.map((c, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 px-2 py-1 rounded text-xs"
                      >
                        {c.vi}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">-</span>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Nhà mạng:</div>
                <div className="flex flex-wrap gap-1">
                  {(viewingCategory.networkName || []).length > 0 ? (
                    viewingCategory.networkName.map((n, i) => (
                      <span
                        key={i}
                        className="bg-gray-100 px-2 py-1 rounded text-xs"
                      >
                        {n.vi}
                      </span>
                    ))
                  ) : (
                    <span className="text-gray-500">-</span>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2 border-b">
                <div className="font-medium text-gray-700">Ngày tạo:</div>
                <div>{formatDate(viewingCategory.createdAt)}</div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-[120px_1fr] gap-2 py-2">
                <div className="font-medium text-gray-700">Cập nhật:</div>
                <div>{formatDate(viewingCategory.updatedAt)}</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
