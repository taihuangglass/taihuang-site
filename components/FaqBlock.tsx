import { faqs, faqJsonLd } from "@/lib/faq";

export function FaqJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
    />
  );
}

export function FaqBlock({ heading = "FAQ" }: { heading?: string }) {
  return (
    <section>
      <p className="text-xs uppercase tracking-[0.16em] text-muted">FAQ</p>
      <h2 className="mt-2 font-serif text-3xl md:text-4xl">{heading}</h2>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {faqs.map((item) => (
          <details key={item.q} className="group py-4">
            <summary className="cursor-pointer list-none font-medium text-ink marker:content-none [&::-webkit-details-marker]:hidden">
              <span className="flex items-start justify-between gap-4">
                {item.q}
                <span className="mt-0.5 text-muted group-open:hidden">+</span>
                <span className="mt-0.5 hidden text-muted group-open:inline">
                  −
                </span>
              </span>
            </summary>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-ink/80">
              {item.a}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
