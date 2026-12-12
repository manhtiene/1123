// frontend/app/[locale]/san-pham/chi-tiet/[code]/page.tsx
"use client";
import ProductDetail from "@/features/client/product/components/productDetail/ProductDetail";
import React from "react";

type PageParams = { code: string };

// Trang chi tiết sản phẩm
export default function ProductDetailPage({
  params,
}: {
  params: Promise<PageParams>;
}) {
  const { code } = React.use(params);
  return <ProductDetail productCode={code} />;
}
