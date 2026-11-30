import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const routes = [
  "src/app/development-log/page.tsx",
  "src/app/research/companies/[ticker]/page.tsx",
  "src/app/research/themes/page.tsx",
  "src/app/research/themes/[slug]/page.tsx",
  "src/app/research/notes/page.tsx",
];

test("development log and research routes are present", () => {
  for (const route of routes) assert.ok(fs.existsSync(route), route);
  const navigation = fs.readFileSync("src/lib/data.ts", "utf8");
  assert.match(
    navigation,
    /label: "Development Log", href: "\/development-log"/,
  );
  assert.doesNotMatch(navigation, /label: "Research"/);
});

test("research content uses typed centralized records", () => {
  const source = fs.readFileSync("src/lib/research-content.ts", "utf8");
  for (const ticker of ["RY", "GLW", "BE"])
    assert.match(source, new RegExp(`ticker: "${ticker}"`));
  for (const theme of [
    "AI Data Center Buildout",
    "Defense Spending",
    "Cloud Computing",
    "Cybersecurity",
    "Robotics",
  ])
    assert.ok(source.includes(`title: "${theme}"`), `missing theme: ${theme}`);
  assert.doesNotMatch(
    source,
    /ReadingItem|readingLibrary|One Up On Wall Street/,
  );
  assert.equal((source.match(/status: "Draft" as const/g) ?? []).length, 1);
});

test("capital flow map uses typed themes and centralized company records", () => {
  const data = fs.readFileSync(
    "src/data/research/capital-flows.ts",
    "utf8",
  );
  const component = fs.readFileSync(
    "src/components/capital-flow-map.tsx",
    "utf8",
  );
  const page = fs.readFileSync("src/app/research/page.tsx", "utf8");
  const nav = fs.readFileSync("src/components/research-ui.tsx", "utf8");

  for (const theme of [
    "Compute",
    "Power",
    "Data Center Infrastructure",
    "Robotics & Automation",
    "Cybersecurity",
    "Defense & Aerospace",
    "Physical Infrastructure",
    "Healthcare / Biology",
  ])
    assert.match(data, new RegExp(`name: "${theme.replaceAll("&", "\\&")}"`));

  assert.match(component, /companyResearch/);
  assert.match(component, /researchCompanies/);
  assert.match(component, /Who gets paid to remove the bottleneck\?/);
  assert.match(component, /Not Yet Evaluated/);
  assert.match(component, /What could change the thesis\?/);
  assert.doesNotMatch(page, /<CapitalFlowMap \/>/);
  assert.match(nav, /href="\/research\/capital-flows"/);
  const capitalFlowsPage = fs.readFileSync(
    "src/app/research/capital-flows/page.tsx",
    "utf8",
  );
  assert.match(capitalFlowsPage, /<CapitalFlowMap \/>/);
  assert.doesNotMatch(data, /Revenue growth: [0-9]|Earnings growth: [0-9]/);
});

test("incomplete research is labeled without fabricated data or PDFs", () => {
  const data = fs.readFileSync("src/lib/research-content.ts", "utf8");
  const companyRecords = data.slice(
    data.indexOf("export const companyResearch"),
    data.indexOf("export const investmentThemes"),
  );
  const page = fs.readFileSync(
    "src/app/research/companies/[ticker]/page.tsx",
    "utf8",
  );
  assert.match(data, /Data pending update/);
  assert.match(data, /Date to be confirmed/);
  assert.doesNotMatch(companyRecords, /pdfUrl:/);
  assert.match(page, /Full research report in development\./);
  assert.match(page, /company\.pdfUrl/);
});

test("GLW research-note development entry is dated and completed", () => {
  const log = fs.readFileSync("src/lib/development-log.ts", "utf8");
  assert.equal(
    (log.match(/id: "glw-optical-connectivity-research-note"/g) ?? []).length,
    1,
  );
  assert.match(log, /date: "2026-08-21"/);
  assert.match(log, /Completed GLW Optical-Connectivity Research Note/);
  assert.match(log, /status: "Completed"/);
});

test("BNY development entry records the source-aware thought-process case", () => {
  const log = fs.readFileSync("src/lib/development-log.ts", "utf8");
  assert.equal(
    (log.match(/id: "bny-financial-infrastructure-case-study"/g) ?? []).length,
    1,
  );
  assert.match(log, /date: "2026-11-10"/);
  assert.match(log, /Added the BNY Financial Infrastructure Case Study/);
  assert.match(log, /route: "\/research\/bny"/);
  assert.match(log, /The existing business must stand on its own/);
});

test("AWS Cloud Infrastructure Lab development entry keeps CloudSpend expansion scoped", () => {
  const log = fs.readFileSync("src/lib/development-log.ts", "utf8");
  assert.equal(
    (log.match(/id: "aws-cloud-infrastructure-lab-expansion"/g) ?? []).length,
    1,
  );
  assert.match(log, /date: "2026-11-29"/);
  assert.match(log, /Expanded CloudSpend into an AWS infrastructure lab/);
  assert.match(log, /Project, Application, Environment, and CostCenter/);
  assert.match(log, /route: "\/cloudspend"/);
  assert.match(log, /do not expose cloud credentials, confidential billing data/);
});

test("every research surface renders the approved disclosure", () => {
  const disclosure = fs.readFileSync("src/lib/research-content.ts", "utf8");
  assert.match(
    disclosure,
    /Nothing presented on this website constitutes investment advice/,
  );
  for (const route of [
    "src/app/research/page.tsx",
    "src/app/research/[slug]/page.tsx",
    ...routes.slice(1),
  ]) {
    const source = fs.readFileSync(route, "utf8");
    assert.match(source, /ResearchDisclaimer/);
  }
});

test("development dates distinguish repository evidence from unknown history", () => {
  const source = fs.readFileSync("src/lib/development-log.ts", "utf8");
  assert.match(source, /date: "2026-07-13"/);
  assert.match(source, /phase: "Website Launch"/);
  assert.match(source, /date: "Date to be confirmed"/);
  for (const status of ["Completed", "In Progress", "Planned"])
    assert.ok(
      source.includes(`status: "${status}"`),
      `missing status: ${status}`,
    );
});

test("books and the Reading Library are removed from the research product", () => {
  assert.ok(!fs.existsSync("src/app/research/library/page.tsx"));
  const researchPage = fs.readFileSync("src/app/research/page.tsx", "utf8");
  const researchNav = fs.readFileSync("src/components/research-ui.tsx", "utf8");
  const sitemap = fs.readFileSync("src/app/sitemap.ts", "utf8");
  for (const source of [researchPage, researchNav, sitemap]) {
    assert.doesNotMatch(
      source,
      /Reading Library|research\/library|readingLibrary/,
    );
  }
});
