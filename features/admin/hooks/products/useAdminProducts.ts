import { adminProductService } from "@/features/admin/services/products/adminProductService";
import {
  AdminProduct,
  CreateProductDto,
  ProductDetailResponse,
  UpdateProductDto,
} from "@/features/admin/types/products/adminProducts.types";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// --- [Hook lấy danh sách sản phẩm toàn bộ] ---
export function useAdminProducts(params: {
  page: number;
  limit: number;
  sortBy?: string;
}) {
  return useQuery<{
    items: AdminProduct[];
    total: number;
  }>({
    queryKey: ["admin-products", params],
    queryFn: () =>
      adminProductService.getListForAdmin(params).then((res) => res.data.data),
  });
}

// --- [Hook lấy sản phẩm theo danh mục] ---
export function useAdminProductsByCategory(
  productCategoryCode: string,
  params: { page: number; limit: number; sortBy?: string }
) {
  return useQuery({
    queryKey: ["admin-products-category", productCategoryCode, params],
    queryFn: () =>
      adminProductService
        .getByCategoryForAdmin(productCategoryCode, params)
        .then((res) => res.data.data),
    enabled: !!productCategoryCode,
  });
}

// --- [Hook tạo sản phẩm] ---
export function useCreateAdminProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateProductDto) => adminProductService.create(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    },
  });
}

// --- [Hook cập nhật sản phẩm] ---
export function useUpdateAdminProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ code, dto }: { code: string; dto: UpdateProductDto }) =>
      adminProductService.update(code, dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    },
  });
}

// --- [Hook xoá sản phẩm] ---
export function useDeleteAdminProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code: string) => adminProductService.delete(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    },
  });
}

// --- [Hook lấy chi tiết sản phẩm theo code] ---
export function useAdminProductDetail(code: string, enabled: boolean = true) {
  return useQuery<ProductDetailResponse["data"]>({
    queryKey: ["admin-product-detail", code],
    queryFn: () =>
      adminProductService.getProductDetail(code).then((res) => res.data.data),
    enabled: !!code && enabled,
  });
}
