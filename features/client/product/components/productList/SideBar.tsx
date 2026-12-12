"use client";

import { useProductFilter } from "@/features/client/product/contexts/ProductFilterContext";
import { useLocale, useTranslations } from "next-intl";
import {
  useCategoriesByRegion,
  useContinents,
  useCountries,
} from "../../hooks/useProduct";
import { Category, Continent, Country } from "../../types/product-type";

export default function Sidebar({ onClose }: { onClose?: () => void }) {
  const t = useTranslations("Sidebar");
  const locale = useLocale();
  const { filters, setFilters } = useProductFilter();

  const { data: continents = [] } = useContinents(filters.type);
  const { data: countries = [] } = useCountries(
    filters.type,
    filters.continent || ""
  );
  const { data: categories = [] } = useCategoriesByRegion({
    region: filters.country,
    continent: filters.continent,
    type: filters.type,
  });

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters);
    if (onClose) onClose();
  };

  return (
    <div className="p-2">
      {onClose && (
        <div className="flex justify-end mb-4">
          <button onClick={onClose} className="text-blue-500">
            {t("close")}
          </button>
        </div>
      )}
      <h2 className="font-bold mb-4">{t("productFilter")}</h2>

      {/* --- Loại SIM --- */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">{t("simType")}:</h3>
        <button
          className={`block mb-2 ${
            filters.type === "eSim" ? "font-bold text-cyan-600" : ""
          }`}
          onClick={() =>
            handleFilterChange({
              type: "eSim",
              continent: undefined,
              country: undefined,
              category: undefined,
            })
          }
        >
          {t("eSim")}
        </button>
        {locale !== "en" && (
          <button
            className={`block mb-2 ${
              filters.type === "physical" ? "font-bold text-cyan-600" : ""
            }`}
            onClick={() =>
              handleFilterChange({
                type: "physical",
                continent: undefined,
                country: undefined,
                category: undefined,
              })
            }
          >
            {t("physicalSim")}
          </button>
        )}
      </div>

      {/* --- Chọn châu lục --- */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">{t("selectContinent")}:</h3>
        {continents.map((c: Continent) => (
          <button
            key={c.en}
            className={`block mb-1 ${
              filters.continent === c.en ? "font-bold text-cyan-600" : ""
            }`}
            onClick={() =>
              handleFilterChange({
                ...filters,
                continent: c.en,
                country: undefined,
                category: undefined,
              })
            }
          >
            {locale === "vi" ? c.vi : c.en}
          </button>
        ))}
      </div>

      {/* --- Chọn quốc gia --- */}
      <div className="mb-4">
        <h3 className="font-semibold mb-2">{t("selectCountry")}:</h3>
        {countries.map((c: Country) => (
          <button
            key={c.en}
            className={`block mb-1 ${
              filters.country === c.en ? "font-bold text-cyan-600" : ""
            }`}
            onClick={() =>
              handleFilterChange({
                ...filters,
                country: c.en,
                category: undefined,
              })
            }
          >
            {locale === "vi" ? c.vi : c.en}
          </button>
        ))}
      </div>

      {/* --- Danh mục sản phẩm --- */}
      <div>
        <h3 className="font-semibold mb-2">{t("categories")}:</h3>
        {categories.map((c: Category) => (
          <button
            key={c.code}
            className={`block mb-1 text-left ${
              filters.category === c.code ? "font-bold text-cyan-600" : ""
            }`}
            onClick={() =>
              handleFilterChange({
                ...filters,
                category: c.code,
              })
            }
          >
            {locale === "vi" ? c.displayName.vi : c.displayName.en}
          </button>
        ))}
      </div>
    </div>
  );
}
