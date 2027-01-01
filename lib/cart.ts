import type { CartAction, CartLine, CartTotals, Product } from "./types";

export const CART_STORAGE_KEY = "lamsa-cart-v1";
export const FREE_SHIPPING_THRESHOLD = 1500;
export const SHIPPING_FEE = 60;

export function cartReducer(state: readonly CartLine[], action: CartAction): readonly CartLine[] {
  switch (action.type) {
    case "add": {
      const existing = state.find((line) => line.productId === action.product.id);
      if (existing) {
        return state.map((line) =>
          line.productId === action.product.id
            ? { ...line, qty: clampQty(line.qty + action.qty) }
            : line,
        );
      }
      return [...state, toLine(action.product, action.qty)];
    }
    case "remove":
      return state.filter((line) => line.productId !== action.productId);
    case "setQty": {
      if (action.qty <= 0) {
        return state.filter((line) => line.productId !== action.productId);
      }
      return state.map((line) =>
        line.productId === action.productId ? { ...line, qty: clampQty(action.qty) } : line,
      );
    }
    case "clear":
      return [];
    case "hydrate":
      return action.lines.filter(isCartLine);
  }
}

function clampQty(qty: number): number {
  return Math.min(Math.max(Math.trunc(qty), 1), 20);
}

function toLine(product: Product, qty: number): CartLine {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    price: product.price,
    image: product.image,
    qty: clampQty(qty),
  };
}

export function cartTotals(lines: readonly CartLine[]): CartTotals {
  const subtotal = lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  const count = lines.reduce((sum, line) => sum + line.qty, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  return { count, subtotal, shipping, total: subtotal + shipping };
}

/** Reads the saved cart, ignoring anything that does not match the current shape. */
export function readStoredCart(): readonly CartLine[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (raw === null) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isCartLine) : [];
  } catch {
    return [];
  }
}

export function writeStoredCart(lines: readonly CartLine[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(lines));
  } catch {
    // Private mode or a full quota: the cart still works for this session.
  }
}

function isCartLine(value: unknown): value is CartLine {
  if (typeof value !== "object" || value === null) return false;
  const line = value as Record<string, unknown>;
  return (
    typeof line.productId === "string" &&
    typeof line.slug === "string" &&
    typeof line.name === "string" &&
    typeof line.price === "number" &&
    typeof line.image === "string" &&
    typeof line.qty === "number" &&
    line.qty > 0
  );
}
