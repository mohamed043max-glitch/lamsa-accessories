const currency = new Intl.NumberFormat("ar-EG", {
  style: "decimal",
  maximumFractionDigits: 0,
});

/** Formats a whole-pound amount the way Egyptian shoppers read it: ١٬٤٥٠ ج.م */
export function formatPrice(amount: number): string {
  return `${currency.format(amount)} ج.م`;
}

export function discountPercent(product: { price: number; oldPrice?: number }): number | null {
  if (product.oldPrice === undefined || product.oldPrice <= product.price) return null;
  return Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100);
}
