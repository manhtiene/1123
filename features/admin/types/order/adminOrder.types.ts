// --- Order Product Item ---
export type OrderProductItem = {
  productCode: string;
  variantCode: string;
  quantity: number;
  price: number; // Đơn giá tại thời điểm đặt
  finalPrice?: number;
};

// --- CreateOrderDto ---
export type CreateOrderDto = {
  email: string;
  phone: string;
  shippingAddress: string;
  products: OrderProductItem[];
};

// --- UpdateOrderDto ---
export type UpdateOrderDto = Partial<{
  email: string;
  phone: string;
  shippingAddress: string;
  products: OrderProductItem[];
  orderStatus: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
}>;

// --- OrderFilterDto ---
export type OrderFilterDto = {
  orderStatus?: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentStatus?: "UNPAID" | "PAID" | "REFUNDED";
};

// --- Order ---
export type Order = {
  code: string;
  email: string;
  phone: string;
  note: string;
  shippingAddress: string;
  products: OrderProductItem[];
  totalPrice: number;
  orderStatus: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
  qrImageUrl?: string;
  createdAt: string;
  updatedAt: string;
};

export type OrderResponse = {
  message: string;
  data: OrderListResponse;
  errorCode: string;
};

export type UpdateOrderResponse = {
  message: string;
  data: Order;
  errorCode: string;
};

export type FillterResponse = {
  message: string;
  data: [];
  errorCode: string;
};

// --- OrderListResponse ---
export type OrderListResponse = {
  items: Order[];
  total: number;
  page: number;
  limit: number;
};
