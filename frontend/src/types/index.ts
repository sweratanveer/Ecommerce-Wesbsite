export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  discountPrice?: number;
  gender?: string;
  isFeatured: boolean;
  stock: number;
  categoryId: string;
  category?: { id: string; name: string };
  brand?: { id: string; name: string };
  images: { id: string; url: string; isPrimary: boolean }[];
  variants: { id: string; size?: string; color?: string; stock: number }[];
  reviews?: Review[];
}

export interface Review {
  id: string;
  rating: number;
  comment?: string;
  user?: { name: string };
  createdAt: string;
}

export interface CartItem {
  id: string;
  productId: string;
  product: Product;
  quantity: number;
  variantId?: string;
}

export interface Cart {
  id: string;
  items: CartItem[];
}

export interface WishlistItem {
  id: string;
  productId: string;
  product: Product;
}

export interface Order {
  id: string;
  status: string;
  subtotal: number;
  shippingFee: number;
  tax: number;
  discount: number;
  total: number;
  createdAt: string;
  items: { id: string; product: Product; quantity: number; price: number }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'CUSTOMER' | 'ADMIN';
}
