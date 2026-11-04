import type { Product, ProductShape } from "@/types/product";
import { sizeItems, type SeriesId, type SizeItem } from "@/lib/sizeGuide";

/** Grams in one avoirdupois ounce. */
const OZ_G = 28.3495;
/** Midpoint of the site's 70–80% wax-fill rule. */
const WAX_FRACTION = 0.75;

function seriesForShape(shape: ProductShape): SeriesId[] {
  if (shape === "square") return ["square-octagon"];
  if (shape === "bell") return ["glass-lid"];
  if (shape === "round") return ["transparent", "arc-bottom"];
  return [];
}

/** Mouth / base / height, or diameter × height. Drop parenthetical notes. */
export function mouthBaseHeight(size: string): string {
  if (size === "—") return "—";
  return size.split("(")[0].trim();
}

export type ProductMouldSpec = {
  oz: number
  item: SizeItem
  mm: string
  capacityMl: number
  weightG: string
  sizeLabel: string
};

/**
 * Closest Size Guide mould for each listed ounce, by water capacity vs
 * expected wax fill. Returns [] when the listing has no ounce sizes or
 * the shape is not in the four Size Guide series (e.g. spout).
 */
export function specsForProduct(product: Product): ProductMouldSpec[] {
  const pool = sizeItems.filter(
    (row) =>
      seriesForShape(product.shape).includes(row.series) &&
      row.capacityMl !== null,
  );
  if (pool.length === 0 || product.sizesOz.length === 0) return [];

  return product.sizesOz.map((oz) => {
    const targetMl = (oz * OZ_G) / WAX_FRACTION;
    let best = pool[0];
    let bestDiff = Number.POSITIVE_INFINITY;
    for (const row of pool) {
      const diff = Math.abs((row.capacityMl as number) - targetMl);
      if (diff < bestDiff) {
        best = row;
        bestDiff = diff;
      }
    }
    return {
      oz,
      item: best,
      mm: mouthBaseHeight(best.size),
      capacityMl: best.capacityMl as number,
      weightG: best.weightG,
      sizeLabel:
        best.series === "glass-lid"
          ? "Diameter × height (mm)"
          : "Mouth / base / height (mm)",
    };
  });
}
