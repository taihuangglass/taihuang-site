import type { Metadata } from "next";
import { LidGuide } from "@/components/LidGuide";
import { getGuide } from "@/lib/guides";

const guide = getGuide("bamboo-candle-jar-lids");

export const metadata: Metadata = {
  title: guide.title,
  description: guide.description,
  alternates: { canonical: "/guides/bamboo-candle-jar-lids" },
};

export default function BambooLidsGuide() {
  return (
    <LidGuide
      current="bamboo-candle-jar-lids"
      eyebrow="Lids"
      title="Bamboo candle jar lids"
      intro="Bamboo lids for empty glass candle jars. Fit is matched to the jar mouth on the quote."
      options={["Natural bamboo", "Black bamboo"]}
    />
  );
}
