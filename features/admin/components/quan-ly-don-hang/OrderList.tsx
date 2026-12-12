
// fix UI 21/11/2025
// --- Import ---
import useAdminOrder from "@/features/admin/hooks/order/useAdminOrder";
import { ChevronLeft, ChevronRight, Eye, Search, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import ReactModal from "react-modal";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Order } from "../../types/order/adminOrder.types";

const OrdersList = () => {
  const {
    getOrderList,
    updateOrder,
    getOrderDetail,
    deleteOrder,
    searchOrderByCode,
    filterOrders,
  } = useAdminOrder();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [searchCode, setSearchCode] = useState("");
  const [filterStatus, setFilterStatus] = useState<Order["orderStatus"] | "">(
    ""
  );
  const [filterPayment, setFilterPayment] = useState<
    Order["paymentStatus"] | ""
  >("");

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;
  const paginatedOrders = orders.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );
  const totalPages = Math.ceil(orders.length / pageSize);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await getOrderList({ page: 1, size: 10 });
      setOrders(res.data.items || []);
    } catch (err) {
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  // State and effect for product details in modal
  const [productDetails, setProductDetails] = useState<any[]>([]);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!selectedOrder?.products) return;
      console.log("selectedOrder.products:", selectedOrder.products);
      const results = await Promise.all(
        selectedOrder.products.map((item) =>
          item.productCode
            ? import(
                "@/features/admin/services/products/adminProductService"
              ).then((mod) =>
                mod.adminProductService.getProductDetail(item.productCode)
              )
            : Promise.resolve(null)
        )
      );
      console.log(
        "Fetched product details:",
        results.map((r) => r?.data || null)
      );
      setProductDetails(results.map((r) => r?.data || null));
    };

    fetchDetails();
  }, [selectedOrder]);

  const handleSearch = async () => {
    try {
      setLoading(true);
      if (searchCode) {
        const res = await searchOrderByCode(searchCode);
        if (res.data) {
          setOrders([res.data]);
        } else {
          setOrders([]);
          toast.info("Không tìm thấy đơn hàng với mã đã nhập");
        }
      } else if (filterStatus || filterPayment) {
        const res = await filterOrders({
          orderStatus: filterStatus || undefined,
          paymentStatus: filterPayment || undefined,
        });
        setOrders(res.data || []);
      } else {
        fetchOrders();
      }
    } catch (err) {
      toast.error("Lỗi khi tìm kiếm hoặc lọc đơn hàng");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (
    orderCode: string,
    newStatus: Order["orderStatus"]
  ) => {
    try {
      const res = await updateOrder(orderCode, {
        orderStatus: newStatus,
      });
      setOrders((prev) =>
        prev.map((o) => (o.code === orderCode ? res.data : o))
      );
      toast.success(`Đã cập nhật trạng thái đơn ${orderCode}`);
    } catch (err) {
      toast.error(`Lỗi khi cập nhật trạng thái đơn ${orderCode}`);
    }
  };

  const handleUpdatePaymentStatus = async (
    orderCode: string,
    newPaymentStatus: Order["paymentStatus"]
  ) => {
    try {
      const res = await updateOrder(orderCode, {
        paymentStatus: newPaymentStatus,
      });
      setOrders((prev) =>
        prev.map((o) => (o.code === orderCode ? res.data : o))
      );
      toast.success(`Đã cập nhật thanh toán đơn ${orderCode}`);
    } catch (err) {
      toast.error(`Lỗi khi cập nhật thanh toán đơn ${orderCode}`);
    }
  };

  const handleViewDetail = async (orderCode: string) => {
    try {
      const res = await getOrderDetail(orderCode);
      setSelectedOrder(res.data);
      setIsModalOpen(true);
    } catch (err) {
      toast.error(`Lỗi khi lấy chi tiết đơn ${orderCode}`);
    }
  };

  const handleDelete = async (orderCode: string) => {
    if (confirm(`Bạn có chắc muốn xoá đơn ${orderCode}?`)) {
      try {
        await deleteOrder(orderCode);
        setOrders((prev) => prev.filter((o) => o.code !== orderCode));
        toast.success(`Đã xoá đơn ${orderCode}`);
      } catch (err) {
        toast.error(`Lỗi khi xoá đơn ${orderCode}`);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <h2 className="text-lg sm:text-xl font-bold mb-4 sm:mb-6 text-gray-800">
          Danh sách đơn hàng
        </h2>

        {/* Search & Filter Section */}
        <div className="bg-white p-4 rounded-lg shadow-sm mb-4 sm:mb-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <input
              type="text"
              placeholder="Tìm theo mã đơn"
              value={searchCode}
              onChange={(e) => setSearchCode(e.target.value)}
              className="border border-gray-300 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            />
            <select
              value={filterStatus}
              onChange={(e) =>
                setFilterStatus(e.target.value as Order["orderStatus"] | "")
              }
              className="border border-gray-300 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            >
              <option value="">Tất cả trạng thái</option>
              <option value="PENDING">PENDING</option>
              <option value="CONFIRMED">CONFIRMED</option>
              <option value="SHIPPED">SHIPPED</option>
              <option value="DELIVERED">DELIVERED</option>
              <option value="CANCELLED">CANCELLED</option>
            </select>
            <select
              value={filterPayment}
              onChange={(e) =>
                setFilterPayment(e.target.value as Order["paymentStatus"] | "")
              }
              className="border border-gray-300 px-3 py-2 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
            >
              <option value="">Tất cả thanh toán</option>
              <option value="UNPAID">UNPAID</option>
              <option value="PAID">PAID</option>
              <option value="REFUNDED">REFUNDED</option>
            </select>
            <button
              onClick={handleSearch}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-600 transition-colors flex items-center justify-center gap-2 w-full font-medium"
              title="Tìm kiếm / Lọc"
            >
              <Search className="w-4 h-4" />
              <span>Tìm kiếm</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="bg-white p-8 rounded-lg shadow-sm text-center">
            <p className="text-gray-600">Đang tải danh sách đơn hàng...</p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden lg:block bg-white rounded-lg shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700 w-12">
                        #
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">
                        Mã đơn
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">
                        Email
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">
                        Số điện thoại
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">
                        Tổng tiền
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">
                        Trạng thái đơn
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">
                        Thanh toán
                      </th>
                      <th className="px-4 py-3 text-left font-semibold text-gray-700">
                        Hành động
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {Array.isArray(paginatedOrders) &&
                      paginatedOrders.map((order: Order, index) => (
                        <tr key={order.code} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 text-center text-gray-600">
                            {(currentPage - 1) * pageSize + index + 1}
                          </td>
                          <td className="px-4 py-3 font-medium text-gray-800">
                            {order.code}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {order.email}
                          </td>
                          <td className="px-4 py-3 text-gray-600">
                            {order.phone}
                          </td>
                          <td className="px-4 py-3 font-semibold text-gray-800">
                            {order.totalPrice.toLocaleString()} ₫
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={order.orderStatus}
                              onChange={(e) =>
                                handleUpdateOrderStatus(
                                  order.code,
                                  e.target.value as Order["orderStatus"]
                                )
                              }
                              className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                            >
                              <option value="PENDING">PENDING</option>
                              <option value="CONFIRMED">CONFIRMED</option>
                              <option value="SHIPPED">SHIPPED</option>
                              <option value="DELIVERED">DELIVERED</option>
                              <option value="CANCELLED">CANCELLED</option>
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <select
                              value={order.paymentStatus}
                              onChange={(e) =>
                                handleUpdatePaymentStatus(
                                  order.code,
                                  e.target.value as Order["paymentStatus"]
                                )
                              }
                              className="border border-gray-300 rounded-md px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                            >
                              <option value="UNPAID">UNPAID</option>
                              <option value="PAID">PAID</option>
                              <option value="REFUNDED">REFUNDED</option>
                            </select>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex gap-2">
                              <button
                                onClick={() => handleViewDetail(order.code)}
                                className="text-blue-500 hover:text-blue-700 p-1 hover:bg-blue-50 rounded transition-colors"
                                title="Xem chi tiết"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleDelete(order.code)}
                                className="text-red-500 hover:text-red-700 p-1 hover:bg-red-50 rounded transition-colors"
                                title="Xoá đơn"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Card View */}
            <div className="lg:hidden space-y-4">
              {Array.isArray(paginatedOrders) &&
                paginatedOrders.map((order: Order, index) => (
                  <div
                    key={order.code}
                    className="bg-white rounded-lg shadow-sm p-4 border border-gray-200"
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-gray-500">
                            #{(currentPage - 1) * pageSize + index + 1}
                          </span>
                          <span className="text-sm font-bold text-gray-800">
                            {order.code}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">
                          {order.email}
                        </p>
                        <p className="text-sm text-gray-600">{order.phone}</p>
                      </div>
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleViewDetail(order.code)}
                          className="text-blue-500 hover:text-blue-700 p-2 hover:bg-blue-50 rounded-lg transition-colors"
                          title="Xem chi tiết"
                        >
                          <Eye className="w-5 h-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(order.code)}
                          className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors"
                          title="Xoá đơn"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    <div className="border-t border-gray-200 pt-3 space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs text-gray-500">Tổng tiền:</span>
                        <span className="text-sm font-bold text-gray-800">
                          {order.totalPrice.toLocaleString()} ₫
                        </span>
                      </div>

                      <div>
                        <label className="text-xs text-gray-500 block mb-1">
                          Trạng thái đơn:
                        </label>
                        <select
                          value={order.orderStatus}
                          onChange={(e) =>
                            handleUpdateOrderStatus(
                              order.code,
                              e.target.value as Order["orderStatus"]
                            )
                          }
                          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                        >
                          <option value="PENDING">PENDING</option>
                          <option value="CONFIRMED">CONFIRMED</option>
                          <option value="SHIPPED">SHIPPED</option>
                          <option value="DELIVERED">DELIVERED</option>
                          <option value="CANCELLED">CANCELLED</option>
                        </select>
                      </div>

                      <div>
                        <label className="text-xs text-gray-500 block mb-1">
                          Thanh toán:
                        </label>
                        <select
                          value={order.paymentStatus}
                          onChange={(e) =>
                            handleUpdatePaymentStatus(
                              order.code,
                              e.target.value as Order["paymentStatus"]
                            )
                          }
                          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                        >
                          <option value="UNPAID">UNPAID</option>
                          <option value="PAID">PAID</option>
                          <option value="REFUNDED">REFUNDED</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex justify-center items-center mt-6 gap-2 bg-white p-4 rounded-lg shadow-sm">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="text-sm font-medium text-gray-700 px-4">
                  Trang {currentPage}/{totalPages}
                </span>
                <button
                  onClick={() =>
                    setCurrentPage((p) => Math.min(totalPages, p + 1))
                  }
                  disabled={currentPage === totalPages}
                  className="px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </>
        )}

        {/* Modal */}
        <ReactModal
          isOpen={isModalOpen}
          onRequestClose={() => setIsModalOpen(false)}
          ariaHideApp={false}
          className="bg-white rounded-lg shadow-xl max-w-4xl w-full  outline-none max-h-[100vh] overflow-y-auto"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
        >
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4  flex justify-between items-center">
          <h3 className="text-lg font-semibold">              Chi tiết đơn hàng
</h3>

  <button
              onClick={() => setIsModalOpen(false)}
    className="p-2 rounded hover:bg-gray-100 transition-colors"
  >
    <X className="w-6 h-6 text-red-600" />
  </button>
          </div>


<div className="flex items-center justify-between mb-4">

</div>


          <div className="p-4 sm:p-6">
            {selectedOrder ? (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Mã đơn</p>
                    <p className="text-sm font-semibold text-gray-800">
                      {selectedOrder.code}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Tổng tiền</p>
                    <p className="text-sm font-bold text-blue-600">
                      {selectedOrder.totalPrice.toLocaleString()} ₫
                    </p>
                  </div>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Email</p>
                  <p className="text-sm text-gray-800 break-all">
                    {selectedOrder.email}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Số điện thoại</p>
                  <p className="text-sm text-gray-800">{selectedOrder.phone}</p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Địa chỉ giao hàng</p>
                  <p className="text-sm text-gray-800">
                    {selectedOrder.shippingAddress}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-500 mb-1">Ghi chú</p>
                  <p className="text-sm text-gray-800">
                    {selectedOrder.note || "(Không có ghi chú)"}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded-lg">
                  <p className="text-xs text-gray-400 mb-1 font-semibold">
                    Danh sách sản phẩm
                  </p>
                  <div className="space-y-2">
                    {selectedOrder.products?.map((item, idx) => {
                      const detail = productDetails.find(
                        (p) => p?.data?.product?.code === item.productCode
                      );
                      const productName =
                        detail?.data?.product?.name?.vi ??
                        detail?.data?.product?.name?.en ??
                        "Tên sản phẩm không xác định";
                      const variantInfo = (() => {
                        if (!item.variantCode) return "";

                        const parts = item.variantCode
                          .replace(`${item.productCode}-`, "")
                          .split("-");

                        const capacity = parts.at(-2);
                        const duration = parts.at(-1);

                        const formatted = [];
                        if (capacity) formatted.push(`Dung lượng: ${capacity}`);
                        if (duration)
                          formatted.push(`Thời hạn: ${duration} ngày`);

                        return formatted.join(" - ");
                      })();
                      return (
                        <div
                          key={idx}
                          className="bg-white p-3 rounded border border-gray-200"
                        >
                          <p className="text-sm font-medium text-gray-800 mb-1">
                            {productName}
                          </p>
                          {variantInfo && (
                            <p className="text-xs text-gray-600 mb-1">
                              {variantInfo}
                            </p>
                          )}
                          <div className="flex justify-between items-center text-xs">
                            <span className="text-gray-600">
                              SL: {item.quantity}
                            </span>
                            <span className="font-semibold text-gray-800">
                              {item.finalPrice?.toLocaleString?.() || "0"} ₫
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Trạng thái đơn</p>
                    <p className="text-sm font-semibold text-gray-800">
                      {selectedOrder.orderStatus}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Thanh toán</p>
                    <p className="text-sm font-semibold text-gray-800">
                      {selectedOrder.paymentStatus}
                    </p>
                  </div>
                </div>

                {selectedOrder.qrImageUrl && (
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">
                      Mã QR thanh toán
                    </p>
                    <a
                      href={selectedOrder.qrImageUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:text-blue-800 underline break-all"
                    >
                      {selectedOrder.qrImageUrl}
                    </a>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">Ngày tạo</p>
                    <p className="text-sm text-gray-800">
                      {new Date(selectedOrder.createdAt).toLocaleString(
                        "vi-VN",
                        {
                          dateStyle: "short",
                          timeStyle: "short",
                          hour12: false,
                        }
                      )}
                    </p>
                  </div>
                  <div className="bg-gray-50 p-3 rounded-lg">
                    <p className="text-xs text-gray-500 mb-1">
                      Cập nhật gần nhất
                    </p>
                    <p className="text-sm text-gray-800">
                      {new Date(selectedOrder.updatedAt).toLocaleString(
                        "vi-VN",
                        {
                          dateStyle: "short",
                          timeStyle: "short",
                          hour12: false,
                        }
                      )}
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <p className="text-gray-600">Đang tải...</p>
              </div>
            )}
          </div>

          {/* <div className="sticky bottom-0 bg-white border-t border-gray-200 p-4 sm:p-6 flex justify-end">
            <button
              onClick={() => setIsModalOpen(false)}
              className="px-6 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors font-medium"
            >
              Đóng
            </button>
          </div> */}
        </ReactModal>
      </div>
    </div>
  );
};

export default OrdersList;