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
      title="Wood candle jar lids"
      intro="Wood lids for empty glass candle jars. Fit is matched to the jar mouth on the quote."
      options={["Wood", "Wood grain"]}
    />
  );
}
