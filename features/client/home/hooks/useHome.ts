import useSWR from "swr";
import {
  getContinentsByType,
  getProductsByCategoryType,
  getProductsByTypeAndContinent,
  searchProducts,
} from "../services/homeService";

export function useProductsByCategoryType(
  categoryType: string,
  params?: { page?: number; limit?: number; sortBy?: string }
) {
  const { data, error, isLoading, mutate } = useSWR(
    [`products-type`, categoryType, params],
    () => getProductsByCategoryType(categoryType, params)
  );

  return {
    products: data?.data.items || [],
    total: data?.data.total || 0,
    page: data?.data.page || params?.page || 1,
    limit: data?.data.limit || params?.limit || 10,
    loading: isLoading,
    error,
    mutate,
  };
}

export function useProductsByTypeAndContinent(
  categoryType: string,
  continent: string,
  params?: { page?: number; limit?: number; sortBy?: string }
) {
  const shouldFetch = Boolean(categoryType && continent);

  const { data, error, isLoading, mutate } = useSWR(
    shouldFetch
      ? [
          `products-type-continent`,
          categoryType,
          continent,
          JSON.stringify(params),
        ]
      : null,
    () => getProductsByTypeAndContinent(categoryType, continent, params),
    {
      revalidateOnMount: true,
      revalidateIfStale: true,
    }
  );

  return {
    products: data?.data?.items || [],
    total: data?.data?.total || 0,
    page: data?.data?.page || params?.page || 1,
    limit: data?.data?.limit || params?.limit || 10,
    loading: isLoading,
    error,
    mutate,
  };
}

export function useContinentsByType(type: string, sortBy?: string) {
  const { data, error, isLoading, mutate } = useSWR(
    [`continents-by-type`, type, sortBy],
    () => getContinentsByType(type, sortBy)
  );

  return {
    continents: data?.data || [],
    loading: isLoading,
    error,
    mutate,
  };
}

export function useSearchProducts(query: string) {
  const { data, error, isLoading, mutate } = useSWR(
    query ? [`search-products`, query] : null,
    () => searchProducts(query)
  );

  return {
    products: data?.data || [],
    loading: isLoading,
    error,
    mutate,
  };
}
