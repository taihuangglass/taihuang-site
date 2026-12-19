export const guides = [
  {
    slug: "heat-resistant-glass-candle-jars",
    title: "耐热玻璃罐",
    description:
      "耐热玻璃罐. Every catalog jar is heat-resistant. The public ASTM C149 report covers two sample sizes only. Ask for a test on the mould you order. MOQ 240 pcs.",
  },
  {
    slug: "how-to-choose-heat-resistant-glass-candle-jar",
    title: "How to Choose a Heat-Resistant Glass Candle Jar",
    description:
      "How to choose a heat-resistant glass candle jar. The public ASTM C149 report covers two sample sizes only. Other moulds can be tested. Empty jars. MOQ 240.",
  },
  {
    slug: "glass-lid-candle-jars",
    title: "琥珀色带盖蜡烛罐",
    description:
      "琥珀色带盖蜡烛罐. Empty 7 and 12 oz glass-lid jars with paper box from Xuzhou. Heat-resistant vessels, custom color. Free stock samples, MOQ 240 pcs. Request a Quote.",
  },
  {
    slug: "glass-candle-jar-sizes",
    title: "蜡烛罐尺寸表",
    description:
      "蜡烛罐尺寸表. Empty glass candle jar sizes from 3 oz to 16 oz. The 6 oz listing is the transparent gray jar with a lid. Millimetres in the Size Guide. MOQ 240 pcs.",
  },
  {
    slug: "8-oz-candle-jar-size-guide",
    title: "8 oz candle jar size guide",
    description:
      "Why an 8 oz candle jar is a marketing size. Read water capacity vs 70–80% wax fill, then pick Taihuang moulds by millimetres. Free stock samples. MOQ 240 pcs.",
  },
  {
    slug: "8-oz-candle-jar-water-capacity-vs-wax-fill",
    title: "8 oz Candle Jar Size Guide: Water Capacity vs Wax Fill",
    description:
      "8 oz names the candle you plan to sell, not the wax in the jar. Water capacity and a 70–80% wax-fill start are on the Size Guide. Empty jars. MOQ 240 pcs.",
  },
  {
    slug: "how-to-calculate-wax-fill-for-8-oz-8x9-cm-candle-jar",
    title: "How to Calculate Wax Fill for an 8 oz / 8×9 cm Glass Candle Jar",
    description:
      "How to estimate wax fill for the 8090 Candle Jar: 315 ml of water, about 221–252 g at 70–80%. Millimetres are on the Size Guide. Empty jars. MOQ 240 pcs.",
  },
  {
    slug: "moq-240-pieces-for-small-brands-and-custom-orders",
    title: "MOQ 240 Pieces: What It Means for Small Brands and Custom Candle Jar Orders",
    description:
      "The minimum order is 240 pieces per size and color, including custom color, logo, and paper boxes. Stock samples do not count toward that run. MOQ 240 pcs.",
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
    title: "带木盖的黑色蜡烛罐",
    description:
      "带木盖的黑色蜡烛罐. Wood and wood-grain lids for empty black glass candle jars, matched to the mouth on the quote. Free stock samples, MOQ 240 pcs. Request a Quote.",
  },
  {
    slug: "metal-bamboo-wood-lid-comparison",
    title: "Metal, Bamboo, or Wood Lid for Candle Jars",
    description:
      "Compare metal, bamboo, and wood lids for empty glass candle jars. Each lid is matched to the jar mouth on your quote. Free stock samples. MOQ 240 pcs.",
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
