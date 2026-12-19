import type { Metadata } from "next";
import Link from "next/link";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { getGuide } from "@/lib/guides";
import { site } from "@/lib/site";

const guide = getGuide("how-to-calculate-wax-fill-for-8-oz-8x9-cm-candle-jar");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: {
    canonical: "/guides/how-to-calculate-wax-fill-for-8-oz-8x9-cm-candle-jar",
  },
};

export default function CalculateWaxFillPage() {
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
        An 8 oz candle jar does not hold 8 ounces of wax. When buyers ask for
        an &ldquo;8 oz&rdquo; or &ldquo;10 oz&rdquo; jar, they usually mean the
        finished candle size they plan to sell, not the water capacity of the
        empty glass. The same jar can be described as 8 oz, 10 oz, or 8×9 cm
        depending on the market and the supplier.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        On our Size Guide the straight-sided model in this range is the 8090
        Candle Jar: 81 mm at the mouth, 76 mm at the base, and 91 mm in height.
        Its measured water capacity is 315 ml. That number is the brim-full
        volume — the amount of water the jar holds when filled to the rim.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        Wax is lighter than water. Soy and paraffin wax typically weigh about
        0.8–0.9 grams per millilitre. A candle is also not filled to the brim.
        Most makers leave 10–20% headspace so the flame sits inside the glass
        and the lid fits properly. The practical way to estimate wax fill is to
        use 70–80% of the measured water capacity.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        For the 8090 Candle Jar (315 ml water capacity), the approximate wax
        fill is 221–252 grams. The practical maximum (88% fill) is about 277
        grams. These figures are estimates based on water volume. Actual
        results vary with wax type, fragrance load, and the exact fill line you
        choose. Always test pour with your own wax before printing labels.
      </p>

      <h2 className="mt-10 font-serif text-2xl">How to measure your own jar</h2>
      <ol className="mt-3 list-decimal space-y-1 pl-5 text-base leading-7 text-ink/80">
        <li>Place the empty jar on a scale and tare it to zero.</li>
        <li>
          Fill it with water to the height where you want the finished wax
          surface to sit (usually 1–1.5 cm below the rim).
        </li>
        <li>
          Read the weight. One millilitre of water weighs one gram, so the
          reading is your usable fill volume in millilitres.
        </li>
        <li>
          Multiply that number by 0.7–0.8 to get a starting wax weight in grams.
        </li>
      </ol>
      <p className="mt-3 text-base leading-7 text-ink/80">
        This method works for any jar shape. You do not need to rely on the
        ounce name.
      </p>

      <h2 className="mt-10 font-serif text-2xl">Why the numbers differ</h2>
      <p className="mt-3 text-base leading-7 text-ink/80">
        A jar sold as &ldquo;8 oz&rdquo; in one market may be sold as
        &ldquo;10 oz&rdquo; in another. Some suppliers quote the water
        capacity, others quote an estimated wax fill. Two jars with the same
        outside dimensions can have different internal volumes if the wall
        thickness or base thickness differs. That is why we list both the
        measured water capacity and the approximate wax fill on the Size Guide.
      </p>

      <h2 className="mt-10 font-serif text-2xl">Common mistakes</h2>
      <ul className="mt-3 list-disc space-y-1 pl-5 text-base leading-7 text-ink/80">
        <li>Treating the ounce name as the exact wax weight.</li>
        <li>Filling to the brim and leaving no headspace.</li>
        <li>Assuming two jars labeled the same have the same water capacity.</li>
        <li>Using a wax fill number from one supplier for a different jar.</li>
      </ul>
      <p className="mt-10 text-base leading-7 text-ink/80">
        Empty jars only. You fill the wax. Minimum order is {site.moq} pieces.
        If you have a target wax weight, tell us and we will recommend the
        closest jar from the Size Guide.
      </p>
      <p className="mt-3 text-base leading-7 text-ink/80">
        See the full{" "}
        <Link href="/size-guide" className="text-accent hover:underline">
          Size Guide
        </Link>{" "}
        for dimensions, water capacity, and approximate wax fill for every
        mould. Read the{" "}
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
