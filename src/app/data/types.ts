export type Screen = "splash" | "home" | "detail" | "cart" | "payment" | "tracking" | "profile" | "history" | "story";

export type Category = "todos" | "frutas" | "especiais" | "cremes";

export type DietaryTag = "vegano" | "sem-lactose" | "organico" | "sem-gluten" | "artesanal";

export type ViewMode = "auto" | "desktop" | "mobile";

export type PortionSize = "copinho" | "casquinha" | "pote-500" | "pote-1000";

export interface PortionOption {
  id: PortionSize;
  name: string;
  weight: string;
  priceMultiplier: number;
}

export interface FlavorReview {
  name: string;
  date: string;
  rating: number;
  text: string;
  color: string;
}

export interface SensoryProfile {
  sweetness: number;   // 1 to 5
  acidity: number;     // 1 to 5
  creaminess: number;  // 1 to 5
  intensity: number;   // 1 to 5
}

export interface Flavor {
  id: number;
  name: string;
  tagline: string;
  price: number;
  color: string;
  textColor?: string;
  dark: boolean;
  description: string;
  origin: string;
  originRegion: string;
  ingredients: string[];
  dietary: DietaryTag[];
  sensory: SensoryProfile;
  rating: number;
  reviewsCount: number;
  reviewsList: FlavorReview[];
  category: Category;
  badge?: string;
}

export interface CartItem {
  flavorId: number;
  qty: number;
  size?: PortionSize;
}

export interface UserProfile {
  name: string;
  email?: string;
  phone?: string;
  street: string;
  complement: string;
  neighborhood: string;
  city: string;
  savedCards?: {
    id: string;
    brand: "visa" | "mastercard";
    last4: string;
    expiry: string;
  }[];
}

export interface Order {
  id: string;
  date: Date;
  items: CartItem[];
  total: number;
  status: "entregue" | "em andamento" | "preparando";
  paymentMethod: "pix" | "cartao" | "voucher";
  address: string;
}
