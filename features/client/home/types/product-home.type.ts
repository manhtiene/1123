export type Product = {
  code: string;
  name: {
    vi: string;
    en: string;
  };
  cover: {
    mediaCode: string;
    url: string;
  };
  priceRange: {
    vnd: { min: number; max: number };
    usd: { min: number; max: number };
  };
};
