import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaLink, QUOTE_LABEL } from "@/components/CtaLink";
import { InquiryForm } from "@/components/InquiryForm";
import { ProductCard } from "@/components/ProductCard";
import { ProductPhoto } from "@/components/ProductPhoto";
import { TradeTerms } from "@/components/TradeTerms";
import { WhatsAppLink } from "@/components/WhatsAppLink";
import { heroNotes } from "@/lib/productNotes";
import {
  colorLabel,
  getProduct,
  imageLookLabel,
  priceLine,
  productDescription,
  products,
  relatedProducts,
  sizeLabel,
  soldLabel,
} from "@/lib/products";
import { specsForProduct } from "@/lib/productSpecs";
import { astmReport } from "@/lib/certs";
import { site } from "@/lib/site";
import { sizeGuideTargets } from "@/lib/sizeGuide";
import type { Metadata } from "next";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return {
    title: product.title,
    description: productDescription(product),
    alternates: { canonical: `/products/${slug}` },
  };
}

const linkClass = "text-accent hover:underline";

function ProductGuideNotes({ slug }: { slug: string }) {
  const glassAnchor =
    slug === "transparent-amber-glass-lid-box"
      ? "琥珀色带盖蜡烛罐"
      : slug === "black-glass-lid-box"
        ? "带盖黑色玻璃蜡烛罐"
        : slug === "amber-empty-spout-8-12"
          ? "带嘴按摩蜡烛罐"
          : null;
  const woodLead =
    slug === "black-glass-lid-box"
      ? "这只是玻璃盖，不是木盖。木盖按罐口另报，见"
      : slug === "black-luxury-lid-box"
        ? "这只自带盖和纸盒，规格里没有写木盖。木盖按罐口另报，见"
        : null;
  if (!glassAnchor && !woodLead) return null;

  return (
    <>
      {glassAnchor ? (
        <p className="mt-3 text-sm leading-6 text-ink/75">
          {slug === "amber-empty-spout-8-12"
            ? "这只没有盖。它和玻璃盖罐写在同一页："
            : "玻璃盖说明见"}{" "}
          <Link href="/guides/glass-lid-candle-jars" className={linkClass}>
            {glassAnchor}
          </Link>
          。
        </p>
      ) : null}
      {woodLead ? (
        <p className="mt-3 text-sm leading-6 text-ink/75">
          {woodLead}{" "}
          <Link href="/guides/wood-candle-jar-lids" className={linkClass}>
            带木盖的黑色蜡烛罐
          </Link>
          。
        </p>
      ) : null}
    </>
  );
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const related = relatedProducts(product);
  const look = imageLookLabel(product);
  const notes = heroNotes[product.slug];
  const mouldSpecs = specsForProduct(product);
  const mmLabel = mouldSpecs[0]?.sizeLabel ?? "Mouth / base / height (mm)";

  const specs = [
    ["Colors", product.colors.map(colorLabel).join(", ")],
    ["Shape", product.shape],
    ["Sizes", sizeLabel(product.sizesOz)],
    ["Lid", product.withLid ? "Yes" : "No"],
    ["Paper box", product.withBox ? "Yes" : "No"],
    ...(product.thickBottom ? [["Base", "Thick bottom"]] : []),
    ...(product.finish ? [["Finish", product.finish]] : []),
    ["Price", QUOTE_LABEL],
    ["MOQ", `${site.moq} pcs`],
    ...(typeof product.sold === "number"
      ? [["Sold", soldLabel(product.sold)] as [string, string]]
      : []),
  ];

  return (
    <div className="mx-auto max-w-6xl px-5 py-12 md:px-8">
      <p className="text-sm text-muted">
        <Link href="/products" className="hover:text-ink">
          Products
        </Link>
        <span className="mx-2">/</span>
        {product.title}
      </p>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="relative aspect-square overflow-hidden rounded-2xl border border-line bg-card">
          <div className="absolute inset-6">
            <ProductPhoto
              slug={product.slug}
              src={product.image}
              alt={product.title}
              fill
              priority
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-contain"
            />
          </div>
          {look ? (
            <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-muted">
              {look}
            </span>
          ) : null}
        </div>
        <div>
          <h1 className="font-serif text-4xl leading-tight">{product.title}</h1>
          <p className="mt-3 text-lg text-ink/80">{priceLine(product)}</p>
          <p className="mt-4 max-w-lg text-ink/75">{product.summary}</p>
          <p className="mt-3 text-sm text-muted">
            Empty glass vessel. You fill the candle. Quotes on request. No
            published USD price.
          </p>
          <ProductGuideNotes slug={product.slug} />
          <dl className="mt-8 divide-y divide-line border-y border-line">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between gap-4 py-3 text-sm">
                <dt className="text-muted">{k}</dt>
                <dd className="text-right capitalize">{v}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <CtaLink href="#inquiry">{QUOTE_LABEL}</CtaLink>
            <WhatsAppLink className="inline-block rounded-full border border-line px-5 py-2.5 text-sm hover:bg-card" />
          </div>
        </div>
      </div>

      <section className="mt-12 max-w-3xl">
        <h2 className="font-serif text-2xl">Sizes in millimetres</h2>
        {mouldSpecs.length > 0 ? (
          <>
            <div className="mt-4 overflow-x-auto rounded-2xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-card text-xs uppercase tracking-[0.08em] text-muted">
                  <tr>
                    <th className="px-3 py-2">Listing</th>
                    <th className="px-3 py-2">Mould</th>
                    <th className="px-3 py-2">{mmLabel}</th>
                    <th className="px-3 py-2">Water capacity (ml)</th>
                    <th className="px-3 py-2">Jar weight (g)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {mouldSpecs.map((row) => (
                    <tr key={`${row.oz}-${row.item.item}`}>
                      <td className="px-3 py-2">{row.oz} oz</td>
                      <td className="px-3 py-2">{row.item.item}</td>
                      <td className="px-3 py-2">{row.mm}</td>
                      <td className="px-3 py-2">{row.capacityMl}</td>
                      <td className="px-3 py-2">{row.weightG}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-sm leading-6 text-ink/75">
              Millimetre, millilitre and gram figures come from the{" "}
              {sizeGuideTargets(product.shape).map((target, index) => (
                <span key={target.href}>
                  {index > 0 ? " and the " : ""}
                  <Link href={target.href} className="text-accent hover:underline">
                    {target.label}
                  </Link>
                </span>
              ))}
              . Each ounce is matched to the mould whose water capacity is
              closest to the wax-fill rule on the Size Guide. The coloured
              listing does not lock one mould number — confirm on the quote.
              Wall thickness is not on the size sheet.
            </p>
          </>
        ) : (
          <p className="mt-3 text-sm leading-6 text-ink/75">
            {product.shape === "spout"
              ? "This spout jar is not in the four Size Guide series. Mouth, base, height, capacity and weight are confirmed on the quote. We do not publish millimetre figures that are not on the size sheet."
              : "Mouth, base, height, water capacity and jar weight for the standard moulds are in the Size Guide. This listing does not lock one mould number. Confirm millimetres on the quote."}{" "}
            {sizeGuideTargets(product.shape).map((target, index) => (
              <span key={target.href}>
                {index > 0 ? " " : ""}
                <Link href={target.href} className="text-accent hover:underline">
                  {target.label}
                </Link>
                .
              </span>
            ))}
          </p>
        )}
      </section>

      <div className="mt-10 max-w-3xl">
        <TradeTerms />
      </div>

      <section className="mt-10 max-w-2xl">
        <h2 className="font-serif text-2xl">Hot wax</h2>
        <p className="mt-3 text-sm leading-6 text-ink/75">
          Every jar in this catalog is a heat-resistant candle jar. The
          published ASTM C149 report covers two commissioned sample sizes. If
          you need a report for this size, say so on the inquiry.{" "}
          <Link
            href="/guides/heat-resistant-glass-candle-jars"
            className="text-accent hover:underline"
          >
            Heat-resistance report
          </Link>
          .{" "}
          <a href={astmReport.href} className="text-accent hover:underline">
            {astmReport.linkLabel}
          </a>
          .
        </p>
      </section>

      {notes ? (
        <section className="mt-10 max-w-2xl">
          <h2 className="font-serif text-2xl">About this vessel</h2>
          <div className="mt-3 space-y-3 text-sm leading-6 text-ink/75">
            {notes.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ul className="mt-4 space-y-2 text-sm">
            {notes.also.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-accent hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="inquiry" className="mt-16 scroll-mt-24">
        <h2 className="font-serif text-3xl">Request a Quote</h2>
        <div className="mt-6 max-w-2xl rounded-2xl border border-line bg-card p-6">
          <InquiryForm variant="product" defaultSku={product.slug} />
        </div>
      </section>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-serif text-3xl">Related vessels</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.slug} product={p} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
