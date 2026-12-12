"use client";
import { useEffect, useState } from "react";
import { fetchWithAuth } from "../lib/fetcher";

export const useAuthInit = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const refresh = async () => {
      try {
        await fetchWithAuth(
          `${process.env.NEXT_PUBLIC_API_URL}/auth/re-access-token`,
          {
            method: "POST",
            credentials: "include",
          }
        );
      } catch (err) {
        // silent fail
      } finally {
        setLoading(false);
      }
    };

    refresh();
  }, []);

  return { loading };
};
