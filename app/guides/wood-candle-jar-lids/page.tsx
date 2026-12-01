import type { Metadata } from "next";
import Link from "next/link";
import { LidGuide } from "@/components/LidGuide";
import { getGuide } from "@/lib/guides";

const guide = getGuide("wood-candle-jar-lids");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: "/guides/wood-candle-jar-lids" },
};

export default function WoodLidsGuide() {
  return (
    <LidGuide
      current="wood-candle-jar-lids"
      eyebrow="Lids"
      title="带木盖的黑色蜡烛罐"
      intro="Wood lids for empty black glass candle jars. The black jars are in the catalog; the wood lid is matched to the jar mouth on the quote. Empty jars only. MOQ 240. Price on inquiry."
      note={
        <p className="mt-4 text-base leading-7 text-ink/80">
          黑色玻璃罐在目录里。木盖按罐口在报价里配，不写成某一只现成罐自带的盖。
          <Link
            href="/products/black-glass-lid-box"
            className="text-accent hover:underline"
          >
            带盖黑色玻璃蜡烛罐
          </Link>
          的盖子是玻璃盖，不是木盖。
        </p>
      }
      options={["Wood", "Wood grain"]}
    />
  );
}
