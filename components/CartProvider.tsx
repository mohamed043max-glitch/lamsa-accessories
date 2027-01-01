"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { cartReducer, cartTotals, readStoredCart, writeStoredCart } from "@/lib/cart";
import type { CartLine, CartTotals, Product } from "@/lib/types";

interface CartContextValue {
  readonly lines: readonly CartLine[];
  readonly totals: CartTotals;
  readonly isOpen: boolean;
  readonly openCart: () => void;
  readonly closeCart: () => void;
  readonly addItem: (product: Product, qty?: number) => void;
  readonly removeItem: (productId: string) => void;
  readonly setQty: (productId: string, qty: number) => void;
  readonly clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { readonly children: ReactNode }): ReactNode {
  const [lines, dispatch] = useReducer(cartReducer, [] as readonly CartLine[]);
  const [isOpen, setIsOpen] = useState(false);
  const hydrated = useRef(false);

  useEffect(() => {
    dispatch({ type: "hydrate", lines: readStoredCart() });
    hydrated.current = true;
  }, []);

  useEffect(() => {
    if (!hydrated.current) return;
    writeStoredCart(lines);
  }, [lines]);

  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback((product: Product, qty = 1) => {
    dispatch({ type: "add", product, qty });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((productId: string) => {
    dispatch({ type: "remove", productId });
  }, []);

  const setQty = useCallback((productId: string, qty: number) => {
    dispatch({ type: "setQty", productId, qty });
  }, []);

  const clearCart = useCallback(() => dispatch({ type: "clear" }), []);

  const totals = useMemo(() => cartTotals(lines), [lines]);

  const value = useMemo<CartContextValue>(
    () => ({
      lines,
      totals,
      isOpen,
      openCart,
      closeCart,
      addItem,
      removeItem,
      setQty,
      clearCart,
    }),
    [lines, totals, isOpen, openCart, closeCart, addItem, removeItem, setQty, clearCart],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (context === null) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return context;
}
