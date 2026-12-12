// frontend/features/client/product/utils/localization.ts
// Lấy danh sách quốc gia theo ngôn ngữ
export function getLocalizedCountries(
  countries: { vi: string; en: string }[] = [],
  locale: "vi" | "en" = "vi"
): string {
  return countries.map((c) => c[locale]).join(", ");
}
