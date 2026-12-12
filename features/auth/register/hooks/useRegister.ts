"use client";
import { register as registerService } from "@/features/auth/register/services/RegisterService";
import { fetchWithAuth } from "@/shared/lib/fetcher";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function useRegister() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const register = async ({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) => {
    setLoading(true);
    setError(null);
    try {
      // --- 📦 RegisterService: Gửi yêu cầu đăng ký người dùng mới ---
      const response = await registerService({ email, password });

      if (response.errorCode === null) {
        // Gọi API /api/me để lấy thông tin user
        const userRes = await fetchWithAuth("/api/me", {
          credentials: "include",
        });
        const userData = await userRes.json();

        if (userData?.roles) {
          const isAdmin = userData.roles.some((r: string) => r !== "user");
          router.push(isAdmin ? "/wfourtech" : "/");
        } else {
          router.push("/tai-khoan/dang-nhap");
        }
      } else {
        setError(response.message || "Đăng ký thất bại");
      }
    } catch (err: any) {
      setError(err?.response?.message || "Lỗi không xác định khi đăng ký");
    } finally {
      setLoading(false);
    }
  };

  return { register, loading, error };
}
