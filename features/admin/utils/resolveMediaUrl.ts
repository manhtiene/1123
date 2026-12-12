export const resolveMediaUrl = (url?: string): string => {
  if (!url) return "/placeholder.svg";
  const apiBase = process.env.NEXT_PUBLIC_IMAGE_URL || "";
  const baseUrl = apiBase.replace(/\/api$/, ""); // loại bỏ /api
  return url.startsWith("http") ? url : `${baseUrl}${url}`;
};
