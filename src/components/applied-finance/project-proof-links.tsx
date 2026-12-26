import Link from "next/link";
import type { PortfolioProject } from "@/data/portfolio-projects";
import { portfolioProjectGithubHref } from "@/data/portfolio-projects";
import styles from "./project.module.css";

export function ProjectProofLinks({ project }: { project: PortfolioProject }) {
  return <div className={styles.proofLinks} aria-label={`${project.title} project links`}>
    <Link href={project.liveDemoHref}>Live demo <span aria-hidden="true">→</span></Link>
    <a href={portfolioProjectGithubHref(project)} target="_blank" rel="noreferrer">GitHub source <span aria-hidden="true">↗</span></a>
    <Link href={project.caseStudyHref}>Case study <span aria-hidden="true">→</span></Link>
  </div>;
}
