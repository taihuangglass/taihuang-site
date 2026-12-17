import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { getGuide } from "@/lib/guides";
import { site } from "@/lib/site";

const guide = getGuide("8-oz-candle-jar-water-capacity-vs-wax-fill");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: "/guides/8-oz-candle-jar-water-capacity-vs-wax-fill" },
};

export default function EightOzWaterVsWaxPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <p className="text-sm text-muted">
        <Link href="/guides" className="hover:text-ink">
          Guides
        </Link>
      </p>
      <p className="mt-6 text-xs uppercase tracking-[0.16em] text-muted">Capacities</p>
      <h1 className="mt-2 font-serif text-4xl leading-tight">{guide.title}</h1>
      <p className="mt-4 text-base leading-7 text-ink/80">
        An 8 oz candle jar does not hold 8 ounces of wax. When buyers search
        for an &ldquo;8 oz candle jar,&rdquo; they usually mean the finished
        candle size they plan to sell, not the water capacity of the empty
        glass.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        The confusion comes from two different measurements sharing the same
        name. A jar labeled 8 oz often refers to its fluid capacity or a
        marketing size. Wax is lighter than water. Soy and paraffin wax
        typically weigh about 0.8–0.9 grams per millilitre, and a candle is not
        filled to the brim. Most makers leave 10–20% headspace.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        A practical way to estimate is to measure the jar with water to the
        intended fill line, then use 70–80% of that water weight as a starting
        point for wax. For example, a jar with roughly 315 ml water capacity is
        commonly used for an 8 oz style candle, holding about 200–250 grams of
        wax depending on the fill level and wax type.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        On our Size Guide you can see the measured water capacity and the
        approximate wax fill for each mould. The approximate wax fill column
        uses the 70–80% rule. If you have a target wax weight, tell us and we
        will recommend the closest jar.
      </p>
      <h2 className="mt-10 font-serif text-2xl">Common mistakes</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7 text-ink/80">
        <li>Treating the ounce name as the exact wax weight.</li>
        <li>Filling to the brim and leaving no headspace.</li>
        <li>Assuming two jars with the same ounce name have the same water capacity.</li>
      </ul>
      <p className="mt-10 text-base leading-7 text-ink/80">
        Empty jars only. You fill the wax. Minimum order is {site.moq} pieces.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        See the full{" "}
        <Link href="/size-guide" className="text-accent hover:underline">
          Size Guide
        </Link>{" "}
        for dimensions and capacities. Read the{" "}
        <Link
          href="/guides/heat-resistant-glass-candle-jars"
          className="text-accent hover:underline"
        >
          heat-resistant guide
        </Link>{" "}
        if you are choosing a jar for hot wax.
      </p>
      <p className="mt-6">
        <CtaLink href="/contact">{QUOTE_LABEL}</CtaLink>
      </p>
    </div>
  );
}
