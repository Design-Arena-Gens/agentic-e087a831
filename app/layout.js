export const metadata = {
  title: "Fashion Brand Starter Toolkit",
  description: "Plan, budget, and launch your fashion brand",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <div className="container">
          <nav className="nav">
            <a className="brand" href="/">
              <span className="brand-badge" />
              Fashion Brand Starter
            </a>
            <div className="links">
              <a href="/guide">Guide</a>
              <a href="/tools/plan">Plan</a>
              <a href="/tools/budget">Budget</a>
              <a href="/tools/checklist">Checklist</a>
            </div>
          </nav>
          {children}
          <footer className="footer">
            <div>? {new Date().getFullYear()} Fashion Brand Starter</div>
            <div className="small">Built for rapid launch and clarity</div>
          </footer>
        </div>
      </body>
    </html>
  );
}
