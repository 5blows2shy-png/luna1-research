import type { Metadata } from "next";
import { ResearchNotesFilter } from "@/components/research-notes-filter";
import {
  ResearchDisclaimer,
  ResearchSectionNav,
} from "@/components/research-ui";
import { researchNotes } from "@/lib/research-content";
import styles from "@/components/applied-finance/project.module.css";

export const metadata: Metadata = {
  title: "Research Notes",
  description:
    "Draft company, theme, macro, and process notes from Luna1 Research.",
};
export default function ResearchNotesPage() {
  return (
    <article className={styles.page}>
      <header><h1>Research Notes</h1><p>Questions and observations before a full conclusion.</p></header>
      <section>
        <ResearchSectionNav />
        <ResearchNotesFilter notes={researchNotes} />
      </section>
      <section className="research-disclaimer-section">
        <ResearchDisclaimer />
      </section>
    </article>
  );
}
