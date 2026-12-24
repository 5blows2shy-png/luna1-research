export type DevelopmentStatus = "Completed" | "In Progress" | "Planned";
export type DevelopmentCategory =
  | "Strategy"
  | "Research"
  | "Portfolio"
  | "Platform"
  | "Platform Expansion"
  | "Professional Development";

export type DevelopmentFeatureStatus =
  | "Planned"
  | "Preview"
  | "In Development";

export type DevelopmentFeaturePreview = {
  label: string;
  status: DevelopmentFeatureStatus;
};

export type DevelopmentLogEntry = {
  id: string;
  date: string;
  phase: string;
  category: DevelopmentCategory;
  title: string;
  summary: string;
  reason: string;
  lessons: string[];
  skills: string[];
  impact: string;
  status: DevelopmentStatus;
  overview?: string[];
  milestones?: string[];
  nextSteps?: string[];
  projectOrigin?: string;
  featurePreview?: DevelopmentFeaturePreview[];
  evolutionStatement?: string;
  disclosure?: string;
  route?: string | null;
  visibility?: "Public" | "Internal";
};

export const developmentLogEntries: DevelopmentLogEntry[] = [
  {
    id: "strategy-formation",
    date: "Date to be confirmed",
    phase: "Strategy Formation",
    category: "Strategy",
    title: "Established the research purpose",
    summary:
      "Defined Luna1 Research as a public record of investment analysis, portfolio accountability, and professional development.",
    reason:
      "A durable process needed a clear purpose before it needed a website.",
    lessons: [
      "Clarity of purpose improves what gets measured.",
      "A research platform should document uncertainty, not hide it.",
    ],
    skills: ["Strategic planning", "Investment communication"],
    impact:
      "Created the foundation for the research framework and the platform that supports it.",
    status: "Completed",
  },
  {
    id: "framework-development",
    date: "Date to be confirmed",
    phase: "Research Framework Development",
    category: "Research",
    title: "Developed the LUNA research structure",
    summary:
      "Organized business fundamentals, institutional sponsorship, competitive position, technical structure, valuation, and risk into one repeatable process.",
    reason:
      "Company research required a consistent evidence standard across different industries and market conditions.",
    lessons: [
      "A score is useful only when the underlying evidence is visible.",
      "Thesis invalidation belongs in the initial research process.",
    ],
    skills: ["Equity research", "Framework design", "Risk analysis"],
    impact:
      "Made research more comparable and reduced reliance on unstructured conviction.",
    status: "Completed",
  },
  {
    id: "portfolio-process",
    date: "Date to be confirmed",
    phase: "Portfolio Process",
    category: "Portfolio",
    title: "Separated holdings, active positions, and watchlist work",
    summary:
      "Created distinct portfolio workflows for long-term allocation, active research positions, and securities still under review.",
    reason:
      "Different time horizons and evidence thresholds should not be evaluated as if they are the same decision.",
    lessons: [
      "Classification improves position accountability.",
      "A watchlist should record research priorities rather than imitate a trading screen.",
    ],
    skills: ["Portfolio construction", "Decision documentation"],
    impact:
      "Improved the connection between research status, conviction, and portfolio role.",
    status: "Completed",
  },
  {
    id: "website-planning",
    date: "Date to be confirmed",
    phase: "Website Planning",
    category: "Platform",
    title: "Planned an institutional research platform",
    summary:
      "Mapped the site around research, portfolio accountability, professional context, and a secure contact path.",
    reason:
      "The website needed to communicate process and evidence rather than function as a generic personal portfolio.",
    lessons: [
      "Information architecture is part of credibility.",
      "Fewer, clearer public sections can strengthen the platform.",
    ],
    skills: ["Information architecture", "Product planning"],
    impact:
      "Produced a focused structure that could expand without discarding earlier work.",
    status: "Completed",
  },
  {
    id: "initial-build",
    date: "July 2026",
    phase: "Initial Website Build",
    category: "Platform",
    title: "Built the first Luna1 Research application",
    summary:
      "Implemented the site with Next.js, React, strict TypeScript, the App Router, reusable components, responsive layouts, and Git-based version control.",
    reason:
      "A maintainable application was necessary for structured research and iterative improvement.",
    lessons: [
      "Centralized data reduces content drift.",
      "Responsive and accessible behavior must be designed into shared components.",
    ],
    skills: ["Next.js", "React", "TypeScript", "Responsive design", "Git"],
    impact:
      "Converted the research concept into a functioning, extensible web application.",
    status: "Completed",
  },
  {
    id: "website-launch",
    date: "2026-07-13",
    phase: "Website Launch",
    category: "Platform",
    title: "Established the first deployable public build",
    summary:
      "Corrected the project-root deployment configuration and produced a deployable Luna1 Research build.",
    reason:
      "The application needed a reliable production path before feature expansion could continue.",
    lessons: [
      "Deployment assumptions should be verified from the repository root.",
      "A successful production build is part of the feature definition.",
    ],
    skills: ["Vercel", "Production builds", "Repository architecture"],
    impact:
      "Created a stable public foundation for subsequent research and portfolio work.",
    status: "Completed",
  },
  {
    id: "decision-accountability",
    date: "2026-07-14",
    phase: "Research Platform Expansion",
    category: "Portfolio",
    title: "Added decision-review accountability",
    summary:
      "Introduced the Mistake Journal under Portfolio and strengthened the public portfolio process.",
    reason:
      "A research record is incomplete without documenting what changed after a decision.",
    lessons: [
      "Postmortems should change a future rule.",
      "Mistakes belong beside portfolio decisions, not as a promotional product.",
    ],
    skills: ["Postmortem analysis", "Portfolio review", "Product integration"],
    impact:
      "Made learning from decisions a visible part of the investment process.",
    status: "Completed",
  },
  {
    id: "institutional-design",
    date: "2026-07-15",
    phase: "Research Platform Expansion",
    category: "Platform",
    title: "Introduced the institutional design system",
    summary:
      "Refined typography, color, cards, tables, responsive behavior, and recruiter-facing presentation into a restrained editorial system.",
    reason:
      "The interface needed to match the seriousness of the investment process without becoming visually excessive.",
    lessons: [
      "Design quality comes from hierarchy and restraint.",
      "Mobile financial content needs intentional reformatting, not simple shrinking.",
    ],
    skills: ["Design systems", "Accessibility", "Responsive UI"],
    impact:
      "Improved readability, consistency, and professional credibility across the site.",
    status: "Completed",
  },
  {
    id: "scope-refinement",
    date: "2026-07-18",
    phase: "Recent Changes",
    category: "Strategy",
    title: "Refined the permanent public scope",
    summary:
      "Streamlined navigation and removed unsupported product areas while preserving archived work where appropriate.",
    reason:
      "The public platform should prioritize the sections with current evidence and ongoing ownership.",
    lessons: [
      "Removing a navigation item is different from deleting useful work.",
      "Scope discipline increases trust.",
    ],
    skills: ["Product strategy", "Content governance"],
    impact:
      "Created a calmer navigation system and clearer expectations for visitors.",
    status: "Completed",
  },
  {
    id: "research-hub",
    date: "July 2026",
    phase: "Current Work",
    category: "Research",
    title: "Expanding the structured research hub",
    summary:
      "Building company dossiers, investment-theme maps, macro context, research notes, a reading library, and this development record.",
    reason:
      "Research needs a visible path from early questions to sourced, reviewable conclusions.",
    lessons: [
      "Unknown financial values should remain explicit placeholders.",
      "Data models should support completeness without implying certainty.",
    ],
    skills: [
      "Research architecture",
      "TypeScript data modeling",
      "Editorial systems",
    ],
    impact:
      "Creates a scalable structure for future primary-source research without fabricating completeness.",
    status: "In Progress",
  },
  {
    id: "next-research-release",
    date: "Date to be confirmed",
    phase: "Next Steps",
    category: "Research",
    title: "Complete the first source-grounded company dossiers",
    summary:
      "Add dated financial evidence, filing links, earnings histories, valuation assumptions, and reviewed downloadable reports where available.",
    reason:
      "The new platform should progress from transparent scaffolding to documented analysis.",
    lessons: [
      "Publication follows evidence review.",
      "A report should expose its assumptions and revision date.",
    ],
    skills: ["Financial analysis", "Source verification", "Research writing"],
    impact:
      "Will convert the initial dossiers from research scaffolds into publishable educational reports.",
    status: "Planned",
  },
  {
    id: "watchlist-research-coverage",
    date: "Date to be confirmed",
    phase: "Research Platform Expansion",
    category: "Research",
    title: "Expanded Watchlist into Research Coverage Platform",
    summary:
      "Converted the existing watchlist into a structured company-research platform with dedicated pages for investment theses, business analysis, historical financial performance, revenue drivers, valuation frameworks, catalysts, risks, earnings history, and downloadable research models.",
    reason:
      "A professional watchlist should expose the questions, evidence requirements, valuation methods, and monitoring process behind each security.",
    lessons: [
      "Neutral placeholders preserve trust when source-backed figures are incomplete.",
      "One typed template can support consistent diligence without forcing every industry into the same model.",
    ],
    skills: [
      "Equity research architecture",
      "TypeScript data modeling",
      "Financial analysis",
    ],
    impact:
      "Creates a recruiter-visible research workflow while keeping incomplete reports and models unpublished.",
    status: "Completed",
  },
  {
    id: "industry-specific-valuation",
    date: "Date to be confirmed",
    phase: "Research Platform Expansion",
    category: "Research",
    title: "Introduced Industry-Specific Valuation Frameworks",
    summary:
      "Added specialized research structures for banks, investment banks, REITs, ETFs, semiconductor companies, cybersecurity companies, industrial businesses, and data-center infrastructure companies rather than applying one generic valuation method across every security.",
    reason:
      "Valuation should reflect the economics, capital structure, and reported operating drivers of the security being studied.",
    lessons: [
      "Banks and investment banks require capital and book-value frameworks.",
      "REITs and ETFs require different operating and valuation evidence than industrial companies.",
    ],
    skills: [
      "Industry analysis",
      "Valuation framework design",
      "Research governance",
    ],
    impact:
      "Improves analytical fit while clearly separating sourced inputs from illustrative scenarios.",
    status: "Completed",
  },
  {
    id: "recruiter-analyst-positioning",
    date: "2026-07-28",
    phase: "Recruiter Portfolio Refinement",
    category: "Strategy",
    title: "Organized Luna1 around analyst evidence",
    summary:
      "Reframed the public information architecture around Equity Research, Valuation, Portfolio Process, Research Notes, and the Development Log.",
    reason:
      "Recruiters and finance professionals need to see how operating experience, accounting knowledge, financial reasoning, investment decisions, and continuous improvement connect—not only a collection of finished projects.",
    lessons: [
      "A recruiter portfolio is stronger when every section demonstrates a part of the analytical process.",
      "Transparent placeholders are more credible than unsupported financial precision.",
      "Career progression should explain how judgment developed without exaggerating responsibility.",
    ],
    skills: [
      "Information architecture",
      "Financial communication",
      "Recruiter-focused positioning",
      "Content governance",
    ],
    impact:
      "Makes the path from military accountability and infrastructure operations to accounting, finance, and investment research easier to evaluate while preserving the underlying work.",
    status: "Completed",
  },
  {
    id: "glw-optical-connectivity-research-note",
    date: "2026-08-21",
    phase: "Current Research",
    category: "Research",
    title: "Completed GLW Optical-Connectivity Research Note",
    summary:
      "Published a sourced, downloadable research note that maps Corning's reported optical-connectivity demand, segment evidence, open operating questions, and monitoring framework.",
    reason:
      "The GLW research record needed a portable document that separates reported Q2 2026 evidence from analyst interpretation, open questions, and the proof required for continued monitoring.",
    lessons: [
      "A research note should distinguish an analytical demand map from reported evidence.",
      "Document dates should not overwrite the original publication dates of source materials.",
      "Draft research is more credible when its unanswered questions and completion standard are explicit.",
    ],
    skills: [
      "Equity-research scoping",
      "Primary-source planning",
      "Financial communication",
      "Document production",
    ],
    impact:
      "Adds a recruiter-visible example of disciplined, sourced research and gives the GLW note a completed branded PDF artifact without presenting it as personalized investment advice.",
    status: "Completed",
    route: "/research/notes",
    visibility: "Public",
  },
  {
    id: "active-position-research-expansion",
    date: "2026-09-07",
    phase: "Portfolio Research Expansion",
    category: "Research",
    title: "Expanded Active-Position Research and Infrastructure Coverage",
    summary:
      "Added source-grounded CASY and WELL position dossiers, refocused the Watchlist toward BE and VRT, and published a branded thematic report on power constraints around data-center growth.",
    reason:
      "The Portfolio Lab needed to show the analytical work behind active positions while connecting company-level research to a broader infrastructure bottleneck thesis.",
    lessons: [
      "Margin definitions must remain attached to their source and business model; retail gross margin, store operating margin, REIT NOI margin, and normalized FFO are not interchangeable.",
      "A change in position status should identify the evidence being monitored instead of implying certainty.",
      "Thematic demand forecasts are most useful when paired with project timing, capacity, working-capital, and cash-conversion questions.",
    ],
    skills: [
      "Primary-source equity research",
      "Financial-statement interpretation",
      "Margin and operating-driver analysis",
      "Accessible data visualization",
      "Portfolio monitoring",
      "Research-document production",
    ],
    impact:
      "Gives recruiters and employers concrete evidence of an end-to-end analyst workflow: locating primary filings, distinguishing GAAP and company-defined measures, calculating and visualizing operating trends, writing explicit monitoring rules, and presenting the work in both responsive web dossiers and a branded PDF.",
    status: "Completed",
    overview: [
      "CASY and WELL now have dedicated active-position research pages with sourced margin charts, operating evidence, competitive-position analysis, monitoring questions, thesis-invalidation criteria, and clear educational disclosures.",
      "The Watchlist removes the LUNA score display, replaces JBL with Bloom Energy and Vertiv, and keeps research navigation focused inside the Equity Research workflow.",
    ],
    milestones: [
      "Published CASY and WELL active-position research routes.",
      "Added reported and calculated margin progression with source labels.",
      "Documented the evidence behind both Active Position status changes.",
      "Added BE and VRT to the Watchlist and removed JBL from the Watchlist.",
      "Published the Luna1-branded Power Constraints and the Next Data-Center Bottleneck report.",
      "Consolidated research-note discovery inside Equity Research while preserving its reports and downloads.",
    ],
    route: "/portfolio",
    visibility: "Public",
  },
  {
    id: "setora-alpha-capital-intelligence",
    date: "2026-09-07",
    phase: "Platform Expansion",
    category: "Platform Expansion",
    title: "Started the SETORA Alpha capital-intelligence build",
    summary:
      "Introduced SETORA as a source-aware capital-intelligence system for mapping AI infrastructure, data centers, power, robotics, suppliers, customers, and the events that connect them.",
    reason:
      "Investment research benefits from a structured view of the capital chains and operating relationships that shape future demand, capacity, and competitive position.",
    lessons: [
      "Capital-chain relationships should remain research candidates until they are supported by traceable primary sources.",
      "A clear separation between reported facts, interpretation, and open questions protects analytical credibility.",
      "A narrow Alpha scope creates a stronger foundation for future source ingestion and review workflows.",
    ],
    skills: [
      "Capital-chain mapping",
      "Source-aware data modeling",
      "Infrastructure research",
      "Product architecture",
      "Evidence governance",
    ],
    impact:
      "Adds a recruiter-visible example of connecting company research, industry structure, event normalization, and relationship mapping into a focused finance-and-technology product.",
    status: "In Progress",
    overview: [
      "SETORA Alpha is a standalone capital-intelligence research product within the broader Luna1 portfolio. Its initial scope covers AI infrastructure, data centers, power infrastructure, and robotics.",
      "The preview preserves source dates and discovery dates separately, keeps candidate relationships reviewable, and does not present unverified relationships or market signals as recommendations.",
    ],
    milestones: [
      "Defined the SETORA Alpha architecture and source-aware evidence model.",
      "Added capital-chain, company-candidate, theme, and event-taxonomy data structures.",
      "Built capital-map, themes, companies, research, signals, methodology, and About routes.",
      "Added relationship mapping for infrastructure and robotics ecosystems.",
      "Separated SETORA coverage from Luna1's legacy equity-research universe.",
    ],
    nextSteps: [
      "Connect reviewed primary-source ingestion to the Alpha evidence model.",
      "Complete human review workflows for candidate capital events and relationships.",
      "Add source-linked company and theme updates without implying real-time coverage.",
      "Expand the capital maps only when the supporting evidence is verified.",
    ],
    featurePreview: [
      { label: "Capital Map", status: "Preview" },
      { label: "Theme Coverage", status: "Preview" },
      { label: "Company Candidates", status: "In Development" },
      { label: "Capital Events", status: "Planned" },
      { label: "Evidence Lineage", status: "In Development" },
    ],
    evolutionStatement:
      "SETORA extends Luna1's research practice into a structured view of the capital chains, operating dependencies, and source-backed events that shape investment questions.",
    disclosure:
      "SETORA Alpha is an educational research and product-development project. It is not investment advice, a real-time market-data service, or a recommendation engine.",
    route: "/research/capital-flows",
    visibility: "Public",
  },
  {
    id: "global-finance-career-framework",
    date: "2026-10-04",
    phase: "Professional Development",
    category: "Professional Development",
    title: "Added a Global Finance career and research framework",
    summary:
      "Introduced a focused Global Finance area that connects multinational business analysis, treasury and FX scenarios, global FP&A, infrastructure finance, and a transparent professional-development roadmap.",
    reason:
      "Cross-border financial decisions require an explicit view of revenue geography, currency exposure, capital allocation, operating dependencies, and valuation—not isolated market observations.",
    lessons: [
      "Professional interests and future coverage candidates should be labeled clearly rather than presented as completed work or operating experience.",
      "Fictional learning cases need visible source and scenario labels so they cannot be confused with company-reported financial results.",
      "A useful global-finance framework connects operating context, currencies, financing, and capital allocation in one reviewable process.",
    ],
    skills: [
      "Global FP&A",
      "Treasury and FX scenario analysis",
      "Multinational business analysis",
      "Capital allocation",
      "Financial communication",
      "Research governance",
    ],
    impact:
      "Gives recruiters and employers a concrete view of how finance coursework, infrastructure operations, investment research, and global career direction are being developed into a disciplined analytical practice.",
    status: "In Progress",
    overview: [
      "The Global Finance area organizes applied treasury, FX, global FP&A, company-geography, capital-flow, and infrastructure-finance questions into a single educational research framework.",
      "It includes a clearly fictional Northstar consolidation case and planning-only coverage candidates; it does not represent live market data, published company recommendations, or international work history.",
    ],
    milestones: [
      "Added a Global Finance research hub with a reusable analytical framework.",
      "Connected treasury and FX scenarios to the existing global FP&A learning case.",
      "Added a transparent regional-interest diagram and professional-development roadmap.",
      "Separated planned company research fields from sourced, published research.",
    ],
    nextSteps: [
      "Add primary-source evidence only where company research has been reviewed.",
      "Expand FX and treasury scenarios without representing results as audited forecasts.",
      "Link future global company coverage only after sources, dates, and limitations are documented.",
    ],
    disclosure:
      "Global Finance is an educational and career-development project. It does not provide personalized investment, tax, legal, or financial advice.",
    route: "/global-finance",
    visibility: "Public",
  },
  {
    id: "bny-financial-infrastructure-case-study",
    date: "2026-11-10",
    phase: "Featured Research Case Study",
    category: "Research",
    title: "Added the BNY Financial Infrastructure Case Study",
    summary:
      "Published a source-aware BNY thought-process case that moves from business model and moat through economics, valuation discipline, optionality, risk, and entry review without presenting a stock recommendation.",
    reason:
      "The research platform needed a clear example of how an investment question can be structured before live market data or unsupported financial claims are added.",
    lessons: [
      "The existing business must stand on its own before optionality improves the upside case.",
      "Scenario design is more useful when it makes uncertainty and invalidation criteria explicit.",
      "Primary-source links should be established before reported financial figures are published.",
    ],
    skills: [
      "Financial-infrastructure analysis",
      "Valuation discipline",
      "Risk framing",
      "Research communication",
      "TypeScript content modeling",
    ],
    impact:
      "Adds a recruiter-visible research example demonstrating structured judgment across recurring-fee economics, institutional switching costs, capital return, tokenization optionality, and downside monitoring.",
    status: "Completed",
    overview: [
      "The BNY case evaluates custody, servicing, clearing, collateral, payments, and related institutional workflows as financial infrastructure rather than relying on a conventional consumer-bank narrative.",
      "It keeps reported values, live prices, price targets, and investment conclusions out of the case until they can be verified from dated primary sources.",
    ],
    milestones: [
      "Added a dedicated BNY research route and a featured link from the Equity Research hub.",
      "Documented the business-to-optionality thought process and bridge / toll-booth framework.",
      "Added user-editable qualitative bear, base, and bull research scenarios with entry-discipline labels.",
      "Included thesis-invalidation criteria, KPI monitoring, a capital-return lens, and a primary-source register.",
      "Added the case as featured research evidence in the Professional Profile.",
    ],
    nextSteps: [
      "Review dated BNY filings and investor-relations materials before publishing reported financial evidence.",
      "Add sourced research updates only when a specific reporting period, publication date, and source link are documented.",
      "Keep optionality separate from the existing-business valuation case.",
    ],
    disclosure:
      "This case study is for educational and informational purposes only. It is not investment advice, a recommendation, or a solicitation to buy or sell any security.",
    route: "/research/bny",
    visibility: "Public",
  },
  {
    id: "aws-cloud-infrastructure-lab-expansion",
    date: "2026-11-29",
    phase: "AWS Cloud Infrastructure Lab Expansion",
    category: "Platform Expansion",
    title: "Expanded CloudSpend into an AWS infrastructure lab",
    summary:
      "Extended Luna1 beyond a static portfolio site by beginning an AWS cloud environment for applied cloud infrastructure, FinOps, technology FP&A, and financial analytics.",
    reason:
      "CloudSpend is intended to connect infrastructure utilization with cost allocation, forecasting, operational context, and management decisions—not simply report total cloud spend.",
    lessons: [
      "Cost visibility becomes more useful when it is attached to a workload, owner, environment, and operational utilization context.",
      "Potential savings require a clear path from identification through recommendation, approval, implementation, and realized measurement.",
      "Infrastructure experimentation should remain isolated from the primary Luna1 Research website.",
    ],
    skills: [
      "AWS infrastructure",
      "FinOps",
      "Technology FP&A",
      "Cloud economics",
      "Cost allocation",
      "Infrastructure operations",
      "Financial analysis",
    ],
    impact:
      "Creates a practical, recruiter-visible path for demonstrating how infrastructure can be deployed, monitored, financially analyzed, and translated into a management decision.",
    status: "In Progress",
    overview: [
      "The current expansion is structured around EC2, VPC, IAM, EBS, AWS Systems Manager, CloudWatch, and an isolated CloudSpend workload. It is being developed separately from the primary Luna1 Research website so experimentation does not disrupt the public platform.",
      "The financial-data architecture is being prepared around S3-based datasets and SQL-oriented analysis, with Project, Application, Environment, and CostCenter tags intended to support workload-level allocation rather than account-level totals alone.",
      "CloudSpend’s target analytical flow is Cloud Infrastructure → Operational Utilization → Cloud Cost → Financial Analysis → Management Decision.",
    ],
    milestones: [
      "Began deployment planning for the CloudSpend workload in AWS.",
      "Structured the lab around EC2, VPC, IAM, EBS, AWS Systems Manager, and CloudWatch.",
      "Defined a Project, Application, Environment, and CostCenter tagging framework.",
      "Prepared S3 as the intended landing layer for financial and billing datasets.",
      "Outlined a FinOps lifecycle from identified savings through realized savings.",
      "Preserved CloudSpend as a separate workload from the primary Luna1 Research website.",
    ],
    nextSteps: [
      "Complete the first stable CloudSpend deployment.",
      "Connect structured datasets through S3 and begin billing and cost-data ingestion.",
      "Expand CloudWatch logging and infrastructure monitoring.",
      "Build SQL-based cost-allocation, budget, forecast, and variance reporting.",
      "Run an initial rightsizing experiment and distinguish projected from realized savings.",
      "Convert reviewed infrastructure configuration into reusable Terraform templates.",
      "Publish sanitized architecture evidence and deployment documentation only after verification.",
    ],
    featurePreview: [
      { label: "CloudSpend workload", status: "Preview" },
      { label: "AWS cost-allocation tags", status: "In Development" },
      { label: "S3 financial data layer", status: "In Development" },
      { label: "CloudWatch operations monitoring", status: "In Development" },
      { label: "SQL cost analysis", status: "Planned" },
      { label: "Budget and forecast reporting", status: "Planned" },
      { label: "Rightsizing experiment", status: "Planned" },
      { label: "Terraform templates", status: "Planned" },
    ],
    evolutionStatement:
      "Luna1 is extending its research practice into a practical cloud-finance environment that links infrastructure, utilization, cost, financial analysis, and management decisions.",
    disclosure:
      "CloudSpend and the AWS Cloud Infrastructure Lab are educational portfolio projects. They do not expose cloud credentials, confidential billing data, or verified production savings.",
    route: "/cloudspend",
    visibility: "Public",
  },
];
