import {
  CreateOrderDto,
  Order,
} from "@/features/client/checkout/types/OrderType";
import axios from "@/shared/lib/axios";

const OrderService = {
  createOrder: async (data: CreateOrderDto): Promise<Order> => {
    const res = await axios.post("/orders", data);
    return res.data;
  },
};

export default OrderService;
