import Link from 'next/link';
import { ChevronRight, type LucideIcon, Building2, Cloud, ChartColumn, BookOpen, Leaf, Calculator, ChartSpline } from 'lucide-react';
import { professionalCaseStudies, caseStudyHref } from '@/data/professional-case-studies';
import { leeHref } from '@/lib/lee-data-center';
import styles from './directory.module.css';

export const metadata = { title: 'Projects', description: 'Explore Shy Lee’s financial models, cloud applications and equity research.', alternates: { canonical: '/applied-projects' } };

type Project = { title: string; detail: string; href?: string; icon: LucideIcon };
const projects: Project[] = [
  { title: 'Project Genesis', detail: '10 MW data center investment model', icon: Building2, href: leeHref },
  { title: 'Luna1 CloudSpend', detail: 'Cloud spending and VM utilization', icon: Cloud, href: '/cloudspend' },
  { title: 'WD-40 Company', detail: 'Equity research · NASDAQ WDFC', icon: BookOpen, href: '/recruiter/research-challenge' },
  { title: 'Cloud FinOps', detail: 'Cost optimization and Power BI', icon: ChartColumn, href: '/recruiter/projects/cloud-finops' },
  { title: 'Nonprofit FP&A', detail: 'Budget and variance dashboard', icon: Calculator, href: '/recruiter/projects/nonprofit-fpa-dashboard' },
  { title: 'Data Centers & Clean Energy', detail: 'Electricity demand and investment', icon: Leaf, href: '/applied-projects/clean-energy' },
  { title: 'SMA Confluence', detail: 'Simple moving average analysis', icon: ChartSpline },
];

export default function Projects() {
  return <article className={styles.directory}>
    <header><h1>Projects</h1><Link href="/applied-projects/hiring-manager-guide">Hiring Manager Guide</Link></header>
    <ul aria-label="Projects">{projects.map(({title, detail, icon: Icon, href}) => {
      const contents = <><Icon size={21} strokeWidth={1.6} aria-hidden/><strong>{title}</strong><span>{detail}</span></>;
      return <li key={title}>{href
        ? <Link href={href} aria-label={title}>{contents}<ChevronRight size={18} aria-hidden/></Link>
        : <div>{contents}<small>Pending</small></div>}</li>;
    })}</ul>
    <section id="professional-case-studies">
      <small>Case studies</small>
      <h2>Three perspectives. A shared analytical discipline.</h2>
      <div>{professionalCaseStudies.map(study => <Link key={study.slug} href={caseStudyHref(study.slug)}>{study.category}<ChevronRight size={17} aria-hidden/></Link>)}</div>
    </section>
  </article>;
}
