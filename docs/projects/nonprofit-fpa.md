# Nonprofit FP&A Dashboard

## Business problem

Management reporting must distinguish operational variance, total cash, and restricted funds so decision-makers do not treat a bank balance as unrestricted operating capacity.

## Architecture and methodology

The dashboard is an interactive Luna1 work sample under `/recruiter/projects/nonprofit-fpa-dashboard`. It derives reporting views from a fictional 12-month cash-basis dataset and includes period controls, variance analysis, a cash bridge, and restricted/unrestricted fund reconciliation.

## Verified scope

The accompanying Excel workbook and PDF case study are downloadable from the project page. The model is a reproducible synthetic teaching case; it does not report employer performance, employer savings, or private accounting records.

## Run and verify

```bash
npm install
npm run dev
# Visit /recruiter/projects/nonprofit-fpa-dashboard
npm test
```
