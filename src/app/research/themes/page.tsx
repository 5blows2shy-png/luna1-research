import type { Metadata } from "next";
import Link from "next/link";
import {
  ResearchDisclaimer,
  ResearchSectionNav,
} from "@/components/research-ui";
import { investmentThemes } from "@/lib/research-content";
import styles from "@/components/applied-finance/project.module.css";
import directory from "@/app/simple-home.module.css";

export const metadata: Metadata = {
  title: "Investment Themes",
  description:
    "Value-chain maps, risks, beneficiaries, and monitoring questions for long-duration investment themes.",
};

export default function InvestmentThemesPage() {
  return (
    <article className={styles.page}>
      <header><h1>Investment Themes</h1><p>Value chains, risks and questions under review.</p></header>
      <ResearchSectionNav />
      <section className={directory.directory} aria-label="Investment themes">
        <ul>{investmentThemes.map((theme) => <li key={theme.slug}>
          <Link href={`/research/themes/${theme.slug}`}>
            <span aria-hidden="true">◇</span><span><strong>{theme.title}</strong><small>{theme.summary}</small></span><span aria-hidden="true">→</span>
          </Link>
        </li>)}</ul>
      </section>
      <ResearchDisclaimer />
    </article>
  );
}
