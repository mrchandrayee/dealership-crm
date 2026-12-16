# IAPFSAI DealerOS — Automotive Dealership CRM Demo

A client-facing, responsive Next.js 16 demo for an Indian automotive dealership operating platform. The experience uses fictional JSON data and browser-only interactions; it is not a live production CRM.

## Product direction
The demo is organised around the practical Indian dealer workflow: enquiry capture and assignment, customer follow-ups, test drives, quotations/bookings, finance and insurance coordination, stock visibility, delivery and service retention. The interface uses an original IAPFSAI design system informed by public product-category references; it does not reproduce competitor proprietary screens or assets.

## Run
- Node.js 20.9+
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Demo workspace
Use the workspace switcher to preview Saarathi Motors and NorthStar Auto sample workspaces. This is a visual tenant preview only; it does not enforce tenant isolation.

## Interactive demo areas
- Executive dashboard: KPIs, revenue trend, sales funnel and team activity
- Leads: search, stage filters, add enquiry and update lead stage
- Sales pipeline: visual stage board
- Test drives, vehicle inventory and bookings
- Finance and insurance partner work queues
- Delivery readiness checklist and service/renewal reminders
- Team and partner directory, reports and workspace settings

## Data
All demo records are in `src/data/*.json`. Changes made in the UI are held in client state and reset on refresh. Names, phone numbers, amounts and activity records are fictional.

## Production boundary
No live authentication, database, server-side tenant isolation, permission enforcement, call/telephony, WhatsApp Business API, SMS, AI voice/chat, CIBIL, bank, insurer, RTO, payment or OEM integrations are connected. Integrations require provider access, authorisation, consent and separate implementation. Do not use demo data as real customer information.

Before production, implement secure authentication, tenant isolation and authorisation, persistent database transactions, audit logs, encrypted document storage, backup/restore, monitoring, rate limiting, privacy/consent workflows and security testing.

## Public product references reviewed
- Cyepro: https://www.cyepro.com/ and https://www.cyepro.com/features
- iCRM Automotive Dealers: https://icrm.co/in/automotive-dealers/
- DriveUp CRM: https://www.driveupdigital.in/driveup-crm
- Techjockey dealership CRM guide: https://www.techjockey.com/blog/best-dealership-crm-software/
