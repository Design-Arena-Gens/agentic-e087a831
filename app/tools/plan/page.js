'use client';

import { useMemo, useState } from 'react';

const defaultState = {
  brand: '',
  niche: '',
  customer: '',
  problem: '',
  products: '',
  differentiator: '',
  pricing: '',
  channels: '',
  marketing: '',
  operations: '',
  roadmap: '',
  milestones: '',
};

export default function PlanTool() {
  const [form, setForm] = useState(defaultState);
  const [plan, setPlan] = useState('');

  const canGenerate = useMemo(() => form.brand && form.niche && form.products, [form]);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  function generate() {
    const md = `# ${form.brand} ? One?Page Plan\n\n` +
`## Niche & Customer\n${form.niche}\n\n**Customer**: ${form.customer}\n\n` +
`## Value Proposition\n${form.problem}\n\n**Differentiator**: ${form.differentiator}\n\n` +
`## Products\n${form.products}\n\n**Pricing**: ${form.pricing}\n\n` +
`## Go?to?Market\n**Channels**: ${form.channels}\n\n**Marketing**: ${form.marketing}\n\n` +
`## Operations\n${form.operations}\n\n` +
`## Roadmap\n${form.roadmap}\n\n` +
`## 90?Day Milestones\n${form.milestones}\n`;
    setPlan(md);
  }

  function download() {
    const blob = new Blob([plan], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${(form.brand || 'plan').replace(/\s+/g, '-')}-plan.md`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <main>
      <section className="hero">
        <h1>Business plan generator</h1>
        <p>Fill the fields and generate a clean one?pager you can share.</p>
      </section>

      <div className="section">
        <div className="row two">
          <div>
            <label>Brand name</label>
            <input className="input" value={form.brand} onChange={update('brand')} placeholder="e.g., NORTH SHORE" />
          </div>
          <div>
            <label>Niche</label>
            <input className="input" value={form.niche} onChange={update('niche')} placeholder="e.g., technical streetwear for city cyclists" />
          </div>
        </div>

        <div style={{ height: 12 }} />

        <div className="row two">
          <div>
            <label>Customer</label>
            <textarea rows={3} className="input" value={form.customer} onChange={update('customer')} placeholder="Who are they? What do they value?" />
          </div>
          <div>
            <label>Problem / Job?to?be?done</label>
            <textarea rows={3} className="input" value={form.problem} onChange={update('problem')} placeholder="What need do you solve?" />
          </div>
        </div>

        <div style={{ height: 12 }} />

        <div>
          <label>Products</label>
          <textarea rows={4} className="input" value={form.products} onChange={update('products')} placeholder="Start with 3?6 SKUs; include your hero product" />
        </div>

        <div style={{ height: 12 }} />

        <div className="row two">
          <div>
            <label>Differentiator</label>
            <textarea rows={3} className="input" value={form.differentiator} onChange={update('differentiator')} placeholder="What makes you meaningfully different?" />
          </div>
          <div>
            <label>Pricing</label>
            <textarea rows={3} className="input" value={form.pricing} onChange={update('pricing')} placeholder="Target margins and MSRP" />
          </div>
        </div>

        <div style={{ height: 12 }} />

        <div className="row two">
          <div>
            <label>Sales channels</label>
            <textarea rows={3} className="input" value={form.channels} onChange={update('channels')} placeholder="e.g., DTC website, select boutiques" />
          </div>
          <div>
            <label>Marketing</label>
            <textarea rows={3} className="input" value={form.marketing} onChange={update('marketing')} placeholder="Creators, email, launch story, PR angles" />
          </div>
        </div>

        <div style={{ height: 12 }} />

        <div className="row two">
          <div>
            <label>Operations</label>
            <textarea rows={3} className="input" value={form.operations} onChange={update('operations')} placeholder="Company setup, production, logistics, support" />
          </div>
          <div>
            <label>Roadmap</label>
            <textarea rows={3} className="input" value={form.roadmap} onChange={update('roadmap')} placeholder="0?3 months, 3?6 months, 6?12 months" />
          </div>
        </div>

        <div style={{ height: 12 }} />

        <div>
          <label>90?day milestones</label>
          <textarea rows={3} className="input" value={form.milestones} onChange={update('milestones')} placeholder="Sampling done, site live, first drop shipped, etc." />
        </div>

        <div style={{ height: 16 }} />

        <button className="btn" onClick={generate} disabled={!canGenerate}>
          Generate plan
        </button>
      </div>

      {plan && (
        <div className="section">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Preview</h2>
            <button className="btn" onClick={download}>Download .md</button>
          </div>
          <pre className="code" style={{ whiteSpace: 'pre-wrap' }}>{plan}</pre>
        </div>
      )}
    </main>
  );
}
