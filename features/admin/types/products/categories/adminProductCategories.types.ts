// --- [Loại chuỗi đa ngôn ngữ] ---
export type LocalizedString = {
  vi: string;
  en: string;
};

// --- [Loại danh mục sản phẩm] ---
export enum ProductCategoryType {
  ESIM = "eSim",
  PHYSICAL = "physical",
}

// --- [Châu lục] ---
export const CONTINENTS = {
  ASIA: { vi: "Châu Á", en: "Asia" },
  EUROPE: { vi: "Châu Âu", en: "Europe" },
  NORTH_AMERICA: { vi: "Bắc Mỹ", en: "North America" },
  SOUTH_AMERICA: { vi: "Nam Mỹ", en: "South America" },
  AFRICA: { vi: "Châu Phi", en: "Africa" },
  AUSTRALIA: { vi: "Châu Úc", en: "Australia" },
  ANTARCTICA: { vi: "Châu Nam Cực", en: "Antarctica" },
} as const;

export type ContinentKey = keyof typeof CONTINENTS;

// --- [DTO Tạo danh mục] ---
export type CreateProductCategoryDto = {
  networkName: LocalizedString[];
  continent: ContinentKey[];
  country: LocalizedString[];
  type: ProductCategoryType;
};

// --- [DTO Cập nhật danh mục] ---
export type UpdateProductCategoryDto = Partial<CreateProductCategoryDto> & {
  isActive?: boolean;
};

// --- [Kiểu dữ liệu danh mục trả về từ BE] ---
export type AdminProductCategory = {
  _id: string;
  code: string;
  networkName: LocalizedString[];
  continent: LocalizedString[];
  country: LocalizedString[];
  type: ProductCategoryType;
  displayName: LocalizedString;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};
