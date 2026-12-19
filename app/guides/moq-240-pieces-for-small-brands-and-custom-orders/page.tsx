import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { getGuide } from "@/lib/guides";
import { site } from "@/lib/site";

const guide = getGuide("moq-240-pieces-for-small-brands-and-custom-orders");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: {
    canonical: "/guides/moq-240-pieces-for-small-brands-and-custom-orders",
  },
};

export default function MoqGuidePage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <p className="text-sm text-muted">
        <Link href="/guides" className="hover:text-ink">
          Guides
        </Link>
      </p>
      <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">Orders</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight">{guide.title}</h1>
      <p className="mt-4 text-base leading-7 text-ink/80">
        The minimum order quantity for empty glass candle jars on this site is{" "}
        {site.moq} pieces. This applies to standard models. Custom colors,
        custom logos, and custom paper boxes are also available, and the same{" "}
        {site.moq}-piece starting point is used for most custom requests per
        style and color.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        Many buyers ask for 10, 50, 100, or 175 pieces. Those quantities are
        below the minimum. The {site.moq}-piece floor exists because glass jars
        are produced in batches. Changing color, applying a logo, or making a
        custom paper box requires a production run. Smaller runs raise the cost
        per piece and are not offered for custom work.
      </p>

      <h2 className="mt-10 font-serif text-2xl">What {site.moq} pieces covers</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7 text-ink/80">
        <li>Standard clear, amber, black, or other stock colors from the catalog.</li>
        <li>Matching lids (metal, bamboo, wood, or glass) when ordered with the jars.</li>
        <li>Logo engraving or hot-stamping on metal, bamboo, or wood lids.</li>
        <li>Custom jar color matched to a Pantone reference.</li>
        <li>Custom paper box packaging.</li>
      </ul>
      <p className="mt-3 text-base leading-7 text-ink/80">
        If you need more than one color or more than one size, each combination
        is counted separately. For example, {site.moq} pieces of black jars and{" "}
        {site.moq} pieces of amber jars is a valid order. 120 pieces of each is
        not.
      </p>

      <h2 className="mt-10 font-serif text-2xl">How custom options work</h2>
      <p className="mt-3 text-base leading-7 text-ink/80">
        You can supply a Pantone color for the jar. Logo engraving or
        hot-stamping is available on metal, bamboo, and wood lids. Glass lids
        can be colored to match the jar on selected models. Custom paper boxes
        can be made in the styles shown on the{" "}
        <Link href="/packaging" className="text-accent hover:underline">
          Packaging page
        </Link>
        . All custom work is quoted together with the jars. Empty jars only —
        you fill the wax.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        Samples are available for testing. A sample order does not count toward
        the {site.moq}-piece minimum for a full production run.
      </p>

      <h2 className="mt-10 font-serif text-2xl">Why smaller quantities are not available</h2>
      <p className="mt-3 text-base leading-7 text-ink/80">
        Glass production and decoration are set up for batch runs. Running a
        color change or a logo setup for fewer than {site.moq} pieces increases
        the unit cost significantly. Most factories that offer lower MOQs
        either sell only stock items or charge a much higher price per piece.
        The {site.moq}-piece minimum keeps the price practical for brands that
        plan to sell the finished candles.
      </p>

      <h2 className="mt-10 font-serif text-2xl">What to prepare before you request a quote</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7 text-ink/80">
        <li>
          Target wax weight or preferred size (see the{" "}
          <Link href="/size-guide" className="text-accent hover:underline">
            Size Guide
          </Link>{" "}
          for water capacity and approximate wax fill).
        </li>
        <li>Color preference (stock color or Pantone number).</li>
        <li>Whether you need a lid, and which type.</li>
        <li>Whether you need a logo on the lid or jar.</li>
        <li>Destination country if you want a shipping estimate.</li>
      </ul>
      <p className="mt-3 text-base leading-7 text-ink/80">
        Send these details with your inquiry. We will confirm the closest jar,
        the exact quantity per style, and a quote.
      </p>
      <p className="mt-10 text-base leading-7 text-ink/80">
        Empty jars only. Minimum order {site.moq} pieces per style and color
        for custom work. See the{" "}
        <Link href="/size-guide" className="text-accent hover:underline">
          Size Guide
        </Link>{" "}
        for dimensions and capacities, and the{" "}
        <Link href="/packaging" className="text-accent hover:underline">
          Packaging page
        </Link>{" "}
        for lid and box options.
      </p>
      <p className="mt-6">
        <CtaLink href="/contact">{QUOTE_LABEL}</CtaLink>
      </p>
    </div>
  );
}
