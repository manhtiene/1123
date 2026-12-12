// --- [Imports] ---
import axiosInstance from "@/shared/lib/axios";

// --- [API: Lấy phần trăm giảm giá theo mã code] ---
export async function getDiscountPercentByCode(code: string): Promise<number> {
  const res = await axiosInstance.get("/discounts/percent", {
    params: { code },
  });
  return res.data.data.discountPercent;
}
