import { professionalCaseStudies, caseStudyHref } from "@/data/professional-case-studies";
import { developmentHref } from "@/lib/development-model";
import type { MetadataRoute } from "next";
import { commentary, research } from "@/lib/data";
import { companyResearch, investmentThemes } from "@/lib/research-content";
import { researchCompanies } from "@/data/research/research-companies";
import { financeProjects, projectHref } from "@/data/applied-finance-projects";
const routes = [
  "/cloudspend",
  "/recruiter/projects/cloud-finops",
  "",
  "/analyst-journal",
  "/about",
  "/brand",
  "/certifications",
  "/contact",
  "/development-log",
  "/financial-models",
  "/investment-philosophy",
  "/luna1-framework",
  "/market-commentary",
  "/portfolio",
  "/portfolio/mistake-journal",
  "/portfolio/positions/krys",
  "/recruiter", "/applied-projects", "/applied-projects/hiring-manager-guide",
  "/recruiter/projects/lee-data-center",
  "/recruiter/research-challenge",
  developmentHref,
  "/research",
  "/research/bny",
  "/research/capital-flows",
  "/global-finance",
  "/global-finance/treasury",
  "/global-finance/fpa",
  "/global-finance/casebook",
  "/research/notes",
  "/research/themes",
  "/research/capital-flows/capital-map",
  "/research/capital-flows/companies",
  "/research/capital-flows/methodology",
  "/research/capital-flows/updates",
  "/research/capital-flows/signals",
  "/research/capital-flows/themes",
  "/resume",
  "/valuation-models",
];
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://luna1research.com";
  return [
    ...professionalCaseStudies.map(study => ({ url: `${base}${caseStudyHref(study.slug)}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...financeProjects.map(project => ({ url: `${base}${projectHref(project.slug)}`, changeFrequency: "monthly" as const, priority: 0.6 })),
    ...routes.map((route) => ({
      url: `${base}${route}`,
      changeFrequency:
        route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1 : 0.7,
    })),
    ...research.map((item) => ({
      url: `${base}/research/${item.ticker.toLowerCase()}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...companyResearch.map((item) => ({
      url: `${base}/research/companies/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...researchCompanies.map((item) => ({
      url: `${base}/watchlist/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...investmentThemes.map((item) => ({
      url: `${base}/research/themes/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...commentary.map((item) => ({
      url: `${base}/market-commentary/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.5,
    })),
  ];
}
