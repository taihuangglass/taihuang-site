import type { Metadata } from "next";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { FaqBlock, FaqJsonLd } from "@/components/FaqBlock";
import { TradeTerms } from "@/components/TradeTerms";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Taihuang Glass FAQ: factory in Xuzhou, 100,000 pcs a day, free stock samples, MOQ 240 pcs per size per color, 10-day lead time, packing, and RoHS coating.",
  alternates: { canonical: "/faq" },
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12 md:px-8">
      <FaqJsonLd />
      <p className="text-xs uppercase tracking-[0.16em] text-muted">
        {site.brand}
      </p>
      <FaqBlock heading="Questions buyers ask" />
      <div className="mt-10">
        <TradeTerms />
      </div>
      <p className="mt-8 text-sm leading-6 text-ink/80">
        Email{" "}
        <a className="text-accent hover:underline" href={`mailto:${site.email}`}>
          {site.email}
        </a>{" "}
        with the jar, quantity, color, and lid.
      </p>
      <div className="mt-6">
        <CtaLink href="/contact">{QUOTE_LABEL}</CtaLink>
      </div>
    </div>
  );
}
