import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { portfolioProjects, portfolioProjectGithubHref } from "../src/data/portfolio-projects.ts";

test("every portfolio project has a complete and safe evidence path", () => {
  assert.ok(portfolioProjects.length >= 6);
  for (const project of portfolioProjects) {
    assert.match(project.liveDemoHref, /^\/(?!\/)/);
    assert.match(project.caseStudyHref, /^\/(?!\/)/);
    assert.match(project.githubPath, /^(src|docs)\//);
    assert.ok(fs.existsSync(project.githubPath), `missing source path: ${project.githubPath}`);
    assert.match(portfolioProjectGithubHref(project), /^https:\/\/github\.com\/5blows2shy-png\/luna1-research\/tree\/main\//);
    assert.ok(project.summary.length > 40);
  }
});

test("portfolio directory uses the shared registry rather than copied project links", () => {
  const directory = fs.readFileSync("src/components/applied-finance/portfolio-project-directory.tsx", "utf8");
  const proofLinks = fs.readFileSync("src/components/applied-finance/project-proof-links.tsx", "utf8");
  assert.match(directory, /portfolioProjects/);
  assert.match(directory, /ProjectProofLinks/);
  for (const label of ["Live demo", "GitHub source", "Case study"])
    assert.match(proofLinks, new RegExp(label));
});
