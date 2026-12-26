import type { Metadata } from "next";
import Link from "next/link";
import { ResearchDisclaimer } from "@/components/research-ui";
import styles from "@/components/applied-finance/project.module.css";
import directory from "@/app/simple-home.module.css";

export const metadata: Metadata = { title: "Financial Data Analytics", description: "Applied financial modeling and analytical work samples." };

export default function FinancialDataAnalytics() {
  const links = [
    ["Cloud FinOps dashboard", "Simulated cost allocation and forecasts.", "/recruiter/projects/cloud-finops"],
    ["Data center investment model", "Illustrative project economics and sensitivities.", "/recruiter/projects/data-center-investment-model"],
    ["Architecture and methodology guide", "Implementation, evidence and limitations.", "/applied-projects/hiring-manager-guide"],
  ];
  return <article className={styles.page}><header><h1>Financial Data Analytics</h1><p>Models, simulated datasets and documented methods.</p></header><section className={directory.directory} aria-label="Financial data analytics"><ul>{links.map(([title, description, href]) => <li key={href}><Link href={href}><span aria-hidden="true">◇</span><span><strong>{title}</strong><small>{description}</small></span><span aria-hidden="true">→</span></Link></li>)}</ul></section><ResearchDisclaimer /></article>;
}
