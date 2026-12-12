import axiosInstance from "@/shared/lib/axios";
import { ProductType } from "../types/product-type";

interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
}

export const ProductService = {
  // --- Lấy danh sách sản phẩm ---
  getProducts: (params?: PaginationParams) => {
    return axiosInstance.get("/products", { params });
  },

  // --- Lấy chi tiết sản phẩm ---
  getProductDetail: (code: string) => {
    return axiosInstance.get(`/products/${code}`).then((res) => res.data.data);
  },

  // --- Lấy sản phẩm theo danh mục ---
  getProductsByCategory: (
    productCategoryCode: string,
    params?: PaginationParams
  ) => {
    return axiosInstance.get(`/products/category/${productCategoryCode}`, {
      params,
    });
  },

  // --- Lấy sản phẩm theo loại danh mục ---
  getProductsByCategoryType: (
    categoryType: string,
    params?: PaginationParams
  ) => {
    return axiosInstance.get(`/products/type/${categoryType}`, { params });
  },

  // --- Lấy sản phẩm theo loại và châu lục ---
  getProductsByTypeAndContinent: (
    categoryType: string,
    continent: string,
    params?: PaginationParams
  ) => {
    return axiosInstance.get(
      `/products/type/${categoryType}/continent/${continent}`,
      { params }
    );
  },

  // --- Lấy danh sách châu lục ---
  getContinents: (params: { type: ProductType }) => {
    return axiosInstance.get("/product-categories/continents", { params });
  },

  // --- Lấy danh sách quốc gia ---
  getCountries: (params: { type: ProductType; continent: string }) => {
    return axiosInstance.get("/product-categories/countries", { params });
  },

  // --- Lấy danh mục theo khu vực ---
  getCategoriesByRegion: (params: {
    region?: string;
    continent?: string;
    type: ProductType;
  }) => {
    return axiosInstance.get("/product-categories/by-region", { params });
  },

  // --- Lấy sản phẩm theo loại, châu lục và quốc gia ---
  getProductsByTypeContinentCountry: (
    categoryType: string,
    continent: string,
    country: string,
    params?: PaginationParams
  ) => {
    return axiosInstance.get(
      `/products/type/${categoryType}/continent/${continent}/country/${country}`,
      { params }
    );
  },
};
