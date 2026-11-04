export const guides = [
  {
    slug: "heat-resistant-glass-candle-jars",
    title: "Heat-resistant glass candle jars",
    description:
      "Every Taihuang catalog jar is heat-resistant. Public ASTM C149 report covers two sample sizes. Ask for a test on the mould you order. From Xuzhou. MOQ 240 pcs.",
  },
  {
    slug: "glass-lid-candle-jars",
    title: "Glass lid candle jars",
    description:
      "Empty 7 oz and 12 oz glass-lid candle jars with paper box from Xuzhou. Heat-resistant vessels, custom color. Free stock samples, MOQ 240 pcs. Request a Quote.",
  },
  {
    slug: "glass-candle-jar-sizes",
    title: "Glass candle jar sizes",
    description:
      "Taihuang empty glass candle jar sizes from 3 oz to 16 oz. Millimetre mouth, base, height and water capacity are in the Size Guide. MOQ 240 pcs. Request a Quote.",
  },
  {
    slug: "8-oz-candle-jar-size-guide",
    title: "8 oz candle jar size guide",
    description:
      "Why an 8 oz candle jar is a marketing size. Read water capacity vs 70–80% wax fill, then pick Taihuang moulds by millimetres. Free stock samples. MOQ 240 pcs.",
  },
  {
    slug: "custom-glass-candle-jars",
    title: "Custom glass candle jars",
    description:
      "Private-label empty glass candle jars from Xuzhou: custom color, logo, bamboo wood or metal lids, and paper boxes. Free stock samples, MOQ 240 pcs. On request.",
  },
  {
    slug: "metal-candle-jar-lids",
    title: "Metal candle jar lids",
    description:
      "Gold, rose gold, silver or black metal lids for Taihuang glass candle jars. Logo engraving and silicone gaskets available. Free stock samples, MOQ 240 pcs.",
  },
  {
    slug: "bamboo-candle-jar-lids",
    title: "Bamboo candle jar lids",
    description:
      "Natural or black bamboo lids for Taihuang empty glass candle jars. Logo engraving and silicone gaskets available. Free samples, MOQ 240 pcs. Request a Quote.",
  },
  {
    slug: "wood-candle-jar-lids",
    title: "Wood candle jar lids",
    description:
      "Wood and wood-grain lids for Taihuang empty glass candle jars. Logo engraving and silicone gaskets available. Free stock samples, MOQ 240 pcs. Request a Quote.",
  },
] as const;

export type GuideSlug = (typeof guides)[number]["slug"];

export function getGuide(slug: GuideSlug) {
  const guide = guides.find((g) => g.slug === slug);
  if (!guide) throw new Error(`Unknown guide: ${slug}`);
  const n = guide.description.length;
  if (n < 150 || n > 160) {
    throw new Error(`${slug} meta is ${n} chars (need 150–160)`);
  }
  return guide;
}

export function guidePath(slug: GuideSlug): string {
  return `/guides/${slug}`;
}

export const lidGuideSlugs = [
  "metal-candle-jar-lids",
  "bamboo-candle-jar-lids",
  "wood-candle-jar-lids",
] as const satisfies readonly GuideSlug[];
