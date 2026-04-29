import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  quantity: number;
  customization: {
    photo?: File | null;
    photoPreview?: string;
    names?: string;
    message?: string;
    specialDate?: string;
    additionalNotes?: string;
  };
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  pincode: string;
  state: string;
}

let cart: CartItem[] = [];
let listeners: (() => void)[] = [];

function notifyListeners() {
  listeners.forEach((fn) => fn());
}

export function subscribeToCart(fn: () => void) {
  listeners.push(fn);
  return () => {
    listeners = listeners.filter((l) => l !== fn);
  };
}

export function getCart(): CartItem[] {
  return [...cart];
}

export function addToCart(item: CartItem) {
  const existing = cart.find((c) => c.product.id === item.product.id);
  if (existing) {
    existing.quantity += item.quantity;
    existing.customization = item.customization;
  } else {
    cart.push({ ...item });
  }
  notifyListeners();
}

export function removeFromCart(productId: string) {
  cart = cart.filter((c) => c.product.id !== productId);
  notifyListeners();
}

export function updateQuantity(productId: string, quantity: number) {
  const item = cart.find((c) => c.product.id === productId);
  if (item) {
    item.quantity = Math.max(1, quantity);
    notifyListeners();
  }
}

export function clearCart() {
  cart = [];
  notifyListeners();
}

export function getCartTotal(): number {
  return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
}

export function getCartCount(): number {
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}
