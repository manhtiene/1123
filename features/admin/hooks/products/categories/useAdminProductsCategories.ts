import { adminProductCategoriesService } from "@/features/admin/services/products/categories/adminProductCategoriesService";
import {
  CreateProductCategoryDto,
  UpdateProductCategoryDto,
} from "@/features/admin/types/products/categories/adminProductCategories.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// --- [Hook lấy danh sách danh mục] ---
export function useAdminProductCategories(sortBy?: string) {
  return useQuery({
    queryKey: ["admin-product-categories", sortBy],
    queryFn: () =>
      adminProductCategoriesService
        .getListForAdmin(sortBy)
        .then((res) => res.data.data),
  });
}

// --- [Hook lấy chi tiết danh mục] ---
export function useAdminProductCategoryDetail(code: string) {
  return useQuery({
    queryKey: ["admin-product-category", code],
    queryFn: () =>
      adminProductCategoriesService.getDetail(code).then((res) => res.data),
    enabled: !!code,
  });
}

// --- [Hook tạo danh mục] ---
export function useCreateAdminProductCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateProductCategoryDto) =>
      adminProductCategoriesService.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-product-categories"] });
    },
  });
}

// --- [Hook cập nhật danh mục] ---
export function useUpdateAdminProductCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      code,
      dto,
    }: {
      code: string;
      dto: UpdateProductCategoryDto;
    }) => adminProductCategoriesService.update(code, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-product-categories"] });
    },
  });
}

// --- [Hook xoá danh mục] ---
export function useDeleteAdminProductCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code: string) => adminProductCategoriesService.delete(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-product-categories"] });
    },
  });
}
