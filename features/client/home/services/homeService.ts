import axiosInstance from "@/shared/lib/axios";

// --- [Danh sách châu lục chuẩn hóa] ---
export const CONTINENTS = {
  ASIA: { vi: "Châu Á", en: "Asia" },
  EUROPE: { vi: "Châu Âu", en: "Europe" },
  NORTH_AMERICA: { vi: "Bắc Mỹ", en: "North America" },
  SOUTH_AMERICA: { vi: "Nam Mỹ", en: "South America" },
  AFRICA: { vi: "Châu Phi", en: "Africa" },
  AUSTRALIA: { vi: "Châu Úc", en: "Australia" },
  ANTARCTICA: { vi: "Châu Nam Cực", en: "Antarctica" },
} as const;

// --- [Helper: Chuẩn hóa Product Type] ---
export function normalizeProductType(type: string) {
  if (type.toLowerCase() === "esim") return "eSim";
  if (type.toLowerCase() === "physical") return "physical";
  return type; // fallback nếu có thêm loại mới
}

// --- [Helper: Chuẩn hóa Continent từ en về key] ---
export function normalizeContinentKey(enValue: string): string | undefined {
  return Object.keys(CONTINENTS).find(
    (key) =>
      CONTINENTS[key as keyof typeof CONTINENTS].en.toLowerCase() ===
      enValue.toLowerCase()
  );
}

// --- [API: Lấy danh sách sản phẩm theo type] ---
export async function getProductsByCategoryType(
  categoryType: string,
  params?: { page?: number; limit?: number; sortBy?: string }
) {
  const normalizedType = normalizeProductType(categoryType);

  const res = await axiosInstance.get(`/products/type/${normalizedType}`, {
    params,
  });

  return res.data;
}

// --- [API: Lấy danh sách sản phẩm theo type + continent (dùng en)] ---
export async function getProductsByTypeAndContinent(
  categoryType: string,
  continentEn: string,
  params?: { page?: number; limit?: number; sortBy?: string }
) {
  const normalizedType = normalizeProductType(categoryType);
  const continentKey = normalizeContinentKey(continentEn);

  if (!continentKey) {
    throw new Error(`Continent '${continentEn}' không hợp lệ`);
  }

  const res = await axiosInstance.get(
    `/products/type/${normalizedType}/continent/${continentKey}`,
    { params }
  );
  return res.data;
}

// --- [API: Lấy danh sách châu lục theo type] ---
export async function getContinentsByType(type: string, sortBy?: string) {
  const normalizedType = normalizeProductType(type);

  const res = await axiosInstance.get("/product-categories/continents", {
    params: { type: normalizedType, sortBy },
  });

  return res.data;
}

// --- [API: Tìm kiếm sản phẩm theo từ khoá] ---
export async function searchProducts(query: string) {
  const res = await axiosInstance.get("/products/search", {
    params: { q: query },
  });

  return res.data;
}
