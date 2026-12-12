// lib/fetcher.ts
export const fetchWithAuth = async (
  input: RequestInfo,
  init: RequestInit = {}
) => {
  const res = await fetch(input, {
    ...init,
    credentials: "include", // luôn include cookie
  });

  if (res.status === 401) {
    // Thử refresh lại token
    await fetch(
      `${process.env.NEXT_PUBLIC_API_BASE_URL}/auth/re-access-token`,
      {
        method: "POST",
        credentials: "include",
      }
    );

    // Gọi lại request
    return fetch(input, {
      ...init,
      credentials: "include",
    });
  }

  return res;
};
