# Luna1 CloudSpend

## Business problem

Cloud-finance teams need a disciplined way to inspect allocation, forecast movement, anomalies, and possible rightsizing decisions without exposing billing credentials or customer data.

## Implementation

CloudSpend is an existing Luna1 interactive application at `/cloudspend`. Its implementation is in `src/app/cloudspend` and shared CloudSpend components. The browser demo uses local synthetic data and supports a controlled FOCUS CSV workflow.

## Methodology and results

The demo organizes costs by workload, provider, and allocation context; presents forecast and anomaly views; and keeps rightsizing recommendations safeguarded. It demonstrates a workflow—not a provider billing integration, cloud deployment, or realized savings claim.

## Run and verify

```bash
npm install
npm run dev
# Visit /cloudspend
npm test
```

## Data boundary

Only synthetic demo data belongs in the public application. No cloud API keys, billing exports, customer identifiers, or employer information are included.
