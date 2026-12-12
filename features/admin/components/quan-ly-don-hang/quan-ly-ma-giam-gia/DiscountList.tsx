
import {
  useAdminDiscounts,
  useCreateAdminDiscount,
  useDeleteAdminDiscount,
} from "@/features/admin/hooks/order/discount/useAdminDiscount";
import { useState } from "react";
import { toast } from "react-toastify";
import { Trash2, Plus, ChevronLeft, ChevronRight, Percent } from "lucide-react";

export default function DiscountList() {
  const { data: discounts, isLoading } = useAdminDiscounts();
  const createDiscount = useCreateAdminDiscount();
  const deleteDiscount = useDeleteAdminDiscount();
  const [newDiscount, setNewDiscount] = useState<number | undefined>(undefined);
  const [confirmingCode, setConfirmingCode] = useState<string | null>(null);
  
  // Pagination state and logic
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const paginatedDiscounts = discounts?.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const totalPages = discounts ? Math.ceil(discounts.length / pageSize) : 1;

  const handleCreate = () => {
    if (newDiscount === undefined || isNaN(newDiscount)) {
      toast.error("Vui lòng nhập % giảm giá hợp lệ");
      return;
    }

    if (newDiscount < 0 || newDiscount > 100) {
      toast.error("% giảm giá phải từ 0 đến 100");
      return;
    }

    createDiscount.mutate(
      { discountPercent: newDiscount },
      {
        onSuccess: () => {
          toast.success("Tạo mã giảm giá thành công");
          setNewDiscount(undefined);
        },
        onError: () => {
          toast.error("Tạo mã giảm giá thất bại");
        },
      }
    );
  };

  const handleDeleteConfirmed = () => {
    if (!confirmingCode) return;
    deleteDiscount.mutate(confirmingCode, {
      onSuccess: () => {
        toast.success("Xoá thành công");
        setConfirmingCode(null);
      },
      onError: () => {
        toast.error("Xoá thất bại");
        setConfirmingCode(null);
      },
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600">Đang tải...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <p className="text-lg sm:text-xl font-bold text-gray-800 mb-2">
            Danh sách mã giảm giá
          </p>
      
        </div>

        {/* Create Form */}
        <div className="bg-white rounded-lg shadow-sm p-4 sm:p-6 mb-6">
        
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 sm:max-w-xs">
              <label className="block text-sm text-gray-600 mb-2">
                Phần trăm giảm giá
              </label>
              <div className="relative">
                <input
                  type="number"
                  value={newDiscount ?? ""}
                  onChange={(e) => setNewDiscount(Number(e.target.value))}
                  placeholder="Nhập % (0-100)"
                  min="0"
                  max="100"
                  className="border border-gray-300 rounded-lg px-4 py-2.5 w-full pr-10 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <Percent className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              </div>
            </div>
            <div className="flex items-end">
              <button
                onClick={handleCreate}
                disabled={createDiscount.isPending}
                className={`w-full sm:w-auto px-6 py-2.5 rounded-lg text-white font-medium transition-colors ${
                  createDiscount.isPending
                    ? "bg-gray-400 cursor-not-allowed"
                    : "bg-blue-500 hover:bg-blue-600"
                }`}
              >
                {createDiscount.isPending ? (
                  <span className="flex items-center justify-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Đang tạo...
                  </span>
                ) : (
                  "Tạo mã giảm giá"
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Table View */}
        <div className="hidden md:block bg-white rounded-lg shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700 w-16">
                    #
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    Mã giảm giá
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-gray-700">
                    Phần trăm giảm
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-gray-700 w-32">
                    Hành động
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {paginatedDiscounts?.map((discount, index) => (
                  <tr key={discount.code} className="hover:bg-gray-50 transition-colors">
                    <td className="px-4 py-3 text-center text-gray-600">
                      {(currentPage - 1) * pageSize + index + 1}
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-800 font-medium">
                      {discount.code}
                    </td>
                    <td className="px-4 py-3">
                      <span className="inline-flex items-center gap-1 text-green-600 font-semibold text-base">
                        {discount.discountPercent}%
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      <button
                        onClick={() => setConfirmingCode(discount.code)}
                        className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Xoá mã giảm giá"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {(!paginatedDiscounts || paginatedDiscounts.length === 0) && (
            <div className="text-center py-12">
              <p className="text-gray-500">Chưa có mã giảm giá nào</p>
            </div>
          )}
        </div>

        {/* Mobile Card View */}
        <div className="md:hidden space-y-4">
          {paginatedDiscounts?.map((discount, index) => (
            <div
              key={discount.code}
              className="bg-white rounded-lg shadow-sm p-4 border border-gray-200"
            >
              <div className="flex justify-between items-start mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-1 rounded">
                      #{(currentPage - 1) * pageSize + index + 1}
                    </span>
                  </div>
                  <div className="mb-2">
                    <p className="text-xs text-gray-500 mb-1">Mã giảm giá</p>
                    <p className="font-mono text-sm font-semibold text-gray-800 break-all">
                      {discount.code}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Phần trăm giảm</p>
                    <div className="inline-flex items-center gap-1 bg-green-50 text-green-600 font-bold text-lg px-3 py-1 rounded-lg">
                      {discount.discountPercent}%
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setConfirmingCode(discount.code)}
                  className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                  title="Xoá mã giảm giá"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}

          {(!paginatedDiscounts || paginatedDiscounts.length === 0) && (
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <p className="text-gray-500">Chưa có mã giảm giá nào</p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center mt-6 gap-2 bg-white p-4 rounded-lg shadow-sm">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Trước</span>
            </button>
            <span className="text-sm font-medium text-gray-700 px-4">
              Trang {currentPage}/{totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center gap-1"
            >
              <span className="hidden sm:inline">Sau</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Confirmation Modal */}
        {confirmingCode && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 p-4">
            <div className="bg-white rounded-lg shadow-xl w-full max-w-md animate-scale-in">
              <div className="p-6">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">
                  Xác nhận xoá
                </h3>
                <p className="text-gray-600 mb-2">
                  Bạn có chắc chắn muốn xoá mã giảm giá này?
                </p>
                <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 mb-6">
                  <p className="text-xs text-gray-500 mb-1">Mã giảm giá</p>
                  <p className="font-mono text-sm font-semibold text-gray-800 break-all">
                    {confirmingCode}
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 justify-end">
                  <button
                    onClick={() => setConfirmingCode(null)}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-lg bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium transition-colors"
                  >
                    Huỷ
                  </button>
                  <button
                    onClick={handleDeleteConfirmed}
                    disabled={deleteDiscount.isPending}
                    className={`w-full sm:w-auto px-6 py-2.5 rounded-lg text-white font-medium transition-colors ${
                      deleteDiscount.isPending
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-red-500 hover:bg-red-600"
                    }`}
                  >
                    {deleteDiscount.isPending ? (
                      <span className="flex items-center justify-center gap-2">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Đang xoá...
                      </span>
                    ) : (
                      "Xoá"
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @keyframes scale-in {
          from {
            transform: scale(0.95);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }
        .animate-scale-in {
          animation: scale-in 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}