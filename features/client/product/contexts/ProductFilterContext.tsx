"use client";

import { ProductType } from "@/features/client/product/types/product-type";
import { createContext, useContext, useState } from "react";

interface ProductFilter {
  type: ProductType;
  continent: string;
  country: string;
  category: "";
}

interface ProductFilterContextValue {
  filters: ProductFilter;
  setFilters: (filters: ProductFilter) => void;
}

const ProductFilterContext = createContext<ProductFilterContextValue | null>(
  null
);

export const useProductFilter = () => {
  const context = useContext(ProductFilterContext);
  if (!context) {
    throw new Error(
      "useProductFilter phải được dùng trong ProductFilterProvider"
    );
  }
  return context;
};

export const ProductFilterProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [filters, setFilters] = useState<ProductFilter>({
    type: "eSim",
    continent: "",
    country: "",
    category: "",
  });

  return (
    <ProductFilterContext.Provider value={{ filters, setFilters }}>
      {children}
    </ProductFilterContext.Provider>
  );
};
