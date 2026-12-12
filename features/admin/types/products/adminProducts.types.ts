// --- [Loại chuỗi đa ngôn ngữ] ---
export type LocalizedString = {
  vi: string;
  en: string;
};

export type Media = {
  url: string;
  mediaCode: string;
};

export type PriceRange = {
  vnd: {
    min: number;
    max: number;
  };
  usd: {
    min: number;
    max: number;
  };
};

export type PriceDetail = {
  original: number;
  discountPercent: number;
  final: number;
};

export type ProductDetail = {
  _id: string;
  code: string;
  productCategoryCode: string;
  name: LocalizedString;
  description?: LocalizedString;
  tokens?: {
    vi: string[];
    en: string[];
  };
  cover: Media;
  gallery?: Media[];
  priceRange: PriceRange;
  capacities: string[];
  durations: number[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  __v?: number;
};

export type ProductCategoryDetail = {
  _id: string;
  code: string;
  type: string;
  continent: LocalizedString[];
  country: LocalizedString[];
  networkName: LocalizedString[];
  displayName: LocalizedString;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  __v?: number;
};

export type ProductVariant = {
  _id: string;
  code: string;
  productCode: string;
  capacity: string;
  duration: number;
  vndPrice: PriceDetail;
  usdPrice: PriceDetail;
  isActive: boolean;
  __v?: number;
};

export type ProductDetailResponse = {
  message: string;
  data: {
    product: ProductDetail;
    category: ProductCategoryDetail;
    variants: ProductVariant[];
  };
  errorCode: string | null;
};

// --- [Sản phẩm trả về từ BE] ---
export type AdminProduct = {
  code: string;
  cover: Media;
  name: LocalizedString;
  priceRange: PriceRange;
};

// --- [Phản hồi lấy danh sách sản phẩm] ---
export type AdminProductListResponse = {
  message: string;
  data: {
    items: AdminProduct[];
    total: number;
  };
  errorCode: string | null;
};

// --- [DTO tạo sản phẩm] ---
export type CreateProductDto = {
  productCategoryCode: string;
  name: LocalizedString;
  description?: LocalizedString;
  cover: Media;
  gallery?: Media[];
  capacities: string[];
  durations: number[];
};

// --- [DTO cập nhật sản phẩm] ---
export type UpdateProductDto = Partial<CreateProductDto> & {
  isActive?: boolean;
  productCategoryCode?: string;
  priceRange?: {
    vnd: {
      min: number;
      max: number;
    };
    usd: {
      min: number;
      max: number;
    };
  };
};
