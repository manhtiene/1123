import {
  createDiscount,
  CreateDiscountDto,
  deleteDiscount,
  Discount,
  getAllDiscounts,
} from "@/features/admin/services/order/discount/adminDiscountService";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

// --- Lấy danh sách mã giảm giá ---
export const useAdminDiscounts = () => {
  return useQuery<Discount[]>({
    queryKey: ["admin-discounts"],
    queryFn: getAllDiscounts,
  });
};

// --- Tạo mới mã giảm giá ---
export const useCreateAdminDiscount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dto: CreateDiscountDto) => createDiscount(dto),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-discounts"] });
    },
  });
};

// --- Xoá mã giảm giá ---
export const useDeleteAdminDiscount = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (code: string) => deleteDiscount(code),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-discounts"] });
    },
  });
};
