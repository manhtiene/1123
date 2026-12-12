// // --- page.tsx ---

"use client";

import ProductList from "@/features/client/product/components/productList/ProductList";
import { useProductFilter } from "@/features/client/product/contexts/ProductFilterContext";
import {
  useProducts,
  useProductsByCategory,
  useProductsByCategoryType,
  useProductsByTypeAndContinent,
  useProductsByTypeContinentCountry,
} from "@/features/client/product/hooks/useProduct";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export default function ProductPage() {
  const { filters } = useProductFilter();
  const router = useRouter();
  const searchParams = useSearchParams();

  const pageParam = parseInt(searchParams.get("page") || "1", 10);
  const limit = 12; // Số sản phẩm/trang
  const [page, setPage] = useState(pageParam);

  const params = { page, limit };

  const useResolvedProducts = (filters: any, params: any) => {
    const resByCategory = useProductsByCategory(filters.category, params);
    const resByTypeContinentCountry = useProductsByTypeContinentCountry(
      filters.type,
      filters.continent,
      filters.country
    );
    const resByTypeContinent = useProductsByTypeAndContinent(
      filters.type,
      filters.continent
    );
    const resByType = useProductsByCategoryType(filters.type);
    const resDefault = useProducts(params);

    if (filters.category) return resByCategory;
    if (filters.country) return resByTypeContinentCountry;
    if (filters.continent) return resByTypeContinent;
    if (filters.type) return resByType;
    return resDefault;
  };

  const queryResult = useResolvedProducts(filters, params);

  const { data, isLoading } = queryResult;
  const products = Array.isArray(data?.items) ? data.items : [];
  const total = data?.total ?? 0;
  const totalPages = Math.ceil(total / limit);

  const goToPage = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) {
      setPage(newPage);
      router.push(`?page=${newPage}`); // cập nhật URL
    }
  };

  return (
    <main className="min-h-screen flex flex-col">
      <div className="flex-grow">
        <ProductList products={products} loading={isLoading} />
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-auto py-6 flex justify-center items-center gap-4">
          <button
            onClick={() => goToPage(page - 1)}
            disabled={page === 1}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Trước
          </button>
          <span>
            Trang {page} / {totalPages}
          </span>
          <button
            onClick={() => goToPage(page + 1)}
            disabled={page === totalPages}
            className="px-3 py-1 border rounded disabled:opacity-50"
          >
            Sau
          </button>
        </div>
      )}
    </main>
  );
}
