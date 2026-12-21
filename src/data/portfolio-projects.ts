const repository = "https://github.com/5blows2shy-png/luna1-research";

export type PortfolioProject = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  liveDemoHref: string;
  githubPath: string;
  caseStudyHref: string;
  dataClassification: "Synthetic data" | "Hypothetical assumptions" | "Public and cited sources" | "Repository-owned content";
  deploymentStatus: "Live" | "Interactive demo" | "Published work";
};

export const portfolioProjects: readonly PortfolioProject[] = [
  {
    slug: "cloudspend",
    title: "Luna1 CloudSpend",
    category: "Cloud FinOps · Infrastructure Finance",
    summary: "Interactive cloud-cost analysis with local FOCUS CSV import, allocation, forecasts, anomaly review, and safeguarded rightsizing scenarios.",
    liveDemoHref: "/cloudspend",
    githubPath: "src/app/cloudspend",
    caseStudyHref: "/recruiter/projects/cloud-finops",
    dataClassification: "Synthetic data",
    deploymentStatus: "Interactive demo",
  },
  {
    slug: "cloud-finops",
    title: "Enterprise Cloud Cost Optimization & FinOps Dashboard",
    category: "Technology FP&A · Cloud Economics",
    summary: "A simulated multi-cloud environment connecting showback, forecasting, utilization, and management-oriented savings scenarios.",
    liveDemoHref: "/recruiter/projects/cloud-finops",
    githubPath: "src/components/applied-finance/finops-dashboard.tsx",
    caseStudyHref: "/recruiter/projects/cloud-finops#methodology",
    dataClassification: "Synthetic data",
    deploymentStatus: "Interactive demo",
  },
  {
    slug: "nonprofit-fpa",
    title: "Nonprofit FP&A Dashboard",
    category: "FP&A · Financial Reporting",
    summary: "An interactive management-reporting work sample linking budget variance, cash visibility, restricted funds, and reconciliation checks.",
    liveDemoHref: "/recruiter/projects/nonprofit-fpa-dashboard",
    githubPath: "src/components/applied-finance/nonprofit-dashboard.tsx",
    caseStudyHref: "/recruiter/case-studies/financial-operations",
    dataClassification: "Synthetic data",
    deploymentStatus: "Interactive demo",
  },
  {
    slug: "data-center-investment",
    title: "Data Center Investment Model",
    category: "Infrastructure Finance · Project Modeling",
    summary: "A formula-driven project-finance model that connects capacity, power economics, capital structure, CFADS, DSCR, and downside scenarios.",
    liveDemoHref: "/recruiter/projects/data-center-investment-model",
    githubPath: "src/components/applied-finance/data-center-model.tsx",
    caseStudyHref: "/recruiter/case-studies/infrastructure-operations",
    dataClassification: "Hypothetical assumptions",
    deploymentStatus: "Interactive demo",
  },
  {
    slug: "setora",
    title: "SETORA Capital Intelligence",
    category: "Data Center Finance · Capital Flows",
    summary: "A source-linked research system for examining AI infrastructure, power, networking, and second-order capital beneficiaries.",
    liveDemoHref: "/setora",
    githubPath: "src/app/setora",
    caseStudyHref: "/setora/methodology",
    dataClassification: "Public and cited sources",
    deploymentStatus: "Live",
  },
  {
    slug: "luna1-research",
    title: "Luna1 Research",
    category: "Equity Research · Business Analytics",
    summary: "Independent company research and financial-analysis workflows that connect evidence, thesis monitoring, valuation context, risks, and review discipline.",
    liveDemoHref: "/research",
    githubPath: "src/app/research",
    caseStudyHref: "/recruiter/case-studies/investment-research",
    dataClassification: "Repository-owned content",
    deploymentStatus: "Published work",
  },
] as const;

export function portfolioProjectGithubHref(project: PortfolioProject) {
  return `${repository}/tree/main/${project.githubPath}`;
}
