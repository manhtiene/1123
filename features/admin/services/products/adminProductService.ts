import {
  AdminProduct,
  CreateProductDto,
  ProductDetailResponse,
  UpdateProductDto,
} from "@/features/admin/types/products/adminProducts.types";
import axiosInstance from "@/shared/lib/axios";

export const adminProductService = {
  // --- [Tạo sản phẩm] ---
  create: (dto: CreateProductDto) => {
    return axiosInstance.post("/products", dto);
  },

  // --- [Cập nhật sản phẩm] ---
  update: (code: string, dto: UpdateProductDto) => {
    return axiosInstance.patch(`/products/${code}`, dto);
  },

  // --- [Xoá sản phẩm] ---
  delete: (code: string) => {
    return axiosInstance.delete(`/products/${code}`);
  },

  // --- [Lấy danh sách sản phẩm toàn bộ] ---
  getListForAdmin: (params: {
    page: number;
    limit: number;
    sortBy?: string;
  }) => {
    return axiosInstance.get<{
      message: string;
      data: { items: AdminProduct[]; total: number };
    }>("/products/admin", {
      params,
    });
  },

  // --- [Lấy danh sách sản phẩm theo danh mục] ---
  getByCategoryForAdmin: (
    productCategoryCode: string,
    params: { page: number; limit: number; sortBy?: string }
  ) => {
    return axiosInstance.get<{ message: string; data: AdminProduct[] }>(
      `/products/admin/category/${productCategoryCode}`,
      { params }
    );
  },

  // Thêm service lấy chi tiết sản phẩm theo code
  getProductDetail: (code: string) => {
    return axiosInstance.get<{
      message: string;
      data: ProductDetailResponse["data"];
    }>(`/products/${code}`);
  },
};
