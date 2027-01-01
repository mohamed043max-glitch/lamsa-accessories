"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { categories } from "@/lib/products";

export function Header(): React.ReactNode {
  const { totals, openCart } = useCart();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const solid = pathname !== "/" || scrolled;

  useEffect(() => {
    const onScroll = (): void => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={solid ? "site-header is-scrolled" : "site-header"}>
      <div className="shell header-inner">
        <Link href="/" className="brand" aria-label="لمسة، الصفحة الرئيسية">
          <span className="brand-mark" aria-hidden="true">
            ل
          </span>
          <span className="brand-name">لمسة</span>
        </Link>

        <nav className="main-nav" aria-label="أقسام المتجر">
          {categories.map((category) => (
            <Link key={category.id} href={`/#${category.id}`}>
              {category.name}
            </Link>
          ))}
        </nav>

        <button type="button" className="cart-button" onClick={openCart}>
          <span className="cart-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 7h12l-1.2 12.2a2 2 0 0 1-2 1.8H9.2a2 2 0 0 1-2-1.8L6 7Z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
          </span>
          <span className="cart-label">السلة</span>
          {totals.count > 0 && <span className="cart-count">{totals.count}</span>}
        </button>
      </div>
    </header>
  );
}
