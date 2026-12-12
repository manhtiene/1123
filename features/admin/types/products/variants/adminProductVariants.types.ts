// --- [Giá cho biến thể] ---
export interface ProductVariantPrice {
  original: number;
  discountPercent: number;
  final: number;
}

// --- [Dữ liệu biến thể sản phẩm] ---
export interface AdminProductVariant {
  _id: string;
  code: string;
  productCode: string;
  capacity: string; // dung lượng (GB)
  duration: number; // số ngày sử dụng
  vndPrice: ProductVariantPrice;
  usdPrice: ProductVariantPrice;
  isActive: boolean;
  __v?: number;
}

// --- [DTO tạo biến thể sản phẩm] ---
export interface CreateProductVariantDto {
  productCode: string;
  capacity: string;
  duration: number;
  vndOriginal: number;
  vndDiscountPercent: number;
  usdOriginal: number;
  usdDiscountPercent: number;
}

// --- [DTO cập nhật biến thể sản phẩm] ---
export interface UpdateProductVariantDto
  extends Partial<CreateProductVariantDto> {
  isActive?: boolean;
  code: string;
}
