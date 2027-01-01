import { Hero } from "@/components/Hero";
import { Shop } from "@/components/Shop";
import { products } from "@/lib/products";

export default function HomePage(): React.ReactNode {
  return (
    <>
      <Hero />

      <section className="trust-strip shell" aria-label="مميزات المتجر">
        <div className="trust-item">
          <span className="trust-icon" aria-hidden="true">
            ✦
          </span>
          <div>
            <strong>خامات أصلية</strong>
            <p>جلد طبيعي وفضة ٩٢٥ وحرير معتمد</p>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon" aria-hidden="true">
            ✦
          </span>
          <div>
            <strong>شحن لكل مصر</strong>
            <p>من ٢٤ لـ ٤٨ ساعة داخل المحافظات</p>
          </div>
        </div>
        <div className="trust-item">
          <span className="trust-icon" aria-hidden="true">
            ✦
          </span>
          <div>
            <strong>استبدال ١٤ يوم</strong>
            <p>لو المقاس أو اللون مش مناسب</p>
          </div>
        </div>
      </section>

      <Shop products={products} />

      <section className="story shell">
        <div className="story-card">
          <span className="eyebrow dark">عن لمسة</span>
          <h2>بنختار القطعة قبل ما نعرضها</h2>
          <p>
            كل قطعة في لمسة بتتفحص يدويًا قبل ما تنزل المتجر: الخامة، الخياطة، والوزن.
            بنختار اللي يفضل معاكي شهور مش أسبوعين، وبنكتب السعر النهائي من غير مفاجآت
            وقت الدفع.
          </p>
        </div>
      </section>
    </>
  );
}
