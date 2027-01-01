/** The four sections of the store. Used as a discriminated key on products. */
export type CategoryId = "bags" | "jewelry" | "watches" | "scarves";

export interface Category {
  readonly id: CategoryId;
  readonly name: string;
  readonly tagline: string;
}

export interface Product {
  readonly id: string;
  readonly slug: string;
  readonly name: string;
  readonly category: CategoryId;
  /** Price in Egyptian pounds, always a whole number. */
  readonly price: number;
  /** Present only when the item is discounted. */
  readonly oldPrice?: number;
  readonly image: string;
  readonly description: string;
  readonly colors: readonly string[];
  readonly rating: number;
  readonly reviews: number;
  readonly inStock: boolean;
  readonly badge?: string;
}

/** A product as it lives inside the cart: a snapshot, not a reference. */
export interface CartLine {
  readonly productId: string;
  readonly slug: string;
  readonly name: string;
  readonly price: number;
  readonly image: string;
  readonly qty: number;
}

export type CartAction =
  | { readonly type: "add"; readonly product: Product; readonly qty: number }
  | { readonly type: "remove"; readonly productId: string }
  | { readonly type: "setQty"; readonly productId: string; readonly qty: number }
  | { readonly type: "clear" }
  | { readonly type: "hydrate"; readonly lines: readonly CartLine[] };

export interface CartTotals {
  readonly count: number;
  readonly subtotal: number;
  readonly shipping: number;
  readonly total: number;
}

export type SortKey = "featured" | "price-asc" | "price-desc" | "rating";
