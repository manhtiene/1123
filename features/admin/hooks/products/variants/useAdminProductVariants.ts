import { adminProductVariantsService } from "@/features/admin/services/products/variants/adminProductVariantsService";
import {
  CreateProductVariantDto,
  UpdateProductVariantDto,
} from "@/features/admin/types/products/variants/adminProductVariants.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// --- [Hook lấy danh sách biến thể theo productCode] ---
export function useAdminProductVariants(productCode: string) {
  return useQuery({
    queryKey: ["admin-product-variants", productCode],
    queryFn: () =>
      adminProductVariantsService
        .getVariantsForAdmin(productCode)
        .then((res) => res.data),
    enabled: !!productCode,
  });
}

// --- [Hook tạo biến thể] ---
export function useCreateAdminProductVariant(productCode: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateProductVariantDto | CreateProductVariantDto[]) =>
      adminProductVariantsService.createVariant(productCode, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-product-variants", productCode],
      });
    },
  });
}

// --- [Hook cập nhật biến thể] ---
export function useUpdateAdminProductVariant(productCode: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: UpdateProductVariantDto | UpdateProductVariantDto[]) =>
      adminProductVariantsService.updateVariant(productCode, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-product-variants", productCode],
      });
    },
  });
}

// --- [Hook xoá biến thể] ---
export function useDeleteAdminProductVariant(productCode: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code?: string) =>
      adminProductVariantsService.deleteVariant(productCode, code),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["admin-product-variants", productCode],
      });
    },
  });
}
