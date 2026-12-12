export interface LocalizedText {
  vi: string;
  en: string;
}

export interface ShippingConfig {
  region: string;
  expressAvailable: boolean;
  expressNote: string;
  shipTimeDays: string;
  shipFeeNote: string;
}

export interface ProductCategory {
  code: string;
  name: LocalizedText;
  slug: LocalizedText;
  description?: LocalizedText;
  displayName?: string;
  networkName: string;
  continent: LocalizedText;
  regions: LocalizedText[];
  apn?: string;
  type: "ESim" | "Sim";
  supportTikTokIOS: boolean;
  canRenew: boolean;
  shipping?: ShippingConfig | null;
  isActive: boolean;
  isDeleted: boolean;
  deletedAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

// Interface for the raw product data returned by /products and /products/category APIs
export interface ProductApiRaw {
  _id: string; // Unique ID from MongoDB
  code: string; // Product code, can be used as ID
  name: LocalizedText; // Now directly storing LocalizedText
  cover?: {
    url: string;
    mediaCode: string;
  };
  priceRange: {
    min: number;
    max: number;
  };
  // Add any other fields that the /products API might return directly
}

// Product interface for the Esim.tsx component, adapted to fit its display needs
export interface Product {
  id: string; // Using 'code' from API as id
  name: LocalizedText; // <--- CHANGED: Now stores the full LocalizedText object
  minPriceVND: number;
  maxPriceVND: number;
  minPriceUSD: number; // Calculated from VND
  maxPriceUSD: number; // Calculated from VND
  sold: number; // Dummy value, not from API
  isBestSeller: boolean; // Dummy value, not from API
  image: string; // URL for product image
  continent: string; // Derived from category or set to 'all' for general products
  country: string; // Dummy value, not from API
  carrier: string; // Dummy value, not from API
  productCategoryCode?: string; // Optional: to link back to the category if needed
}

export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string; // e.g., 'createdAtDesc'
}

export interface StandardResponse<T> {
  data: T;
  message: string;
  status: number;
  errorCode?: string | null;
}

// New interface for continent data structure
export interface ContinentData {
  [key: string]: {
    esim: string[];
    physical: string[];
  };
}
