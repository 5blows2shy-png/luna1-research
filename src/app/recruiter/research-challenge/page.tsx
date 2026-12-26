import Link from 'next/link';
import { challengeProfile as profile, researchChallenge as research } from '@/data/research-challenge';
import { publicChallengeArtifacts } from '@/lib/research-challenge-publication';
import { safeArtifactUrl } from '@/data/applied-finance-projects';
import { ValueBars } from '@/components/applied-finance/infographics';
import styles from '@/components/applied-finance/project.module.css';

export const metadata = { title: 'WD-40 Company | CFA Institute Research Challenge', description: profile.summary, alternates: { canonical: profile.href } };
const source = 'https://investor.wd40company.com/news/news-details/2026/WD-40-Company-Reports-Fourth-Quarter-and-Fiscal-Year-2026-Financial-Results/default.aspx';
const regions = [
  { label: 'Americas', value: 326177, prior: 290599 },
  { label: 'Europe, India, Middle East & Africa', value: 259290, prior: 236434 },
  { label: 'Asia-Pacific', value: 102526, prior: 92952 },
];
const total = regions.reduce((sum, region) => sum + region.value, 0);
const increase = regions.reduce((sum, region) => sum + region.value - region.prior, 0);
const americasGrowthShare = (regions[0].value - regions[0].prior) / increase;

export default function ResearchChallengePage() {
  const company = research.company?.confirmed && research.company.approvedForPublicUse ? research.company : null;
  const artifacts = publicChallengeArtifacts(research.artifacts);
  return <article className={styles.page}>
    <Link href="/applied-projects">← Projects</Link>
    <header id="company-research">
      <p className={styles.meta}>{profile.title} · {profile.season}</p>
      <h1>{company ? company.name : profile.title}</h1>
      <p>{company?.ticker} · {profile.institution}</p>
      <strong>{profile.role}</strong>
      <p>{profile.dates} · {research.stage}</p>
    </header>
    {company && <section className={styles.twoCol}>
      <div><h2>Where did growth come from?</h2>
        <p>WD-40 reported ${(total / 1000).toFixed(1)} million in FY2026 net sales. The Americas accounted for {(americasGrowthShare * 100).toFixed(0)}% of the ${(increase / 1000).toFixed(1)} million increase over FY2025.</p>
        <p>My next question is how much of that growth came from higher sales volume, pricing and currency movements in each region.</p>
      </div>
      <div><ValueBars title="FY2026 net sales by region · USD" items={regions.map(({label, value}) => ({ label, value, display: '$' + (value / 1000).toFixed(1) + 'M' }))}/>
      <a href={source}>WD-40 Company fiscal 2026 results</a></div>
    </section>}
    <section id="overview"><h2>My role on the SDSU team</h2>
      <p>I was selected to represent San Diego State University in the CFA Institute Research Challenge. I lead the company overview and map how products reach customers across markets and distribution channels.</p>
      <p>I also assess competitive positioning, management strategy, corporate governance, ESG considerations, and business risks that could affect the team’s investment thesis.</p>
    </section>
    {artifacts.length > 0 && <section><h2>Research materials</h2>
      {artifacts.map(a => <p key={a.url}><a href={safeArtifactUrl(a.url)!}>{a.title} · {a.fileFormat}</a></p>)}
    </section>}
    <p className={styles.note}>Independent student research in progress. No team recommendation, competition result or CFA Institute endorsement is implied. For educational purposes only. No personalized financial advice.</p>
  </article>;
}
