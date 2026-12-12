import {
  CreateProductVariantDto,
  UpdateProductVariantDto,
} from "@/features/admin/types/products/variants/adminProductVariants.types";
import axiosInstance from "@/shared/lib/axios";

export const adminProductVariantsService = {
  // --- [API: Lấy danh sách biến thể] ---
  getVariantsForAdmin: (productCode: string) => {
    return axiosInstance.get(`/product-variants/${productCode}/admin`);
  },

  // --- [API: Tạo biến thể] ---
  createVariant: (
    productCode: string,
    dto: CreateProductVariantDto | CreateProductVariantDto[]
  ) => {
    return axiosInstance.post(`/product-variants/${productCode}`, dto);
  },

  // --- [API: Cập nhật biến thể] ---
  updateVariant: (
    productCode: string,
    dto: UpdateProductVariantDto | UpdateProductVariantDto[]
  ) => {
    return axiosInstance.patch(`/product-variants/${productCode}`, dto);
  },

  // --- [API: Xoá biến thể] ---
  deleteVariant: (productCode: string, code?: string) => {
    return axiosInstance.delete(`/product-variants/${productCode}`, {
      params: code ? { code } : {},
    });
  },
};
