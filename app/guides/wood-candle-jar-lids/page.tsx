import type { Metadata } from "next";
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
      options={["Wood", "Wood grain"]}
    />
  );
}
