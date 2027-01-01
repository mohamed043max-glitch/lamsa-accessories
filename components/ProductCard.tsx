"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "./CartProvider";
import { formatPrice, discountPercent } from "@/lib/format";
import type { Product } from "@/lib/types";

interface ProductCardProps {
  readonly product: Product;
  readonly priority?: boolean;
}

export function ProductCard({ product, priority = false }: ProductCardProps): React.ReactNode {
  const { addItem } = useCart();
  const discount = discountPercent(product);

  return (
    <article className="product-card">
      <Link href={`/product/${product.slug}/`} className="card-media">
        <Image
          src={product.image}
          alt={product.name}
          fill
          priority={priority}
          sizes="(max-width: 640px) 32vw, (max-width: 1100px) 24vw, 260px"
        />
        {product.badge !== undefined && <span className="card-badge">{product.badge}</span>}
        {discount !== null && (
          <span className="card-discount" dir="ltr">
            -{discount}%
          </span>
        )}
        {!product.inStock && <span className="card-out">خلص</span>}
      </Link>

      <div className="card-body">
        <Link href={`/product/${product.slug}/`} className="card-name">
          {product.name}
        </Link>
        <div className="card-rating" aria-label={`تقييم ${product.rating} من ٥`}>
          <span aria-hidden="true">★</span>
          <span>{product.rating.toFixed(1)}</span>
          <span className="card-reviews">({product.reviews})</span>
        </div>
        <div className="card-footer">
          <div className="card-prices">
            <span className="price">{formatPrice(product.price)}</span>
            {product.oldPrice !== undefined && (
              <span className="old-price">{formatPrice(product.oldPrice)}</span>
            )}
          </div>
          <button
            type="button"
            className="card-add"
            onClick={() => addItem(product)}
            disabled={!product.inStock}
            aria-label={`أضيفي ${product.name} للسلة`}
          >
            {product.inStock ? "أضيفي" : "نفدت"}
          </button>
        </div>
      </div>
    </article>
  );
}
