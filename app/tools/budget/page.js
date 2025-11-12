'use client';

import { useMemo, useState } from 'react';

const defaultCosts = {
  design: 1500,
  sampling: 2000,
  production: 8000,
  packaging: 600,
  website: 500,
  marketing: 1500,
  misc: 500,
  monthlyFixed: 900,
  runwayMonths: 6,
};

export default function BudgetTool() {
  const [costs, setCosts] = useState(defaultCosts);

  const update = (k) => (e) => setCosts((c) => ({ ...c, [k]: Number(e.target.value || 0) }));

  const startup = useMemo(() => {
    return costs.design + costs.sampling + costs.production + costs.packaging + costs.website + costs.marketing + costs.misc;
  }, [costs]);

  const runway = useMemo(() => {
    return costs.monthlyFixed * costs.runwayMonths;
  }, [costs]);

  const total = startup + runway;

  const breakevenUnits = (targetMarginPct = 65, avgMsrp = 80) => {
    const margin = targetMarginPct / 100;
    const grossProfitPerUnit = avgMsrp * margin;
    if (!grossProfitPerUnit) return 0;
    return Math.ceil(total / grossProfitPerUnit);
  };

  return (
    <main>
      <section className="hero">
        <h1>Budget calculator</h1>
        <p>Estimate startup costs, runway, and breakeven units.</p>
      </section>

      <div className="section">
        <div className="row three">
          <div>
            <label>Design ($)</label>
            <input className="input" type="number" value={costs.design} onChange={update('design')} />
          </div>
          <div>
            <label>Sampling ($)</label>
            <input className="input" type="number" value={costs.sampling} onChange={update('sampling')} />
          </div>
          <div>
            <label>Production ($)</label>
            <input className="input" type="number" value={costs.production} onChange={update('production')} />
          </div>
          <div>
            <label>Packaging ($)</label>
            <input className="input" type="number" value={costs.packaging} onChange={update('packaging')} />
          </div>
          <div>
            <label>Website ($)</label>
            <input className="input" type="number" value={costs.website} onChange={update('website')} />
          </div>
          <div>
            <label>Marketing ($)</label>
            <input className="input" type="number" value={costs.marketing} onChange={update('marketing')} />
          </div>
          <div>
            <label>Misc ($)</label>
            <input className="input" type="number" value={costs.misc} onChange={update('misc')} />
          </div>
          <div>
            <label>Monthly fixed costs ($)</label>
            <input className="input" type="number" value={costs.monthlyFixed} onChange={update('monthlyFixed')} />
          </div>
          <div>
            <label>Runway (months)</label>
            <input className="input" type="number" value={costs.runwayMonths} onChange={update('runwayMonths')} />
          </div>
        </div>
      </div>

      <div className="section">
        <h2>Results</h2>
        <div className="row three">
          <Stat label="Startup costs" value={`$${startup.toLocaleString()}`} />
          <Stat label="Runway budget" value={`$${runway.toLocaleString()}`} />
          <Stat label="Total needed" value={`$${total.toLocaleString()}`} />
        </div>
        <div style={{ height: 12 }} />
        <div className="row two">
          <Breakeven total={total} compute={breakevenUnits} />
          <Tips />
        </div>
      </div>
    </main>
  );
}

function Stat({ label, value }) {
  return (
    <div className="card">
      <div className="small">{label}</div>
      <div style={{ fontSize: 24, fontWeight: 800, marginTop: 4 }}>{value}</div>
    </div>
  );
}

function Breakeven({ total, compute }) {
  const [margin, setMargin] = useState(65);
  const [msrp, setMsrp] = useState(80);
  const units = compute(margin, msrp);
  return (
    <div className="card">
      <div style={{ fontWeight: 700, marginBottom: 8 }}>Breakeven units</div>
      <div className="row two">
        <div>
          <label>Target margin (%)</label>
          <input className="input" type="number" value={margin} onChange={(e) => setMargin(Number(e.target.value || 0))} />
        </div>
        <div>
          <label>Average MSRP ($)</label>
          <input className="input" type="number" value={msrp} onChange={(e) => setMsrp(Number(e.target.value || 0))} />
        </div>
      </div>
      <div style={{ marginTop: 10 }} className="small">Units to recover total budget</div>
      <div style={{ fontSize: 28, fontWeight: 800 }}>{units.toLocaleString()}</div>
    </div>
  );
}

function Tips() {
  return (
    <div className="card">
      <div style={{ fontWeight: 700, marginBottom: 8 }}>Tips</div>
      <ul>
        <li>Start with a tight first run to reduce risk.</li>
        <li>Prioritize one hero SKU and nail the fit/quality.</li>
        <li>Use pre?orders to validate demand and fund production.</li>
      </ul>
    </div>
  );
}
