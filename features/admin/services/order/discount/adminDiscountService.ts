import axiosInstance from "@/shared/lib/axios";

export interface CreateDiscountDto {
  discountPercent: number;
}

export interface Discount {
  code: string;
  discountPercent: number;
}

// Tạo mã giảm giá
export const createDiscount = (dto: CreateDiscountDto) => {
  return axiosInstance.post<Discount>("/discounts", dto).then((res) => res.data);
};

// Xoá mã giảm giá theo code
export const deleteDiscount = (code: string) => {
  return axiosInstance.delete<void>(`/discounts/${code}`).then((res) => res.data);
};

// Lấy tất cả mã giảm giá
export const getAllDiscounts = () => {
  return axiosInstance
    .get<{ message: string; data: Discount[]; errorCode: string | null }>(
      `/discounts/all`
    )
    .then((res) => res.data.data);
};
