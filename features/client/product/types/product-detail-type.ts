// frontend/features/client/product/types/product-detail-type.ts
// Chuỗi đa ngôn ngữ
export type LocalizedString = {
  vi: string;
  en: string;
};

// Media (hình ảnh, video)
export type Media = {
  url: string;
  mediaCode: string;
};

// Giá tiền
export type Price = {
  original: number; // Giá gốc
  discountPercent: number; // Phần trăm giảm giá
  final: number; // Giá cuối cùng
};

// Variant của sản phẩm
export type Variant = {
  _id: string;
  code: string; // Mã variant
  productCode: string; // Mã sản phẩm
  capacity: string; // Dung lượng
  duration: number; // Thời gian sử dụng
  vndPrice: Price; // Giá VND
  usdPrice: Price; // Giá USD
  isActive: boolean; // Trạng thái hoạt động
};

// Sản phẩm
export type Product = {
  _id: string;
  code: string; // Mã sản phẩm
  productCategoryCode: string; // Mã danh mục
  name: LocalizedString; // Tên sản phẩm
  description?: LocalizedString; // Mô tả
  tokens: {
    vi: string[];
    en: string[];
  }; // Từ khóa tìm kiếm
  cover: Media; // Ảnh bìa
  gallery: Media[]; // Gallery ảnh
  priceRange: {
    vnd: { min: number; max: number }; // Khoảng giá VND
    usd: { min: number; max: number }; // Khoảng giá USD
  };
  capacities: string[]; // Danh sách dung lượng
  durations: number[]; // Danh sách thời gian
  isActive: boolean; // Trạng thái hoạt động
  createdAt: string; // Ngày tạo
  updatedAt: string; // Ngày cập nhật
};

// Danh mục sản phẩm
export type Category = {
  _id: string;
  code: string; // Mã danh mục
  type: string; // Loại danh mục
  continent: LocalizedString[]; // Châu lục
  country: LocalizedString[]; // Quốc gia
  networkName: LocalizedString[]; // Tên mạng
  displayName: LocalizedString; // Tên hiển thị
  isActive: boolean; // Trạng thái hoạt động
  createdAt: string; // Ngày tạo
  updatedAt: string; // Ngày cập nhật
};

// Phản hồi chi tiết sản phẩm
export type ProductDetailResponse = {
  product: Product;
  category: Category;
  variants: Variant[];
};
