import { normalizeContinentKey } from "@/features/client/home/services/homeService";
import { useQuery } from "@tanstack/react-query";
import { ProductService } from "../services/productService";
import type { ProductDetailResponse } from "../types/product-detail-type";
import { PaginationParams, ProductType } from "../types/product-type";

/**
 * Lấy chi tiết sản phẩm theo code.
 */
export const useProductDetail = (code: string) => {
  return useQuery<ProductDetailResponse>({
    queryKey: ["product-detail", code],
    queryFn: () => ProductService.getProductDetail(code),
    enabled: !!code,
  });
};

export const useProducts = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ["products", params],
    queryFn: () =>
      ProductService.getProducts(params).then((res) => res.data.data),
  });
};

export const useProductsByCategory = (
  categoryCode: string,
  params?: PaginationParams
) => {
  return useQuery({
    queryKey: ["products-by-category", categoryCode, params],
    queryFn: () =>
      ProductService.getProductsByCategory(categoryCode, params).then(
        (res) => res.data.data
      ),
    enabled: !!categoryCode,
  });
};

export const useProductsByCategoryType = (
  categoryType: string,
  params?: PaginationParams
) => {
  return useQuery({
    queryKey: ["products-by-category-type", categoryType, params],
    queryFn: () =>
      ProductService.getProductsByCategoryType(categoryType, params).then(
        (res) => res.data.data
      ),
    enabled: !!categoryType,
  });
};

export const useProductsByTypeAndContinent = (
  categoryType: string,
  continent: string,
  params?: PaginationParams
) => {
  return useQuery({
    queryKey: ["products-by-type-continent", categoryType, continent, params],
    queryFn: () =>
      ProductService.getProductsByTypeAndContinent(
        categoryType,
        continent,
        params
      ).then((res) => res.data.data),
    enabled: !!categoryType && !!continent,
  });
};

export const useContinents = (type: ProductType) => {
  return useQuery({
    queryKey: ["continents", type],
    queryFn: () =>
      ProductService.getContinents({ type }).then((res) => res.data.data),
    enabled: !!type,
  });
};

export const useCountries = (type: ProductType, continent: string) => {
  const continentKey = normalizeContinentKey(continent);

  return useQuery({
    queryKey: ["countries", type, continentKey],
    queryFn: () =>
      ProductService.getCountries({
        type,
        continent: continentKey || continent,
      }).then((res) => res.data.data),
    enabled: !!type && !!continent,
  });
};

export const useCategoriesByRegion = (params: {
  region?: string;
  continent?: string;
  type: ProductType;
}) => {
  return useQuery({
    queryKey: ["categories-by-region", params],
    queryFn: () =>
      ProductService.getCategoriesByRegion(params).then((res) => res.data.data),
  });
};

export const useProductsByTypeContinentCountry = (
  categoryType: string,
  continent: string,
  country: string,
  params?: PaginationParams
) => {
  return useQuery({
    queryKey: [
      "products-by-type-continent-country",
      categoryType,
      continent,
      country,
      params,
    ],
    queryFn: () =>
      ProductService.getProductsByTypeContinentCountry(
        categoryType,
        continent,
        country,
        params
      ).then((res) => res.data.data),
    enabled: !!categoryType && !!continent && !!country,
  });
};
