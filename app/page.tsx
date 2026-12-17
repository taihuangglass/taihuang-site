import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { FaqBlock, FaqJsonLd } from "@/components/FaqBlock";
import { PackagingMedia } from "@/components/PackagingMedia";
import { ProductCard } from "@/components/ProductCard";
import { TradeTerms } from "@/components/TradeTerms";
import { products } from "@/lib/products";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "太黄玻璃蜡烛罐",
  description:
    "太黄玻璃蜡烛罐. Taihuang Glass: factory-direct empty jars from Xuzhou, China. Custom colors, logos and lids. Free stock samples, MOQ 240 pcs, 10-day production.",
  alternates: { canonical: "/" },
};

const finder = [
  { href: "/products/amber-empty-spout-8-12", label: "带嘴按摩蜡烛罐" },
  { href: "/products/transparent-amber-glass-lid-box", label: "琥珀色带盖蜡烛罐" },
  { href: "/products/black-glass-lid-box", label: "带盖黑色玻璃蜡烛罐" },
  { href: "/products/amber-square-lids", label: "带盖方形玻璃蜡烛罐" },
  { href: "/products/iridescent-clear-pink-black", label: "彩虹色蜡烛罐" },
  { href: "/products/iridescent-clear-lid", label: "彩虹色带盖罐" },
  { href: "/products/clear-gray-lid", label: "6盎司透明灰罐" },
  { href: "/guides/wood-candle-jar-lids", label: "带木盖的黑色蜡烛罐" },
  { href: "/size-guide", label: "蜡烛罐尺寸表" },
];

const oem = [
  {
    title: "Color",
    body: "Solid, frosted, iridescent, or a pantone you send.",
  },
  {
    title: "Bottle logo",
    body: "Silk screen or decal on the vessel. Describe the mark in your inquiry.",
  },
  {
    title: "Lids",
    body: "Bamboo, wood, or metal lids to match the line.",
  },
  {
    title: "Paper box",
    body: "Plain or printed paper boxes for private-label packing.",
  },
];

export default function Home() {
  return (
    <>
      <section className="relative isolate min-h-[72vh] overflow-hidden">
        <Image
          src="/hero.jpg"
          alt="Empty glass candle jars on a work table"
          fill
          priority
          className="object-cover"
        />
        <div className="absolute inset-0 bg-ink/45" />
        <div className="relative mx-auto flex min-h-[72vh] max-w-6xl flex-col justify-end px-5 py-16 md:px-8">
          <p className="text-xs uppercase tracking-[0.22em] text-paper/80">
            {site.tagline}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-tight text-paper md:text-6xl">
            太黄玻璃蜡烛罐
          </h1>
          <p className="mt-4 max-w-xl text-base text-paper/85 md:text-lg">
            太黄玻璃在徐州做空玻璃蜡烛罐。颜色、瓶标、盖子和纸盒可配。起订{" "}
            {site.moq} 只，价格询价。
          </p>
          <p className="mt-3 max-w-xl text-base text-paper/85 md:text-lg">
            Taihuang Glass makes empty glass candle jars in Xuzhou. You fill
            the wax. Color, logo, lids, and paper boxes. Price on inquiry. MOQ{" "}
            {site.moq} pcs.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <CtaLink href="/contact" variant="on-dark">
              {QUOTE_LABEL}
            </CtaLink>
            <Link
              href="/products"
              className="rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:bg-card"
            >
              View vessels
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pt-12 md:px-8">
        <h2 className="font-serif text-2xl">按罐找</h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/75">
          没有 6 oz 琥珀色罐。6 oz 是透明灰带盖罐。琥珀色带盖是 4 oz、7 oz、8
          oz、10 oz 或 12 oz。
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {finder.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="text-accent hover:underline">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-muted">
              Catalog
            </p>
            <h2 className="mt-2 font-serif text-3xl md:text-4xl">
              Fifteen empty vessels
            </h2>
          </div>
          <Link href="/products" className="text-sm text-accent hover:underline">
            All products
          </Link>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <ProductCard key={p.slug} product={p} priority={i < 3} />
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">
            Add-ons
          </p>
          <h2 className="mt-2 font-serif text-3xl md:text-4xl">
            Lids &amp; Packaging
          </h2>
          <p className="mt-3 max-w-2xl text-ink/75">
            Optional lids and custom boxes with jar orders. Not sold as a
            standalone shop.
          </p>
          <div className="mt-10">
            <PackagingMedia />
          </div>
          <Link
            href="/packaging"
            className="mt-8 inline-block text-sm font-medium text-accent hover:underline"
          >
            Lid and box options
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">
          Custom OEM
        </p>
        <h2 className="mt-2 max-w-2xl font-serif text-3xl md:text-4xl">
          Finish the jar to the brand, then you fill it.
        </h2>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {oem.map((item) => (
            <div key={item.title} className="rounded-2xl border border-line p-5">
              <h3 className="font-serif text-xl">{item.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{item.body}</p>
            </div>
          ))}
        </div>
        <Link
          href="/custom"
          className="mt-8 inline-block text-sm font-medium text-accent hover:underline"
        >
          OEM options
        </Link>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <p className="text-xs uppercase tracking-[0.16em] text-muted">Factory</p>
        <h2 className="mt-2 font-serif text-3xl md:text-4xl">{site.legalName}</h2>
        <p className="mt-4 max-w-2xl text-base leading-7 text-ink/80">
          {site.address}. Empty glass candle jars and vessels for candle brands,
          private label, and wholesale. Inspection reports on request — see About
          for the two reports we publish.
        </p>
        <p className="mt-3 max-w-2xl text-base leading-7 text-ink/80">
          Millimetre sizes for every mould are in the{" "}
          <Link href="/size-guide" className="text-accent hover:underline">
            Size Guide
          </Link>
          . Ounce names for the 15 finished listings are in{" "}
          <Link
            href="/guides/glass-candle-jar-sizes"
            className="text-accent hover:underline"
          >
            ounce sizes
          </Link>
          . For hot-wax pouring, start with{" "}
          <Link
            href="/guides/heat-resistant-glass-candle-jars"
            className="text-accent hover:underline"
          >
            heat-resistant glass candle jars
          </Link>
          . That page has the ASTM C149 report and the inquiry details.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <CtaLink href="/contact">{QUOTE_LABEL}</CtaLink>
          <Link
            href="/about"
            className="rounded-full border border-line px-5 py-2.5 text-sm hover:bg-card"
          >
            About the factory
          </Link>
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-8">
          <TradeTerms />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8">
        <FaqJsonLd />
        <FaqBlock heading="Questions buyers ask" />
        <Link
          href="/faq"
          className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
        >
          All FAQ
        </Link>
      </section>
    </>
  );
}
