import catalog from "@/data/products.json";
import type { Product } from "@/types/product";

export const products = catalog as Product[];

export function getProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function relatedProducts(product: Product, limit = 3): Product[] {
  return products
    .filter((p) => p.slug !== product.slug)
    .sort((a, b) => {
      const aScore =
        (a.shape === product.shape ? 2 : 0) +
        (a.colors.some((c) => product.colors.includes(c)) ? 1 : 0);
      const bScore =
        (b.shape === product.shape ? 2 : 0) +
        (b.colors.some((c) => product.colors.includes(c)) ? 1 : 0);
      return bScore - aScore;
    })
    .slice(0, limit);
}

export function priceLine(product: Product): string {
  return `Request a Quote · MOQ ${product.moq} pcs`;
}

export function sizeLabel(sizes: number[]): string {
  if (sizes.length === 0) return "Capacity on request";
  return sizes.map((s) => `${s} oz`).join(" / ");
}

const productMeta: Record<string, string> = {
  "matte-white-square-thick-bottom":
    "White square matte thick-bottom glass candle jar from Xuzhou. Empty vessel in 8, 10, 12 and 16 oz. Factory-direct, MOQ 240 pcs. Free samples. Request a Quote.",
  "black-luxury-lid-box":
    "Black glass candle jar with lid and paper box from Xuzhou. Empty vessel in 3, 8 and 10 oz. Factory-direct, free stock samples, MOQ 240 pcs. Request a Quote.",
  "amber-square-lids":
    "Amber square glass candle jar with lid from Xuzhou. Empty vessel in 4, 8 and 12 oz. Factory-direct colors, free stock samples, MOQ 240 pcs. Request a Quote.",
  "black-champagne-gold":
    "Black and champagne gold glass candle jar from Xuzhou. Empty vessel in 5, 8, 10 and 12 oz. Factory-direct, free stock samples, MOQ 240 pcs. Request a Quote.",
  "iridescent-clear-pink-black":
    "彩虹色蜡烛罐. Iridescent extra-large empty jar in clear, pink or black from Xuzhou. 8, 10 and 12 oz. No lid or box. Free stock samples, MOQ 240 pcs. Request a Quote.",
  "bell-jar-lid-box":
    "Luxury bell glass candle jar with lid and paper box from Xuzhou. Empty 8 oz vessel. Factory-direct, free stock samples, MOQ 240 pcs per color. Request a Quote.",
  "clear-black-blue-small":
    "Clear, black or blue glass candle jar from Xuzhou. Empty vessel in 3, 4 and 8 oz. Factory-direct, free stock samples, MOQ 240 pcs per color. Request a Quote.",
  "clear-gray-lid":
    "Transparent gray glass candle jar with lid from Xuzhou. Empty vessel in 6, 8, 10, 12 and 14 oz. Factory-direct, free stock samples, MOQ 240 pcs. On request.",
  "amber-square-lid-box":
    "Amber square glass candle jar with lid and paper box from Xuzhou. Empty vessel in 4, 8 and 10 oz. Factory-direct, free stock samples, MOQ 240 pcs. On request.",
  "brown-black-lid":
    "Brown or black glass candle jar with lid from Xuzhou. Empty vessel in 4, 8 and 12 oz. Factory-direct, free stock samples, MOQ 240 pcs per color. On request.",
  "amber-spout-massage":
    "Amber massage glass candle jar with pouring spout from Xuzhou. Empty vessel in 8 and 12 oz. Factory-direct, free stock samples, MOQ 240 pcs. Request a Quote.",
  "iridescent-clear-lid":
    "彩虹色蜡烛罐. Clear iridescent extra-large empty jar with a lid from Xuzhou. Capacity on quote. Empty vessel. No paper box. Free stock samples, MOQ 240 pcs. Email us.",
  "amber-empty-spout-8-12":
    "Empty amber glass candle jar with pouring spout from Xuzhou. 8 oz and 12 oz vessel, no lid or box. Factory-direct, free stock samples, MOQ 240 pcs. On request.",
  "transparent-amber-glass-lid-box":
    "Transparent amber glass candle jar with glass lid and paper box from Xuzhou. Empty 7 oz and 12 oz vessel. Free stock samples, MOQ 240 pcs. Request a Quote.",
  "black-glass-lid-box":
    "Black glass candle jar with glass lid and paper box from Xuzhou. Empty 7 oz and 12 oz vessel. Factory-direct, free stock samples, MOQ 240 pcs. Request a Quote.",
};

export function productDescription(product: Product): string {
  const text = productMeta[product.slug];
  if (!text) {
    throw new Error(`Missing 150–160 char meta description for ${product.slug}`);
  }
  if (text.length < 150 || text.length > 160) {
    throw new Error(
      `Meta description for ${product.slug} is ${text.length} chars (need 150–160)`,
    );
  }
  return text;
}

export function colorLabel(color: string): string {
  return color
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
}

export function soldLabel(n: number): string {
  return n.toLocaleString("en-US");
}

export function imageLookLabel(product: Product): string | null {
  return product.imageLook === "filled" ? "Filled look" : null;
}

export const allSizes = Array.from(
  new Set(products.flatMap((p) => p.sizesOz)),
).sort((a, b) => a - b);

export const allColors = Array.from(new Set(products.flatMap((p) => p.colors)));

export const allShapes = Array.from(
  new Set(products.map((p) => p.shape)),
) as Product["shape"][];
