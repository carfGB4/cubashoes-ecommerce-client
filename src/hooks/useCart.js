import { useEffect, useState } from 'react';
import { CART_STORAGE_KEY } from '../config/constants.js';

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

const isSameLine = (item, productId, size) => item.product.id === productId && item.size === size;

export function useCart() {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.product.price) * item.quantity, 0);

  function addItem(product, size) {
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

  function changeQuantity(productId, size, delta) {
    setItems((current) => current
      .map((item) => (isSameLine(item, productId, size)
        ? { ...item, quantity: Math.min(item.product.stock, Math.max(0, item.quantity + delta)) }
        : item))
      .filter((item) => item.quantity > 0));
  }

  function removeItem(productId, size) {
    setItems((current) => current.filter((item) => !isSameLine(item, productId, size)));
  }

  function clear() {
    setItems([]);
  }

  return { items, count, subtotal, addItem, changeQuantity, removeItem, clear };
}
