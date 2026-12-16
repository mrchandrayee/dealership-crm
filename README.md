# IAPFSAI Dealership CRM — Interactive Demo

A polished, front-end Next.js demo for a multi-tenant automotive dealership CRM. All records are fictional and loaded from local JSON files. No backend, real telephony, CIBIL, banking, insurance, WhatsApp, SMS, or payment integrations are connected.

## Requirements
- Node.js 20.9+
- npm 10+

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:3000

## Production build
```bash
npm run build
npm start
```

## Demo credentials
No login is required. Use the workspace switcher in the sidebar to preview:
- Saarathi Motors — automotive dealership workspace
- NorthStar Auto — second sample tenant

## Demo features
- Executive overview with KPI cards, funnel, revenue chart and activity feed
- Leads with search, status filters, add-lead modal and quick status updates
- Sales pipeline with stage progression
- Test-drive calendar and appointment booking
- Vehicle inventory with stock status
- Bookings and quotation/payment summary
- Finance applications and bank partner workspace
- Insurance partner workspace
- Delivery checklist and handover status
- Service reminders and customer follow-up
- Team, roles and permissions overview
- Reports and configurable workflow settings
- In-app toast feedback and responsive navigation

## Data
Editable mock records live in `src/data/*.json`. The UI is deliberately demo-only and uses browser state for interactions. Refreshing the page resets demo edits.

## Important production boundary
This demo is not production software. Before launch, implement server-side authentication, tenant isolation and authorization, database persistence, audit trails, encrypted document storage, backups, rate limiting, observability, consent management, approved provider integrations and security testing. CIBIL/bank/insurer access requires separate authorisation and integration agreements.
