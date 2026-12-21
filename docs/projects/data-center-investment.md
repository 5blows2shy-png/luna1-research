# Data Center Investment Model

## Business problem

Long-lived infrastructure must be evaluated through both operating economics and financing capacity. A project can be technically viable while still failing coverage, liquidity, or return hurdles.

## Architecture and methodology

The interactive application at `/recruiter/projects/data-center-investment-model` uses formula-driven inputs for capacity, utilization, power, capital expenditure, sources and uses, debt service, CFADS, DSCR, and scenario sensitivity. The implementation is in the applied-finance components and libraries.

## Verified results and limitations

The starting model demonstrates explicit project-finance logic and downside analysis. It is a hypothetical educational case: inputs are assumptions, not LightEdge data, an investment recommendation, a lender covenant, or a forecast of an actual development.

## Run and verify

```bash
npm install
npm run dev
# Visit /recruiter/projects/data-center-investment-model
npm test
```
