import type { Metadata } from "next";
import { DevelopmentLogFilter } from "@/components/development-log-filter";
import styles from "@/components/applied-finance/project.module.css";
import { developmentLogEntries } from "@/lib/development-log";

export const metadata: Metadata = {
  title: "Development Log",
  description:
    "A transparent timeline of the strategy, research, portfolio, and platform decisions behind Luna1 Research.",
};

export default function DevelopmentLogPage() {
  return (
    <article className={styles.page}>
      <header><h1>Development Log</h1><p>Changes, lessons and verified development dates.</p></header>
      <section className="development-log-section">
        <DevelopmentLogFilter entries={developmentLogEntries} />
      </section>
    </article>
  );
}
