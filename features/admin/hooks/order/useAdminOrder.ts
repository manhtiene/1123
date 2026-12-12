// --- Import ---
import OrderService from "@/features/admin/services/order/adminOrderService";
import {
  CreateOrderDto,
  OrderFilterDto,
  UpdateOrderDto,
} from "@/features/client/checkout/types/OrderType";

// --- Hook useAdminOrder ---
const useAdminOrder = () => {
  // Hàm async thuần
  const getOrderList = async (params: { page?: number; size?: number }) => {
    return await OrderService.getOrderList(params);
  };

  const filterOrders = async (params: OrderFilterDto) => {
    return await OrderService.filterOrders(params);
  };

  const getOrderDetail = async (code: string) => {
    return await OrderService.getOrderDetail(code);
  };

  const createOrder = async (data: CreateOrderDto) => {
    return await OrderService.createOrder(data);
  };

  const updateOrder = async (code: string, data: UpdateOrderDto) => {
    return await OrderService.updateOrder(code, data);
  };

  const deleteOrder = async (code: string) => {
    return await OrderService.deleteOrder(code);
  };

  const searchOrderByCode = async (code: string) => {
    return await OrderService.searchOrderByCode(code);
  };

  return {
    getOrderList,
    filterOrders,
    getOrderDetail,
    createOrder,
    updateOrder,
    deleteOrder,
    searchOrderByCode,
  };
};

export default useAdminOrder;
