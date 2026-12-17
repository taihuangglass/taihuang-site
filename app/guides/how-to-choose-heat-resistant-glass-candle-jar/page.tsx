import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { astmReport } from "@/lib/certs";
import { getGuide } from "@/lib/guides";
import { site } from "@/lib/site";

const guide = getGuide("how-to-choose-heat-resistant-glass-candle-jar");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: {
    canonical: "/guides/how-to-choose-heat-resistant-glass-candle-jar",
  },
};

export default function ChooseHeatResistantJarPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <p className="text-sm text-muted">
        <Link href="/guides" className="hover:text-ink">
          Guides
        </Link>
      </p>
      <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">Heat</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight">{guide.title}</h1>
      <p className="mt-4 text-base leading-7 text-ink/80">
        A heat-resistant glass candle jar is one that can handle the
        temperature changes of hot wax and a burning wick without cracking. Not
        every glass jar meets this requirement.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        Buyers look for heat resistance because ordinary decorative or food
        jars can crack under thermal stress. The relevant industry standard for
        annealed glass candle containers is ASTM F2179. It references ASTM C149
        for thermal shock testing. ASTM C149 measures how the glass responds to
        sudden temperature changes. It does not mean the glass is borosilicate,
        and it does not set a maximum pouring temperature.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        We have published an ASTM C149 report for two tested models: 80×90 mm
        with 6 mm wall thickness, and 56×66 mm with 3 mm wall thickness. Other
        sizes can be tested on request. A report on one size does not
        automatically apply to every mould.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        When choosing a jar, check wall thickness, base thickness, and whether
        the supplier can provide a thermal shock report for the exact size you
        need. Thick glass helps, but even thickness and proper annealing matter
        more than thickness alone.
      </p>
      <h2 className="mt-10 font-serif text-2xl">Common mistakes</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7 text-ink/80">
        <li>Assuming any thick glass is automatically safe for candles.</li>
        <li>Using a report from one size for a different mould.</li>
        <li>Pouring very hot wax into a cold jar without testing.</li>
      </ul>
      <p className="mt-10 text-base leading-7 text-ink/80">
        Empty jars only. Minimum order {site.moq} pieces. You should still test
        the finished candle with your own wax and wick.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        See the{" "}
        <Link href="/size-guide" className="text-accent hover:underline">
          Size Guide
        </Link>{" "}
        for dimensions. Read the full{" "}
        <Link
          href="/guides/heat-resistant-glass-candle-jars"
          className="text-accent hover:underline"
        >
          heat-resistant explanation
        </Link>{" "}
        and download the{" "}
        <a href={astmReport.href} className="text-accent hover:underline">
          ASTM C149 report
        </a>
        .
      </p>
      <p className="mt-6">
        <CtaLink href="/contact">{QUOTE_LABEL}</CtaLink>
      </p>
    </div>
  );
}
