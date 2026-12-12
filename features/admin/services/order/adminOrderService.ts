import {
  CreateOrderDto,
  FillterResponse,
  Order,
  OrderFilterDto,
  OrderResponse,
  UpdateOrderDto,
  UpdateOrderResponse,
} from "@/features/admin/types/order/adminOrder.types";
import axios from "@/shared/lib/axios";

const AdminOrderService = {
  createOrder: async (data: CreateOrderDto): Promise<Order> => {
    const res = await axios.post("/orders", data);
    return res.data;
  },

  getOrderList: async (params: {
    page?: number;
    size?: number;
  }): Promise<OrderResponse> => {
    const res = await axios.get("/orders", { params });
    return res.data;
  },

  getOrderDetail: async (code: string): Promise<UpdateOrderResponse> => {
    const res = await axios.get(`/orders/detail/${code}`);
    return res.data;
  },

  searchOrderByCode: async (code: string): Promise<UpdateOrderResponse> => {
    const res = await axios.get("/orders/search", { params: { code } });
    return res.data;
  },

  filterOrders: async (params: OrderFilterDto): Promise<FillterResponse> => {
    const res = await axios.get("/orders/filter", { params });
    return res.data;
  },

  updateOrder: async (
    code: string,
    data: UpdateOrderDto
  ): Promise<UpdateOrderResponse> => {
    const res = await axios.patch(`/orders/${code}`, data);
    return res.data;
  },

  deleteOrder: async (code: string): Promise<void> => {
    await axios.delete(`/orders/${code}`);
  },
};

export default AdminOrderService;
