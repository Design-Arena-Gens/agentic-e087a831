export default function Page() {
  return (
    <main>
      <section className="hero">
        <h1>Launch your fashion brand with confidence</h1>
        <p>Follow the guide, generate your plan, budget your launch, and stay on track.</p>
      </section>

      <div className="grid">
        <a className="card" href="/guide">
          <h3>Step-by-step guide ?</h3>
          <p>Clear, proven sequence from idea to launch.</p>
        </a>
        <a className="card" href="/tools/plan">
          <h3>Business plan generator ?</h3>
          <p>Turn your thoughts into a crisp plan and download it.</p>
        </a>
        <a className="card" href="/tools/budget">
          <h3>Budget calculator ?</h3>
          <p>Estimate startup costs and runway in minutes.</p>
        </a>
        <a className="card" href="/tools/checklist">
          <h3>Launch checklist ?</h3>
          <p>Track your tasks with local progress saving.</p>
        </a>
      </div>

      <section className="section">
        <h2>What you?ll get</h2>
        <p>Practical tools built for first-time founders: focus, clarity, and momentum.</p>
        <ul>
          <li>Simple, actionable steps</li>
          <li>Auto-generated business plan</li>
          <li>Realistic budgeting for production</li>
          <li>Local progress tracking</li>
        </ul>
      </section>
    </main>
  );
}
