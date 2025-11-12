export const metadata = { title: "Guide - Fashion Brand Starter" };

const steps = [
  {
    title: "Define niche and customer",
    details:
      "Pick a tight niche (e.g., technical streetwear for city cyclists). Write a 1-paragraph customer profile: who they are, what they value, why they buy.",
  },
  {
    title: "Brand identity",
    details:
      "Name, values, tone, and a simple visual direction. Secure domain and social handles early.",
  },
  {
    title: "Range planning",
    details:
      "Start small (3?6 SKUs). Focus on one hero product. Decide sizes, colors, minimum order quantities.",
  },
  {
    title: "Sourcing and sampling",
    details:
      "Find suppliers/factories. Create tech packs. Order samples. Iterate until quality and fit are right.",
  },
  {
    title: "Unit economics",
    details:
      "Cost of goods, target margin, MSRP, and channel margin. Validate pricing aligns with market.",
  },
  {
    title: "Operations",
    details:
      "Set up company, tax IDs, basic accounting, inventory tracking, and a 3PL or shipping workflow.",
  },
  {
    title: "E?commerce setup",
    details:
      "Launch a simple store (e.g., Shopify). Product photos, descriptions, policies, and email capture.",
  },
  {
    title: "Pre?launch audience",
    details:
      "Collect emails. Share development progress. Offer early access. Collaborate with micro?creators.",
  },
  {
    title: "Launch",
    details:
      "Limited drop with a clear story. Tight timeline. Measure sell?through, AOV, conversion, and CAC.",
  },
  {
    title: "Iterate",
    details:
      "Double?down on what sold. Improve what didn?t. Add SKUs methodically. Watch cashflow closely.",
  },
];

export default function GuidePage() {
  return (
    <main>
      <section className="hero">
        <h1>Step?by?step guide</h1>
        <p>Short, practical steps to go from idea to launch.</p>
      </section>

      <div className="section">
        {steps.map((s, i) => (
          <div key={i} style={{ marginBottom: 16 }}>
            <div style={{ fontWeight: 700 }}>{i + 1}. {s.title}</div>
            <div className="small" style={{ marginTop: 6 }}>{s.details}</div>
          </div>
        ))}
      </div>

      <div className="section">
        <h2>Documents you need</h2>
        <ul>
          <li>One?page business plan</li>
          <li>Unit economics sheet</li>
          <li>Budget and cashflow forecast</li>
          <li>Production timeline</li>
          <li>Launch checklist</li>
        </ul>
      </div>
    </main>
  );
}
