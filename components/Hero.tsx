"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Hero(): React.ReactNode {
  const [offset, setOffset] = useState(0);
  const frame = useRef(0);

  useEffect(() => {
    const onScroll = (): void => {
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => setOffset(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  const drift = Math.min(offset, 600);

  return (
    <section className="hero">
      <div className="hero-glow" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />

      <div className="shell hero-inner">
        <div className="hero-copy">
          <span className="eyebrow">تشكيلة ٢٠٢٧</span>
          <h1 className="hero-title">
            كل تفصيلة صغيرة
            <span className="hero-accent">بتفرق في اللمسة</span>
          </h1>
          <p className="hero-text">
            شنط، مجوهرات، ساعات وأوشحة مختارة واحدة واحدة. خامات أصلية، أسعار واضحة،
            وتغليف يوصل جاهز للهدية.
          </p>
          <div className="hero-actions">
            <Link href="#shop" className="button primary">
              اتصفحي التشكيلة
            </Link>
            <Link href="#categories" className="button ghost">
              شوفي الأقسام
            </Link>
          </div>
          <dl className="hero-stats">
            <div>
              <dt>قطع مختارة</dt>
              <dd>١٢٠+</dd>
            </div>
            <div>
              <dt>تقييم العملاء</dt>
              <dd>٤.٨/٥</dd>
            </div>
            <div>
              <dt>شحن مجاني</dt>
              <dd>فوق ١٥٠٠ ج.م</dd>
            </div>
          </dl>
        </div>

        <div className="hero-visual" style={{ transform: `translateY(${drift * -0.06}px)` }}>
          <div className="hero-photo">
            <Image
              src="/products/hero.jpg"
              alt="تشكيلة إكسسوارات لمسة على خلفية كريمية"
              fill
              priority
              sizes="(max-width: 900px) 90vw, 520px"
            />
          </div>
          <div className="hero-chip hero-chip-a">
            <span>وصل حديثًا</span>
            <strong>طقم ياسمين</strong>
          </div>
          <div className="hero-chip hero-chip-b">
            <span>شحن سريع</span>
            <strong>٢٤ ساعة</strong>
          </div>
        </div>
      </div>

      <div className="hero-marquee" aria-hidden="true">
        <div className="marquee-track">
          {Array.from({ length: 2 }).map((_, copy) => (
            <span key={copy}>
              حقائب جلد طبيعي • فضة ٩٢٥ • حرير طبيعي • ساعات كوارتز • تغليف هدايا • استبدال خلال ١٤ يوم •
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
