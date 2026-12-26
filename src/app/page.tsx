import Link from "next/link";
import Image from "next/image";
import styles from "./simple-home.module.css";
import { professionalPositioning } from "@/lib/professional-profile";

const destinations = [
  { title: "Equity Research", description: "Company analysis, investment theses and sources.", href: "/research" },
  { title: "Quantitative Research", description: "Research questions and analytical methods in development.", href: "/research/quantitative" },
  { title: "Financial Data Analytics", description: "Reporting, modeling and analytical work samples.", href: "/research/financial-data-analytics" },
  { title: "Infrastructure & Data Center Finance", description: "Investment cases, power economics and capital flows.", href: "/recruiter/projects/lee-data-center" },
  { title: "Cloud FinOps", description: "Explore cloud cost allocation and infrastructure economics.", href: "/cloudspend" },
  { title: "Applied Projects", description: "Interactive financial models and applied analysis.", href: "/applied-projects" },
  { title: "Development Journal", description: "A record of platform work and ongoing projects.", href: "/development-log" },
  { title: "About", description: "Background and research approach.", href: "/about" },
] as const;

export default function Home() {
  return <div className={styles.home}>
    <section className={styles.introduction}>
      <Image src="/brand/luna1-prism.svg" width={48} height={48} alt="" className={styles.emblem} />
      <h1>LUNA1 RESEARCH</h1>
      <p className={styles.subtitle}>Independent Financial &amp; Technology Research</p>
      <p>{professionalPositioning}</p>
      <Link className={styles.profileLink} href="/recruiter">View professional profile →</Link>
    </section>
    <section className={styles.directory} aria-labelledby="directory-title">
      <h2 id="directory-title">Explore the work</h2>
      <ul>{destinations.map(item => <li key={item.href}><Link href={item.href}><span aria-hidden="true">◇</span><span><strong>{item.title}</strong><small>{item.description}</small></span><span aria-hidden="true">→</span></Link></li>)}</ul>
    </section>
    <section className={styles.note}><Link href="/research/capital-flows">Capital Flows</Link><span aria-hidden="true"> · </span><Link href="/portfolio">Portfolio &amp; Decision Reviews</Link><span aria-hidden="true"> · </span><Link href="/contact">Contact</Link><p>Educational research and independent projects. Sources and limitations are identified within each work sample.</p></section>
  </div>;
}
