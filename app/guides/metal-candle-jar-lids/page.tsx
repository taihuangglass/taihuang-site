import type { Metadata } from "next";
import { LidGuide } from "@/components/LidGuide";
import { getGuide } from "@/lib/guides";

const guide = getGuide("metal-candle-jar-lids");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: "/guides/metal-candle-jar-lids" },
};

export default function MetalLidsGuide() {
  return (
    <LidGuide
      current="metal-candle-jar-lids"
      eyebrow="Lids"
      title="Metal candle jar lids"
      intro="Metal lids for empty glass candle jars. Finishes listed below. Fit is matched to the jar mouth on the quote."
      options={["Gold", "Rose gold", "Silver", "Black"]}
    />
  );
}
