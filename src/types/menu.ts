export type DietaryType = "veg" | "non-veg" | "all";

export type PortionType = "mandi" | "biryani" | "standard";

export interface MenuCategory {
  id: string;
  name: string;
  cuisine: "Indian" | "Chinese" | "Middle Eastern" | "Fusion";
  totalIdentifiedCount?: number;
  portionType: PortionType;
  portions: string[];
  statusNote: string;
}

export interface MenuItem {
  id: string;
  name: string;
  categoryId: string;
  cuisine: "Indian" | "Chinese" | "Middle Eastern" | "Fusion";
  dietary: DietaryType;
  signature: boolean;
  image?: string;
  description?: string;
  portions?: string[];
}

export interface MenuDatabase {
  categories: MenuCategory[];
  items: MenuItem[];
}

export interface CartItem {
  key: string;
  itemId: string;
  name: string;
  categoryId: string;
  dietary: DietaryType;
  portion: string;
  quantity: number;
  instructions?: string;
  image?: string;
}

export type OrderType = "Dine-In" | "Takeaway" | "Delivery";
