import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { PackagingMedia } from "@/components/PackagingMedia";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Lids & Packaging",
  description:
    "Optional bamboo, wood, metal and glass lids plus custom folding boxes with Taihuang empty glass candle jar orders. Free stock samples, MOQ 240 pcs. On request.",
  alternates: { canonical: "/packaging" },
};

export default function PackagingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="text-xs uppercase tracking-[0.16em] text-muted">Add-ons</p>
      <h1 className="mt-2 font-serif text-4xl">Lids &amp; Packaging</h1>
      <p className="mt-3 max-w-2xl text-ink/75">
        Lids and custom boxes are optional with jar orders. Price on inquiry.
        MOQ {site.moq} pcs.
      </p>
      <p className="mt-4 max-w-2xl text-sm leading-6 text-ink/75">
        How each lid is quoted:{" "}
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
        . Compare them in{" "}
        <Link
          href="/guides/metal-bamboo-wood-lid-comparison"
          className="text-accent hover:underline"
        >
          Metal, Bamboo, or Wood Lid for Candle Jars
        </Link>
        . Jar size and heat:{" "}
        <Link
          href="/guides/8-oz-candle-jar-water-capacity-vs-wax-fill"
          className="text-accent hover:underline"
        >
          8 oz Candle Jar Size Guide: Water Capacity vs Wax Fill
        </Link>{" "}
        and{" "}
        <Link
          href="/guides/how-to-choose-heat-resistant-glass-candle-jar"
          className="text-accent hover:underline"
        >
          How to Choose a Heat-Resistant Glass Candle Jar
        </Link>
        .
      </p>
      <div className="mt-10">
        <PackagingMedia />
      </div>
      <p className="mt-10 max-w-2xl text-sm leading-6 text-muted">
        Ask for lids or a custom box on the inquiry form. Sample artwork in the
        gift-box video is a customer print, not the Taihuang brand.
      </p>
      <CtaLink href="/contact" className="mt-8">
        {QUOTE_LABEL}
      </CtaLink>
    </div>
  );
}
