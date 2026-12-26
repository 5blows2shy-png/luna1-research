import Link from 'next/link';
import styles from '@/components/applied-finance/project.module.css';
export const metadata = { title: 'Data centers and clean energy investment' };
export default function EnergyBrief() {
  return <article className={styles.page}>
    <Link href="/applied-projects">← Projects</Link>
    <section className={styles.projectSection} aria-labelledby="energy-research-title">
<span className={styles.meta}>Independent research brief · November 10, 2026</span>
<h1 id="energy-research-title">How Rising Data Center Electricity Demand Is Reshaping Clean Energy Investment</h1>
<p>A two-page analysis of clean-power procurement, grid constraints and investment underwriting, with a hypothetical 10 MW electricity-cost example and downside considerations.</p>
<a href="/downloads/data-center-electricity-clean-energy-analysis.docx" download>Download two-page clean energy analysis (Word) →</a>
<p className={styles.note}>Public-source research and illustrative calculations. The operating example does not represent an actual facility or employer results.</p>
<details><summary>Research sources</summary><ul>
<li><a href="https://www.iea.org/reports/key-questions-on-energy-and-ai/executive-summary">IEA · Key Questions on Energy and AI (2026)</a></li>
<li><a href="https://eta.lbl.gov/publications/united-states-data-center-energy-2025">Berkeley Lab · United States Data Center Energy Usage Report 2025 Update (June 2026)</a></li>
<li><a href="https://www.iea.org/reports/energy-and-ai/energy-supply-for-ai">IEA · Energy supply for AI (2025)</a></li>
<li><a href="https://eta.lbl.gov/publications/queued-2026-edition-characteristics">Berkeley Lab · Queued Up 2026 Edition</a></li>
</ul></details>
</section>
  </article>;
}
