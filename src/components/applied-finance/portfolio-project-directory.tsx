import { portfolioProjects } from "@/data/portfolio-projects";
import { ProjectProofLinks } from "./project-proof-links";
import styles from "./project.module.css";

export function PortfolioProjectDirectory() {
  return <section className={styles.projectSection} id="project-directory" aria-labelledby="project-directory-title">
    <span className="eyebrow">Project access</span>
    <h2 id="project-directory-title">Live work, source code, and documented judgment.</h2>
    <p>Each project preserves its working interactive experience while linking to its implementation and a professional evidence trail. Data status is shown before review.</p>
    <div className={styles.projects}>{portfolioProjects.map(project => <article className={styles.preview} key={project.slug}>
      <span className={styles.meta}>{project.deploymentStatus}</span>
      <div><span className={styles.meta}>{project.category}</span><h3>{project.title}</h3><p>{project.summary}</p><small className={styles.meta}>{project.dataClassification}</small></div>
      <aside><ProjectProofLinks project={project} /></aside>
    </article>)}</div>
  </section>;
}
