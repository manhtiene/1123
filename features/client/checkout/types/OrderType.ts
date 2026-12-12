// --- Order Product Item ---
export type OrderProductItem = {
  productCode: string;
  variantCode: string;
  quantity: number;
  price: number;
};

// --- CreateOrderDto ---
export type CreateOrderDto = {
  email: string;
  phone: string;
  shippingAddress: string;
  note?: string;
  discountCode?: string;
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
  shippingAddress: string;
  products: OrderProductItem[];
  totalPrice: number;
  orderStatus: "PENDING" | "CONFIRMED" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentStatus: "UNPAID" | "PAID" | "REFUNDED";
  qrImageUrl?: string;
  createdAt: string;
  updatedAt: string;
};

// --- OrderListResponse ---
export type OrderListResponse = {
  data: Order[];
  total: number;
  page: number;
  size: number;
};
