import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { getGuide } from "@/lib/guides";
import { site } from "@/lib/site";

const guide = getGuide("metal-bamboo-wood-lid-comparison");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: "/guides/metal-bamboo-wood-lid-comparison" },
};

export default function LidComparisonPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <p className="text-sm text-muted">
        <Link href="/guides" className="hover:text-ink">
          Guides
        </Link>
      </p>
      <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">Lids</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight">{guide.title}</h1>
      <p className="mt-4 text-base leading-7 text-ink/80">
        Most empty glass candle jars can be paired with a metal, bamboo, or
        wood lid. The right choice depends on the look you want and how you
        plan to brand the lid.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        Metal lids are available in gold, rose gold, silver, and black. They
        offer a clean, precise look and work well with logo engraving. Bamboo
        lids are natural or black and give a lighter, more natural appearance.
        Wood lids come in natural wood or wood-grain finishes and are also
        suitable for logo engraving. Glass lids are available on selected
        models and can be colored to match the jar.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        All lids are optional and matched to the jar mouth on the quote.
        Silicone gaskets are available on request. Logo engraving is available
        on metal, bamboo, and wood lids.
      </p>
      <h2 className="mt-10 font-serif text-2xl">Common mistakes</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7 text-ink/80">
        <li>Assuming any lid of the same diameter will fit every jar.</li>
        <li>Ordering lids without confirming the mouth size.</li>
        <li>
          Expecting a wood or bamboo lid to seal as tightly as metal without a
          gasket.
        </li>
      </ul>
      <p className="mt-10 text-base leading-7 text-ink/80">
        Empty jars and lids only. Minimum order is {site.moq} pieces.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        See the{" "}
        <Link href="/packaging" className="text-accent hover:underline">
          Packaging page
        </Link>{" "}
        for lid options. Read the individual guides for{" "}
        <Link
          href="/guides/metal-candle-jar-lids"
          className="text-accent hover:underline"
        >
          metal lids
        </Link>
        ,{" "}
        <Link
          href="/guides/bamboo-candle-jar-lids"
          className="text-accent hover:underline"
        >
          bamboo lids
        </Link>
        , and{" "}
        <Link
          href="/guides/wood-candle-jar-lids"
          className="text-accent hover:underline"
        >
          wood lids
        </Link>
        .
      </p>
      <p className="mt-6">
        <CtaLink href="/contact">{QUOTE_LABEL}</CtaLink>
      </p>
    </div>
  );
}
