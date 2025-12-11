
export interface PriceVariant {
  label: string;
  price: number;
}

export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price?: number;
  variants?: PriceVariant[];
  category: 'pizza' | 'burger' | 'shawarma' | 'starter' | 'wings';
  image: string;
  videoUrl?: string; // For the video feature
  isPopular?: boolean;
}

export interface Deal {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface VideoContent {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string; // Placeholder for actual video source or embed
}

export interface CartItem {
  cartId: string;
  id: string;
  name: string;
  price: number;
  image: string;
  variantLabel?: string;
  quantity: number;
}
