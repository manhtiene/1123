// --- [Navigation Type] ---
export interface NavigationConfig {
  logo: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  cart: {
    label: string;
    link: string;
    initialCount: number;
  };
  languages: {
    available: {
      code: string;
      name: string;
      flag: string;
    }[];
  };
}

// --- [Navigation Types] ---
export interface NavigationItem {
  name: string;
  link?: string;
  onClick?: () => void;
  subItems?: NavigationItem[];
}

export type MenuItem = NavigationItem;

// --- [Language Type] ---
export interface Language {
  code: string;
  name: string;
  flag: string;
}

// --- [Navigation Types] ---
export interface SubItem {
  name: string;
  onClick?: () => void;
  subItems?: SubItem[];
}
