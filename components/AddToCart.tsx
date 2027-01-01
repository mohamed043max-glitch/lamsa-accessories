"use client";

import { useState } from "react";
import { useCart } from "./CartProvider";
import type { Product } from "@/lib/types";

export function AddToCart({ product }: { readonly product: Product }): React.ReactNode {
  const { addItem } = useCart();
  const [qty, setQty] = useState(1);

  return (
    <div className="buy-row">
      <div className="qty-control large">
        <button type="button" onClick={() => setQty((value) => Math.max(1, value - 1))} aria-label="تقليل الكمية">
          −
        </button>
        <span>{qty}</span>
        <button type="button" onClick={() => setQty((value) => Math.min(20, value + 1))} aria-label="زيادة الكمية">
          +
        </button>
      </div>
      <button
        type="button"
        className="button primary grow"
        onClick={() => addItem(product, qty)}
        disabled={!product.inStock}
      >
        {product.inStock ? "أضيفي للسلة" : "غير متوفر حاليًا"}
      </button>
    </div>
  );
}
