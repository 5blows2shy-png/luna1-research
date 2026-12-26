# Luna1 project portfolio

Luna1 Research presents working portfolio projects as a connected, reviewable body of work for Cloud FinOps, infrastructure finance, data-center financial analysis, strategic finance, and business analytics roles.

Each published project uses the same evidence path:

1. **Live demo** — the existing interactive application hosted within Luna1.
2. **GitHub source** — the relevant tracked implementation path in this repository.
3. **Professional case study** — business context, methodology, findings, limitations, and source provenance.

The website reads these links from [`src/data/portfolio-projects.ts`](../../src/data/portfolio-projects.ts). Add or update a project there rather than duplicating links inside page components.

## Projects

| Project | Role relevance | Data boundary | Live application |
| --- | --- | --- | --- |
| Luna1 CloudSpend | Cloud FinOps, infrastructure finance, business analytics | Synthetic local demonstration data | `/cloudspend` |
| Enterprise Cloud Cost Optimization & FinOps Dashboard | Technology FP&A, cost allocation, forecasting | Synthetic simulation | `/recruiter/projects/cloud-finops` |
| Nonprofit FP&A Dashboard | FP&A, reconciliation, management reporting | Fictional teaching dataset | `/recruiter/projects/nonprofit-fpa-dashboard` |
| Data Center Investment Model | Infrastructure finance, project finance, data-center economics | Hypothetical assumptions | `/recruiter/projects/data-center-investment-model` |
| SETORA Capital Intelligence | AI infrastructure research, capital allocation | Public and cited sources | `/setora` |
| Luna1 Research | Equity research, financial analysis | Repository-owned educational research | `/research` |

## Local setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`. Do not place credentials or employer data in the repository. Copy `.env.example` to `.env.local` only when server-side integrations are intentionally configured.

## Validation before release

```bash
npm run lint
npm run type-check
npm test
npm run test:e2e
npm run build
```

Create a preview deployment from a feature branch. Review the Live Demo, GitHub Source, and Case Study links before merging to `main`; Vercel then builds the production site from the repository root.

## Data and confidentiality rules

- Employer, personal financial, billing-account, and credential data must never enter a public demo, test fixture, screenshot, or repository history.
- Mark synthetic, hypothetical, public, estimated, and calculated values explicitly.
- Use public or synthetic input data where a work sample needs reproducibility.
- Do not represent local simulations as cloud deployments, provider billing, or realized savings.

## Repository structure

This is intentionally one repository while the projects share the Luna1 design system, TypeScript configuration, validation pipeline, and deployment workflow. A project should become a separate repository only when it has an independent release cadence, production deployment, ownership boundary, and setup process.
