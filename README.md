# IAPFSAI DealerOS — Automotive Dealership CRM / DMS Demo

A client-facing Next.js 16 product walkthrough for an Indian automotive dealership group. The demo is built around Saarathi Motors sample workflows and uses fictional JSON records. It is a front-end demonstration, not a production DMS.

## Run locally
- Node.js 20.9+
- `npm install`
- `npm run dev`
- Open http://localhost:3000

## Demo navigation
Open **DMS showcase** in the left navigation for the premium dark product tour. The original IAPFSAI visual system uses a dark interface and magenta accent; public category references inform the workflow coverage, not copied branding or proprietary assets.

### End-to-end customer journey
1. Lead capture sources and duplicate-phone check preview
2. Lead 360 timeline and stage references
3. Follow-up task list and completion interaction
4. Test-drive appointment and simulated customer OTP
5. Booking approval with approve/reject interactions
6. Illustrative quotation / invoice breakdown and delivery checklist
7. RTO registration tracker

### Dealership operations
8. New vehicle stock, branch/model/variant/colour and ageing buckets
9. Used-car exchange inspection and valuation preview
10. Finance partner case queue
11. Insurance partner case queue
12. Accounts, receipts, vouchers and collection summary preview
13. Free/paid service and insurance renewal reminders

### Group and management controls
14. Owner MIS with branch booking targets and stock ageing
15. Role workspace preview: Owner/MD, GM, Sales Manager, Sales Executive, Bank Partner, Insurance Partner and Accounts/Cashier
16. Team target and leaderboard preview
17. WhatsApp stage-template preview
18. Complaints and helpdesk lifecycle preview

### AI and mobile
19. Read-only dealership AI assistant with prewritten example questions and visible sample-data sources
20. Responsive sales-executive mobile screen concept
21. Stage-wise AI follow-up call agent preview: new enquiry, post-test-drive, booking documents, finance pending and service due
22. Integration readiness cards for telephony, WhatsApp, lead portals, Meta, CIBIL, banks, insurers, OEM and RTO.

Additional existing screens include Overview, Leads, Sales Pipeline, Test Drives, Inventory, Bookings, Approvals, Finance, Insurance, Deliveries, RTO Tracking, Service & Renewals, Team & Partners, Reports and Settings.

## Data
- Existing sample data: `src/data/*.json`
- Product-tour records: `src/data/dms-showcase.json`
- The demo interactions use browser state and reset on refresh.
- All customer names, phone numbers, branches, amounts, targets, statuses and activity are fictional.

## What is simulated vs. connected
The lead duplicate check, stage filters, approval decisions, role/branch selectors, task completion, OTP confirmation, message preview and AI answer selection are local UI simulations.

**Not connected:** live database/persistence, secure authentication, server-enforced tenant isolation/RBAC, browser/app telephony, AI voice calls, WhatsApp Business, SMS, CarDekho/CarWale/91Wheels lead APIs, Meta Lead Ads, CIBIL, bank APIs, insurer APIs, payment gateway, GST e-invoice, OEM DMS, Vahan/RTO APIs, native iOS/Android apps, file/document storage or live report export. No external call, message, credit check, policy issuance or registration action is performed by this demo.

The invoice values and GST/tax notes are illustrative only and must not be treated as a tax invoice or tax calculation. CIBIL, bank and insurer access requires appropriate customer consent, authorisation and provider agreements. AI call agents are preview workflows only; no calls are placed or recorded.

## Production implementation checklist
Before production: implement secure login and MFA, tenant/branch isolation, server-side permissions, persistent relational database, workflow engine, immutable audit logs, encrypted document storage, consent and retention controls, provider webhooks, idempotent integrations, backups, monitoring, rate limits, security review, data migration, UAT and operational support.

## Public product references reviewed
- Cyepro home: https://www.cyepro.com/
- Cyepro feature catalogue: https://www.cyepro.com/features
- Cyepro pricing page: https://www.cyepro.com/pricing
- iCRM Automotive Dealers: https://icrm.co/in/automotive-dealers/
- DriveUp CRM: https://www.driveupdigital.in/driveup-crm
- Techjockey dealership CRM guide: https://www.techjockey.com/blog/best-dealership-crm-software/
