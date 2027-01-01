"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useCart } from "./CartProvider";
import { formatPrice } from "@/lib/format";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/cart";

export function CartDrawer(): React.ReactNode {
  const { lines, totals, isOpen, closeCart, removeItem, setQty, clearCart } = useCart();
  const [placed, setPlaced] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent): void => {
      if (event.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (isOpen) setPlaced(false);
  }, [isOpen]);

  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - totals.subtotal, 0);

  return (
    <div className={isOpen ? "cart-layer is-open" : "cart-layer"} aria-hidden={!isOpen}>
      <button type="button" className="cart-backdrop" aria-label="إغلاق السلة" onClick={closeCart} />
      <aside className="cart-panel" role="dialog" aria-modal="true" aria-label="سلة المشتريات">
        <div className="cart-head">
          <h2>سلة المشتريات</h2>
          <button type="button" className="icon-button" onClick={closeCart} aria-label="إغلاق">
            ✕
          </button>
        </div>

        {placed ? (
          <div className="cart-placed">
            <p className="placed-title">تم تسجيل طلبك</p>
            <p className="placed-note">هذا عرض تجريبي للمتجر، ولم يُرسل طلب فعلي.</p>
            <button type="button" className="button ghost" onClick={closeCart}>
              رجوع للمتجر
            </button>
          </div>
        ) : lines.length === 0 ? (
          <div className="cart-empty">
            <p>سلتك فاضية لسه.</p>
            <button type="button" className="button ghost" onClick={closeCart}>
              ابدأي التسوق
            </button>
          </div>
        ) : (
          <>
            <ul className="cart-lines">
              {lines.map((line) => (
                <li key={line.productId} className="cart-line">
                  <div className="cart-thumb">
                    <Image src={line.image} alt={line.name} fill sizes="72px" />
                  </div>
                  <div className="cart-line-body">
                    <Link href={`/product/${line.slug}/`} onClick={closeCart} className="cart-line-name">
                      {line.name}
                    </Link>
                    <span className="cart-line-price">{formatPrice(line.price)}</span>
                    <div className="qty-control">
                      <button type="button" onClick={() => setQty(line.productId, line.qty - 1)} aria-label="تقليل الكمية">
                        −
                      </button>
                      <span>{line.qty}</span>
                      <button type="button" onClick={() => setQty(line.productId, line.qty + 1)} aria-label="زيادة الكمية">
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="cart-remove"
                    onClick={() => removeItem(line.productId)}
                    aria-label={`إزالة ${line.name}`}
                  >
                    إزالة
                  </button>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <div className="summary-row">
                <span>الإجمالي الفرعي</span>
                <span>{formatPrice(totals.subtotal)}</span>
              </div>
              <div className="summary-row">
                <span>الشحن</span>
                <span>{totals.shipping === 0 ? "مجاني" : formatPrice(totals.shipping)}</span>
              </div>
              {remaining > 0 && (
                <p className="shipping-hint">باقي {formatPrice(remaining)} وتحصلي على شحن مجاني.</p>
              )}
              <div className="summary-row total">
                <span>الإجمالي</span>
                <span>{formatPrice(totals.total)}</span>
              </div>
              <button
                type="button"
                className="button primary full"
                onClick={() => {
                  setPlaced(true);
                  clearCart();
                }}
              >
                إتمام الطلب
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
