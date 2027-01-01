import Link from "next/link";
import { categories } from "@/lib/products";

export function Footer(): React.ReactNode {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <div className="footer-brand">
          <span className="brand-mark" aria-hidden="true">
            ل
          </span>
          <div>
            <p className="footer-name">لمسة</p>
            <p className="footer-line">إكسسوارات مختارة بعناية، وتوصيل لكل محافظات مصر.</p>
          </div>
        </div>

        <div className="footer-links">
          <h3>الأقسام</h3>
          <ul>
            {categories.map((category) => (
              <li key={category.id}>
                <Link href={`/#${category.id}`}>{category.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-links">
          <h3>المتجر</h3>
          <ul>
            <li>
              <Link href="/#shop">كل المنتجات</Link>
            </li>
            <li>الشحن والاستبدال</li>
            <li>طرق الدفع</li>
          </ul>
        </div>
      </div>
      <p className="footer-legal">© ٢٠٢٧ لمسة. جميع الحقوق محفوظة.</p>
    </footer>
  );
}
