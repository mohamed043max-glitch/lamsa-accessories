import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AddToCart } from "@/components/AddToCart";
import { ProductCard } from "@/components/ProductCard";
import { formatPrice, discountPercent } from "@/lib/format";
import { getCategory, getProductBySlug, getRelated, products } from "@/lib/products";

interface ProductPageProps {
  readonly params: Promise<{ slug: string }>;
}

export function generateStaticParams(): { slug: string }[] {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (product === undefined) return { title: "المنتج غير موجود" };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductPage({ params }: ProductPageProps): Promise<React.ReactNode> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (product === undefined) notFound();

  const category = getCategory(product.category);
  const related = getRelated(product);
  const discount = discountPercent(product);

  return (
    <div className="shell product-page">
      <nav className="breadcrumb" aria-label="مسار التصفح">
        <Link href="/">الرئيسية</Link>
        <span aria-hidden="true">/</span>
        <Link href="/#shop">{category?.name ?? "المتجر"}</Link>
        <span aria-hidden="true">/</span>
        <span>{product.name}</span>
      </nav>

      <div className="product-layout">
        <div className="product-media">
          <Image
            src={product.image}
            alt={product.name}
            fill
            priority
            sizes="(max-width: 900px) 92vw, 520px"
          />
          {discount !== null && <span className="card-discount big">خصم {discount}٪</span>}
        </div>

        <div className="product-info">
          <span className="eyebrow dark">{category?.name ?? "المتجر"}</span>
          <h1 className="product-title">{product.name}</h1>

          <div className="product-rating">
            <span aria-hidden="true">★★★★★</span>
            <span>
              {product.rating.toFixed(1)} من ٥ · {product.reviews} تقييم
            </span>
          </div>

          <div className="product-prices">
            <span className="price big">{formatPrice(product.price)}</span>
            {product.oldPrice !== undefined && (
              <span className="old-price big">{formatPrice(product.oldPrice)}</span>
            )}
          </div>

          <p className="product-description">{product.description}</p>

          <div className="product-colors">
            <span className="label">الألوان المتاحة</span>
            <div className="color-list">
              {product.colors.map((color) => (
                <span key={color} className="color-pill">
                  {color}
                </span>
              ))}
            </div>
          </div>

          <p className={product.inStock ? "stock in" : "stock out"}>
            {product.inStock ? "متوفر وجاهز للشحن" : "غير متوفر حاليًا"}
          </p>

          <AddToCart product={product} />

          <ul className="product-points">
            <li>تغليف هدايا مجاني مع كل طلب</li>
            <li>الدفع عند الاستلام متاح</li>
            <li>استبدال خلال ١٤ يوم من الاستلام</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="related">
          <h2 className="section-title">قطع تكمّل الإطلالة</h2>
          <div className="product-grid">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
