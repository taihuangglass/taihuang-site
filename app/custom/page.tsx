import type { Metadata } from "next";
import Link from "next/link";
import { InquiryForm } from "@/components/InquiryForm";
import { coatingReport } from "@/lib/certs";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Custom OEM",
  description:
    "OEM empty glass candle jars from Xuzhou: custom color, bottle logo, bamboo wood or metal lids, and paper boxes. Free stock samples, MOQ 240 pcs. Quote by email.",
  alternates: { canonical: "/custom" },
};

const blocks = [
  {
    title: "Color",
    body: `Solid spray, frosted, iridescent, or a pantone you send. Colored finishes can use RoHS-compliant water-based glass paint. ${coatingReport.note}`,
  },
  {
    title: "Bottle logo",
    body: "Silk screen or decal on the vessel. Describe the artwork in the form. File upload is not in this version.",
  },
  {
    title: "Lids",
    body: "Bamboo, wood, or metal lids. Mix with the jar colorway in the same order.",
  },
  {
    title: "Paper box",
    body: "Plain or printed paper boxes for private-label packing.",
  },
];

export default function CustomPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">OEM</p>
      <h1 className="mt-2 font-serif text-4xl">Custom empty vessels</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        We make the jar. You fill the candle. MOQ {site.moq} pcs on OEM as well
        as catalog SKUs.{" "}
        <Link
          href="/guides/moq-240-pieces-for-small-brands-and-custom-orders"
          className="text-accent hover:underline"
        >
          MOQ 240 Pieces: What It Means for Small Brands and Custom Candle Jar Orders
        </Link>
        .
      </p>
      <p className="mt-3 max-w-2xl text-sm leading-6 text-ink/75">
        <Link
          href="/guides/8-oz-candle-jar-water-capacity-vs-wax-fill"
          className="text-accent hover:underline"
        >
          8 oz Candle Jar Size Guide: Water Capacity vs Wax Fill
        </Link>
        ,{" "}
        <Link
          href="/guides/how-to-choose-heat-resistant-glass-candle-jar"
          className="text-accent hover:underline"
        >
          How to Choose a Heat-Resistant Glass Candle Jar
        </Link>
        , and{" "}
        <Link
          href="/guides/metal-bamboo-wood-lid-comparison"
          className="text-accent hover:underline"
        >
          Metal, Bamboo, or Wood Lid for Candle Jars
        </Link>
        .
      </p>
      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {blocks.map((b) => (
          <article key={b.title} className="rounded-2xl border border-line bg-card p-6">
            <h2 className="font-serif text-2xl">{b.title}</h2>
            <p className="mt-3 text-sm leading-6 text-ink/75">
              {b.body}
              {b.title === "Lids" ? (
                <>
                  {" "}
                  See{" "}
                  <Link href="/packaging" className="text-accent hover:underline">
                    Lids &amp; Packaging
                  </Link>
                  ,{" "}
                  <Link
                    href="/guides/metal-candle-jar-lids"
                    className="text-accent hover:underline"
                  >
                    Metal candle jar lids
                  </Link>
                  ,{" "}
                  <Link
                    href="/guides/bamboo-candle-jar-lids"
                    className="text-accent hover:underline"
                  >
                    Bamboo candle jar lids
                  </Link>
                  , and{" "}
                  <Link
                    href="/guides/wood-candle-jar-lids"
                    className="text-accent hover:underline"
                  >
                    带木盖的黑色蜡烛罐
                  </Link>
                  .
                </>
              ) : null}
            </p>
          </article>
        ))}
      </div>
      <section className="mt-14 max-w-2xl">
        <h2 className="font-serif text-3xl">Request a Quote</h2>
        <div className="mt-6 rounded-2xl border border-line bg-card p-6">
          <InquiryForm variant="custom" defaultSku="Custom OEM" />
        </div>
      </section>
    </div>
  );
}
