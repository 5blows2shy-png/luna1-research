import type { Metadata } from "next";
import Link from "next/link";
import { ResearchDisclaimer, ResearchSectionNav } from "@/components/research-ui";
import styles from "@/components/applied-finance/project.module.css";
import directory from "@/app/simple-home.module.css";

export const metadata: Metadata = { title: "Equity Research", description: "Source-aware company, industry and capital-flow research." };
const items = [
  { title: "Company research", description: "Business evidence, valuation, risks and sources.", href: "/research/companies/glw" },
  { title: "Capital Flows", description: "Trace investment across connected industries and companies.", href: "/research/capital-flows" },
  { title: "Filings & Earnings", description: "Review disclosures and capital-event evidence.", href: "/research/capital-flows/updates" },
  { title: "Investment Themes", description: "Explore structural trends and their financial implications.", href: "/research/themes" },
  { title: "Research Notes", description: "Read working questions and analytical notes.", href: "/research/notes" },
  { title: "BNY Research Case", description: "Examine business quality, valuation and optionality.", href: "/research/bny" },
  { title: "Quantitative Research", description: "Explore hypotheses and methods under development.", href: "/research/quantitative" },
] as const;
export default function ResearchPage() {
  return <article className={styles.page}><header><h1>Equity Research</h1><p>Company evidence, capital flows and investment analysis.</p></header><ResearchSectionNav /><section className={directory.directory} aria-label="Research directory"><ul>{items.map(item => <li key={item.href}><Link href={item.href}><span aria-hidden="true">◇</span><span><strong>{item.title}</strong><small>{item.description}</small></span><span aria-hidden="true">→</span></Link></li>)}</ul></section><ResearchDisclaimer /></article>;
}
