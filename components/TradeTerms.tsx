import { site } from "@/lib/site";

const terms = [
  {
    label: "MOQ",
    value: `${site.moq} pcs per size per color`,
  },
  {
    label: "Lead time",
    value: "Production finished within 10 working days after payment",
  },
  {
    label: "Samples",
    value: "Stock samples are free; customer pays shipping only",
  },
] as const;

export function TradeTerms({ className = "" }: { className?: string }) {
  return (
    <section
      className={`rounded-2xl border border-line bg-card p-6 ${className}`}
    >
      <p className="text-xs uppercase tracking-[0.16em] text-muted">
        How we quote
      </p>
      <h2 className="mt-2 font-serif text-2xl">MOQ, lead time, samples</h2>
      <dl className="mt-5 divide-y divide-line border-y border-line">
        {terms.map((row) => (
          <div
            key={row.label}
            className="grid gap-1 py-3 sm:grid-cols-[8rem_1fr] sm:gap-4"
          >
            <dt className="text-sm font-medium text-ink">{row.label}</dt>
            <dd className="text-sm leading-6 text-ink/80">{row.value}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
