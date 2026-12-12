// Loại sản phẩm
export type ProductType = "eSim" | "physical";

// Phân trang
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
}

// Chuỗi đa ngôn ngữ

type LocalizedString = {
  vi: string;
  en: string;
};


// Châu lục
export interface Continent {
  vi: string;
  en: string;
}

// Quốc gia

export interface Country {
  vi: string;
  en: string;
}

// Danh mục sản phẩm theo khu vực
export interface Category {
  _id: string;
  code: string;
  type: ProductType;
  continent: Continent[];
  country: Country[];
  networkName: LocalizedString[];
  displayName: LocalizedString;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

// Response chuẩn từ API
export interface ApiResponse<T> {
  message: string;
  data: T;
  errorCode: string | null;
}
