import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { guidePath, guides, lidGuideSlugs } from "@/lib/guides";
import { astmReport } from "@/lib/certs";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import { catalogPdf, sizeItems } from "@/lib/sizeGuide";
import { SizeGuideClient } from "./SizeGuideClient";

export const metadata: Metadata = {
  title: "蜡烛罐尺寸表",
  description:
    "蜡烛罐尺寸表. Mouth, base and height in millimetres, water capacity in ml and jar weight in grams for 101 moulds. 6 oz is transparent gray. Free samples, MOQ 240.",
  alternates: { canonical: "/size-guide" },
};

const lidGuides = guides.filter((g) =>
  (lidGuideSlugs as readonly string[]).includes(g.slug),
);

export default function SizeGuidePage() {
  const hasPdf = existsSync(path.join(process.cwd(), "public", catalogPdf));
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Size Guide</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight">蜡烛罐尺寸表</h1>
      <p className="mt-4 max-w-3xl text-base leading-7 text-ink/80">
        Candle jar size chart. {sizeItems.length} moulds in four series. Each
        row shows the mould photo from the size and shape catalog. Sizes are
        mouth / base / height in millimetres (diameter × height for the glass
        lid series). Capacity is measured with water. A dash means the figure
        is not on our size sheet; ask on the quote. The 6 oz finished listing
        is the transparent gray jar with a lid. Amber jars with a lid are 4 oz,
        7 oz, 8 oz, 10 oz, or 12 oz, depending on the listing. Empty jars only.
        MOQ {site.moq} pcs. Price on inquiry. What that minimum covers for stock
        and custom orders is in{" "}
        <Link
          href={guidePath("moq-240-pieces-for-small-brands-and-custom-orders")}
          className="text-accent hover:underline"
        >
          MOQ 240 Pieces: What It Means for Small Brands and Custom Candle Jar Orders
        </Link>
        .
      </p>

      <section className="mt-6 max-w-3xl rounded-2xl border border-line bg-card p-5 text-sm leading-6 text-ink/80">
        <h2 className="font-serif text-xl text-ink">Water capacity vs wax fill</h2>
        <p className="mt-2">
          Water weighs about 1 g per ml. Soy and paraffin wax are lighter,
          roughly 0.8–0.9 g per ml, and a candle is not poured to the brim. So
          the &ldquo;Approx. wax fill&rdquo; column is a rule of thumb: 70–80% of
          the water capacity, in grams, is the recommended fill. The
          &ldquo;Max fill (88%)&rdquo; column is the practical maximum; it leaves
          little headspace for the wick and burn pool. Example: the 8090 Candle
          Jar (81/76/91 mm) holds 315 ml of water, so plan for about 221–252 g of
          wax, 277 g at most. All figures are estimates based on water volume;
          wax is lighter than water, so test pour your own wax before ordering
          labels.{" "}
          <Link href={guidePath("8-oz-candle-jar-size-guide")} className="text-accent hover:underline">
            Read the 8 oz candle jar size guide
          </Link>
          .{" "}
          <Link
            href={guidePath("8-oz-candle-jar-water-capacity-vs-wax-fill")}
            className="text-accent hover:underline"
          >
            8 oz Candle Jar Size Guide: Water Capacity vs Wax Fill
          </Link>
          .{" "}
          <Link
            href={guidePath("how-to-calculate-wax-fill-for-8-oz-8x9-cm-candle-jar")}
            className="text-accent hover:underline"
          >
            How to Calculate Wax Fill for an 8 oz / 8×9 cm Glass Candle Jar
          </Link>
          .
        </p>
      </section>

      <div className="mt-8">
        <SizeGuideClient items={sizeItems} />
      </div>

      <section className="mt-14 max-w-3xl">
        <h2 className="font-serif text-3xl">Lids and logo engraving</h2>
        <ul className="mt-4 list-disc space-y-1 pl-5 text-base leading-7 text-ink/80">
          <li>Metal lids can be engraved with your logo.</li>
          <li>Bamboo lids can be engraved with your logo.</li>
          <li>Wood lids can be engraved with your logo.</li>
          <li>
            Glass lids are primarily for color. Logo engraving is possible but
            difficult, and we do not recommend it.
          </li>
        </ul>
        <p className="mt-4 text-base leading-7 text-ink/80">
          Lid logos are laser engraved. The lid engraving template fee is
          quoted per design. Sampling: HD logo file → preview rendering for
          your confirmation → template → photo or video of the finished sample
          for your confirmation → ship. Engraving depth, the largest logo that
          fits, and the lead time are confirmed on that sample. They change
          with the lid and the artwork, so this page does not print one number
          for every lid.
        </p>
        <ul className="mt-4 space-y-1 text-sm">
          {lidGuides.map((g) => (
            <li key={g.slug}>
              <Link href={guidePath(g.slug)} className="text-accent hover:underline">
                {g.title}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/guides/glass-lid-candle-jars"
              className="text-accent hover:underline"
            >
              Glass lid candle jars
            </Link>
          </li>
          <li>
            <Link
              href={guidePath("metal-bamboo-wood-lid-comparison")}
              className="text-accent hover:underline"
            >
              Metal, Bamboo, or Wood Lid for Candle Jars
            </Link>
          </li>
        </ul>
        <ul className="mt-4 space-y-2 text-base leading-7 text-ink/80">
          <li>
            <Link
              href="/products/amber-empty-spout-8-12"
              className="text-accent hover:underline"
            >
              带嘴按摩蜡烛罐
            </Link>
            {" — 8 oz / 12 oz. No lid, no box."}
          </li>
          <li>
            <Link
              href="/products/transparent-amber-glass-lid-box"
              className="text-accent hover:underline"
            >
              琥珀色带盖蜡烛罐
            </Link>
            {" — glass lid, paper box, 7 oz / 12 oz. Empty vessel."}
          </li>
          <li>
            <Link
              href="/products/black-glass-lid-box"
              className="text-accent hover:underline"
            >
              带盖黑色玻璃蜡烛罐
            </Link>
            {" — glass lid, paper box, 7 oz / 12 oz. Empty vessel."}
          </li>
        </ul>
      </section>

      <section id="thermal" className="mt-12 max-w-3xl scroll-mt-28">
        <h2 className="font-serif text-2xl">Heat resistance</h2>
        <p className="mt-3 text-sm leading-6 text-ink/75">
          Hot-wax pouring is a product specification we can document. The
          published test is ASTM C149 ({astmReport.method}) on two commissioned
          samples: {astmReport.samples}. Result: {astmReport.result} If you
          found that report, or you need another mould checked before you pour,
          send the size and your wax temperature with the inquiry.{" "}
          <a href={astmReport.href} className="text-accent hover:underline">
            {astmReport.linkLabel}
          </a>
          .{" "}
          <Link
            href="/guides/heat-resistant-glass-candle-jars"
            className="text-accent hover:underline"
          >
            Read the heat-resistance page
          </Link>
          .{" "}
          <Link
            href={guidePath("how-to-choose-heat-resistant-glass-candle-jar")}
            className="text-accent hover:underline"
          >
            How to Choose a Heat-Resistant Glass Candle Jar
          </Link>
          .
        </p>
      </section>

      <section className="mt-12">
        <h2 className="font-serif text-2xl">Catalog listings</h2>
        <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}`} className="text-accent hover:underline">
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm">
          <Link href="/products" className="font-medium text-accent hover:underline">
            Browse all products
          </Link>
        </p>
      </section>

      <div className="mt-12 flex flex-wrap gap-3">
        {hasPdf ? (
          <a
            href={catalogPdf}
            download
            className="rounded-full bg-accent px-5 py-2.5 text-sm text-paper hover:bg-accent/90"
          >
            Download the full size &amp; shape catalog (PDF)
          </a>
        ) : null}
        <CtaLink href="/contact">{QUOTE_LABEL}</CtaLink>
      </div>
    </div>
  );
}
