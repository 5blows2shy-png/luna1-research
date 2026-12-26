import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader } from "@/components/site";
import { ResearchDisclaimer } from "@/components/research-ui";

export const metadata: Metadata = { title: "Quantitative Research", description: "Research hypotheses and quantitative methods in development." };

export default function QuantitativeResearch() {
  return <><PageHeader kicker="Quantitative Research" title="Turning observations into testable questions." description="A developing research program for evaluating investment hypotheses with historical evidence." /><section><h2>SMA &amp; Historical Price Confluence</h2><p><strong>In development.</strong> The thesis, data requirements and testing methodology are not yet finalized. No results or backtests are presented.</p><p><Link className="text-link" href="/research">Explore existing equity research →</Link></p></section><section><ResearchDisclaimer /></section></>;
}
