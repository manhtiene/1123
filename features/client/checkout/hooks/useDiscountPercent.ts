// --- [Imports] ---
import useSWR from "swr";
import { getDiscountPercentByCode } from "../services/discountPercentService";

// --- [Helper: Validate mã giảm giá đúng định dạng SHGB + 6 số] ---
function isValidDiscountCode(code: string): boolean {
  return /^SHGB\d{6}$/.test(code);
}

// --- [Hook: Lấy phần trăm giảm giá] ---
export function useDiscountPercent(code: string) {
  const shouldFetch = isValidDiscountCode(code) && code.length > 0;

  // Always call useSWR - never conditionally
  const { data, error, isLoading } = useSWR(
    shouldFetch ? ["discount-percent", code] : null, // Pass null to disable fetching
    () => getDiscountPercentByCode(code),
    {
      revalidateOnFocus: false,
      revalidateOnReconnect: false,
      shouldRetryOnError: false,
    }
  );

  // Return different values based on validation, but always call the hook
  if (!shouldFetch) {
    return {
      discountPercent: 0,
      isValid: false,
      loading: false,
      error:
        code.length > 0 ? new Error("Mã giảm giá không đúng định dạng") : null,
    };
  }

  return {
    discountPercent: data ?? 0,
    isValid: true,
    loading: isLoading,
    error,
  };
}
