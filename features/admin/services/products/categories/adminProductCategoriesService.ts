import {
  AdminProductCategory,
  CreateProductCategoryDto,
  UpdateProductCategoryDto,
} from "@/features/admin/types/products/categories/adminProductCategories.types";
import axiosInstance from "@/shared/lib/axios";

export const adminProductCategoriesService = {
  create: (dto: CreateProductCategoryDto) => {
    return axiosInstance.post("/product-categories", dto);
  },

  update: (code: string, dto: UpdateProductCategoryDto) => {
    return axiosInstance.patch(`/product-categories/${code}`, dto);
  },

  delete: (code: string) => {
    return axiosInstance.delete(`/product-categories/${code}`);
  },

  getListForAdmin: (sortBy?: string) => {
    return axiosInstance.get<{
      message: string;
      data: AdminProductCategory[];
    }>("/product-categories/admin", {
      params: { sortBy },
    });
  },

  getDetail: (code: string) => {
    return axiosInstance.get<AdminProductCategory>(`/product-categories/${code}`);
  },
};
