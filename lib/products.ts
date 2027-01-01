import type { Category, CategoryId, Product, SortKey } from "./types";

export const categories: readonly Category[] = [
  { id: "bags", name: "حقائب", tagline: "جلد طبيعي بلمسة هادئة" },
  { id: "jewelry", name: "مجوهرات", tagline: "تفاصيل صغيرة تفضل معاكي" },
  { id: "watches", name: "ساعات", tagline: "وقت أنيق على معصمك" },
  { id: "scarves", name: "أوشحة", tagline: "ألوان تخفف يومك" },
];

export const products: readonly Product[] = [
  {
    id: "p-001",
    slug: "nour-leather-tote",
    name: "شنطة نور الجلد",
    category: "bags",
    price: 1450,
    oldPrice: 1750,
    image: "/products/bag-nour.jpg",
    description:
      "شنطة جلد طبيعي بمقاس عملي يكفي اللابتوب والأغراض اليومية، ببطانة قطنية وجيوب داخلية منظمة، وسحّاب معدني بلون ذهبي مطفي.",
    colors: ["عسلي", "أسود", "لبني"],
    rating: 4.8,
    reviews: 42,
    inStock: true,
    badge: "الأكثر مبيعًا",
  },
  {
    id: "p-002",
    slug: "lamsa-shoulder-bag",
    name: "شنطة كتف لمسة",
    category: "bags",
    price: 890,
    image: "/products/bag-lamsa.jpg",
    description:
      "شنطة كتف صغيرة بحزام قابل للتعديل، خفيفة على الكتف وواسعة من جوه، مناسبة للخروج السريع والمناسبات الصغيرة.",
    colors: ["كريمي", "روز", "أسود"],
    rating: 4.6,
    reviews: 28,
    inStock: true,
  },
  {
    id: "p-003",
    slug: "yasmin-silver-set",
    name: "طقم ياسمين الفضي",
    category: "jewelry",
    price: 640,
    oldPrice: 780,
    image: "/products/jewel-yasmin.jpg",
    description:
      "طقم من الفضة الإسترليني عيار ٩٢٥ يضم عقد وحلق بنفس التصميم، مطلي بطبقة روديوم تحافظ على اللمعة مع الاستخدام اليومي.",
    colors: ["فضي", "ذهبي وردي"],
    rating: 4.9,
    reviews: 63,
    inStock: true,
    badge: "جديد",
  },
  {
    id: "p-004",
    slug: "lulua-pearl-necklace",
    name: "عقد لؤلؤة",
    category: "jewelry",
    price: 780,
    image: "/products/jewel-lulua.jpg",
    description:
      "عقد من اللؤلؤ الطبيعي بزرّادية ذهبية، طوله ٤٥ سم ويقف عند عظمة الترقوة، بيتنسق مع أي ياقة مفتوحة.",
    colors: ["أبيض لؤلؤي"],
    rating: 4.7,
    reviews: 19,
    inStock: true,
  },
  {
    id: "p-005",
    slug: "rahil-leather-watch",
    name: "ساعة رحيل الجلدية",
    category: "watches",
    price: 1650,
    oldPrice: 1950,
    image: "/products/watch-rahil.jpg",
    description:
      "ساعة بحركة كوارتز سويسرية ومينا بسيط بدون أرقام، حزام جلد طبيعي بلون الكونياك، ومقاومة للماء حتى ٣ بار.",
    colors: ["كونياك", "أسود"],
    rating: 4.7,
    reviews: 31,
    inStock: true,
  },
  {
    id: "p-006",
    slug: "somo-gold-watch",
    name: "ساعة سمو الذهبية",
    category: "watches",
    price: 2100,
    image: "/products/watch-sumo.jpg",
    description:
      "ساعة ستانلس ستيل بطلاء ذهبي، مينا صدف طبيعي وإطار رقيق، مناسبة للمناسبات وتلفّت النظر بهدوء.",
    colors: ["ذهبي", "فضي"],
    rating: 4.9,
    reviews: 24,
    inStock: false,
    badge: "كمية محدودة",
  },
  {
    id: "p-007",
    slug: "sahra-silk-scarf",
    name: "وشاح صحراء الحرير",
    category: "scarves",
    price: 450,
    image: "/products/scarf-sahra.jpg",
    description:
      "وشاح حرير طبيعي ١٠٠٪ بمقاس ٩٠×٩٠ سم، بتدرجات الرمل والغروب، ينفع طرحة أو حزام على الشنطة.",
    colors: ["رملي", "تراكوتا"],
    rating: 4.5,
    reviews: 15,
    inStock: true,
  },
  {
    id: "p-008",
    slug: "nasim-cotton-scarf",
    name: "طرحه نسيم القطن",
    category: "scarves",
    price: 380,
    oldPrice: 460,
    image: "/products/scarf-nasim.jpg",
    description:
      "طرحه من القطن الممشط خفيفة على الراس وواسعة، بتفاصيل مشغولة يدويًا على الأطراف، مريحة طول اليوم.",
    colors: ["لبني فاتح", "زيتي", "أوف وايت"],
    rating: 4.4,
    reviews: 37,
    inStock: true,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getCategory(id: CategoryId): Category | undefined {
  return categories.find((category) => category.id === id);
}

export function getRelated(product: Product, limit = 3): readonly Product[] {
  return products
    .filter((item) => item.category === product.category && item.id !== product.id)
    .slice(0, limit);
}

/** Removes duplicates by key while keeping the first occurrence. */
export function uniqueBy<T>(items: readonly T[], key: (item: T) => string): readonly T[] {
  const seen = new Set<string>();
  const result: T[] = [];
  for (const item of items) {
    const id = key(item);
    if (seen.has(id)) continue;
    seen.add(id);
    result.push(item);
  }
  return result;
}

export interface FilterOptions {
  readonly query: string;
  readonly category: CategoryId | "all";
  readonly sort: SortKey;
}

/** Normalises Arabic text so search ignores hamza forms, tashkeel and tatweel. */
export function normalizeArabic(value: string): string {
  return value
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim();
}

export function filterProducts(
  source: readonly Product[],
  { query, category, sort }: FilterOptions,
): readonly Product[] {
  const needle = normalizeArabic(query);
  const filtered = source.filter((product) => {
    const matchesCategory = category === "all" || product.category === category;
    if (!matchesCategory) return false;
    if (needle.length === 0) return true;
    const haystack = normalizeArabic(
      `${product.name} ${product.description} ${product.colors.join(" ")}`,
    );
    return haystack.includes(needle);
  });

  switch (sort) {
    case "price-asc":
      return [...filtered].sort((a, b) => a.price - b.price);
    case "price-desc":
      return [...filtered].sort((a, b) => b.price - a.price);
    case "rating":
      return [...filtered].sort((a, b) => b.rating - a.rating);
    case "featured":
      return filtered;
  }
}
