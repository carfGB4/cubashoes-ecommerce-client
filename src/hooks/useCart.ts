import { useEffect, useState } from 'react';
import { CART_STORAGE_KEY } from '../config/constants.js';
import { cartSchema } from '../schemas/api.js';
import type { CartItem, Product } from '../types/domain.js';

export interface CartApi {
  items: CartItem[];
  count: number;
  subtotal: number;
  addItem: (product: Product, size: string) => void;
  changeQuantity: (productId: string, size: string, delta: number) => void;
  removeItem: (productId: string, size: string) => void;
  clear: () => void;
}

/** Lee el carrito guardado; si el contenido no tiene la forma esperada, empieza vacío. */
function loadCart(): CartItem[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) ?? '[]');
    const parsed = cartSchema.safeParse(raw);
    return parsed.success ? parsed.data : [];
  } catch {
    return [];
  }
}

const isSameLine = (item: CartItem, productId: string, size: string): boolean =>
  item.product.id === productId && item.size === size;

export function useCart(): CartApi {
  const [items, setItems] = useState<CartItem[]>(loadCart);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

  function addItem(product: Product, size: string): void {
    setItems((current) => {
      const found = current.find((item) => isSameLine(item, product.id, size));
      if (found) {
        return current.map((item) => (item === found
          ? { ...item, quantity: Math.min(item.quantity + 1, product.stock) }
          : item));
      }
      return [...current, { product, size, quantity: 1 }];
    });
  }

  function changeQuantity(productId: string, size: string, delta: number): void {
    setItems((current) => current
      .map((item) => (isSameLine(item, productId, size)
        ? { ...item, quantity: Math.min(item.product.stock, Math.max(0, item.quantity + delta)) }
        : item))
      .filter((item) => item.quantity > 0));
  }

  function removeItem(productId: string, size: string): void {
    setItems((current) => current.filter((item) => !isSameLine(item, productId, size)));
  }

  function clear(): void {
    setItems([]);
  }

  return { items, count, subtotal, addItem, changeQuantity, removeItem, clear };
}
