"use client";

import { useDeferredValue, useMemo, useState } from "react";
import { ProductCard } from "./ProductCard";
import { categories, filterProducts } from "@/lib/products";
import type { CategoryId, Product, SortKey } from "@/lib/types";

interface ShopProps {
  readonly products: readonly Product[];
}

const sortLabels: readonly { key: SortKey; label: string }[] = [
  { key: "featured", label: "المختارة" },
  { key: "price-asc", label: "الأرخص أولًا" },
  { key: "price-desc", label: "الأغلى أولًا" },
  { key: "rating", label: "الأعلى تقييمًا" },
];

export function Shop({ products }: ShopProps): React.ReactNode {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<CategoryId | "all">("all");
  const [sort, setSort] = useState<SortKey>("featured");

  const deferredQuery = useDeferredValue(query);

  const visible = useMemo(
    () => filterProducts(products, { query: deferredQuery, category, sort }),
    [products, deferredQuery, category, sort],
  );

  return (
    <section className="shop shell" id="shop">
      <div className="section-head">
        <div>
          <span className="eyebrow dark">المتجر</span>
          <h2 className="section-title">اختاري القطعة اللي تشبهك</h2>
        </div>
        <p className="section-note">
          {visible.length} قطعة من {products.length}
        </p>
      </div>

      <div className="shop-tools">
        <label className="search-field">
          <span className="sr-only">ابحثي في المتجر</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="دوري على شنطة، عقد، وشاح…"
          />
        </label>

        <label className="sort-field">
          <span className="sr-only">ترتيب النتائج</span>
          <select value={sort} onChange={(event) => setSort(event.target.value as SortKey)}>
            {sortLabels.map((option) => (
              <option key={option.key} value={option.key}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="chips" id="categories">
        <button
          type="button"
          className={category === "all" ? "chip is-active" : "chip"}
          onClick={() => setCategory("all")}
        >
          الكل
        </button>
        {categories.map((item) => (
          <button
            key={item.id}
            type="button"
            className={category === item.id ? "chip is-active" : "chip"}
            onClick={() => setCategory(item.id)}
            id={item.id}
          >
            {item.name}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty-state">مفيش نتائج بالبحث ده. جرّبي كلمة تانية أو شوفي كل الأقسام.</p>
      ) : (
        <div className="product-grid">
          {visible.map((product, index) => (
            <ProductCard key={product.id} product={product} priority={index < 3} />
          ))}
        </div>
      )}
    </section>
  );
}
