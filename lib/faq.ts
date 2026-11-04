export const faqs = [
  {
    q: "What products do you make?",
    a: "Heat-resistant glass candle jars with custom food-grade color coating, plus matching metal, bamboo, wood and glass lids. Custom logos are available.",
  },
  {
    q: "Where is your factory?",
    a: "Xuzhou, Jiangsu Province, China, about 1 hour from the nearest airport. Factory visits are welcome.",
  },
  {
    q: "What is your production capacity?",
    a: "Up to 100,000 custom-color pieces per day.",
  },
  {
    q: "Can I get samples?",
    a: "Yes. Stock samples are free; you only pay the shipping cost.",
  },
  {
    q: "What is your MOQ?",
    a: "240 pcs per size per color.",
  },
  {
    q: "What is your lead time?",
    a: "Production is finished within 10 working days after payment.",
  },
  {
    q: "How do you pack to avoid breakage?",
    a: "Custom anti-collision cartons. The industry breakage rate is about 3%; ours is below 2%. Packing videos are available on request.",
  },
  {
    q: "Is your color coating RoHS compliant?",
    a: "Yes. The RoHS test report is issued under our paint supplier's name, because the supplier carries out the testing on the coating. We use this certified paint on our jars. The report is available on request.",
  },
] as const;

export const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};
