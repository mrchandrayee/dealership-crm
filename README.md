# IAPFSAI DealerOS
## Automotive Dealership Management Platform

IAPFSAI DealerOS is an IAPFSAI Technologies product demonstration for a connected automotive dealership operation. It presents the customer journey from first enquiry to vehicle delivery and after-sales service, together with dealership team, finance, insurance and management workflows.

The demo uses fictional Saarathi Motors sample records and local browser interactions. It is a product walkthrough, not a live production deployment.

## Run locally

Requirements:
- Node.js 20.9 or newer
- npm

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Product experience

Open **DMS Showcase** from the navigation to explore the IAPFSAI DealerOS product walkthrough.

### Customer acquisition and sales
1. Lead capture with sample sources and duplicate-phone validation preview
2. Lead 360 customer profile and activity timeline
3. Sales follow-up tasks, reminders and ownership
4. Test-drive scheduling and simulated customer OTP confirmation
5. Sales pipeline and opportunity stage tracking
6. Booking workflow with approval and rejection preview
7. Illustrative quotation, invoice breakdown and delivery checklist

### Vehicle and dealership operations
8. New vehicle inventory by branch, model, variant and colour
9. Stock availability and ageing overview
10. Used-vehicle exchange inspection and valuation preview
11. RTO registration and document tracking
12. Vehicle delivery readiness and handover
13. Free-service, paid-service and insurance-renewal reminders

### Finance, insurance and accounts
14. Finance application queue and bank-partner workspace
15. Insurance case queue and insurance-partner workspace
16. Accounts overview, receipts, vouchers and collection summary

### People, branches and management
17. Owner and management MIS with branch performance
18. Role-based workspace previews for Owner/MD, General Manager, Sales Manager, Sales Executive, Bank Partner, Insurance Partner and Accounts/Cashier
19. Team targets and sales leaderboard
20. Approval centre for discounts and operational exceptions
21. Complaints and helpdesk lifecycle preview

### Customer engagement and intelligence
22. WhatsApp message-template preview
23. Dealership AI assistant with sample questions and sample-data context
24. Stage-wise AI follow-up calling workflow preview
25. Responsive sales-executive mobile experience concept
26. Integration readiness overview for dealership systems and service providers

The wider workspace also includes Overview, Leads, Sales Pipeline, Test Drives, Inventory, Bookings, Approvals, Finance, Insurance, Deliveries, RTO Tracking, Service & Renewals, Team & Partners, Reports and Settings.

## Demo data

- Sample records are stored in `src/data/*.json`.
- DMS product-tour content is stored in `src/data/dms-showcase.json`.
- All customer names, phone numbers, branches, amounts, targets, statuses and activity records are fictional.
- UI changes are held in browser state and reset when the page is refreshed.

## Demo behaviour and production boundaries

The following are local demonstrations only: lead duplicate validation, stage filtering, approval decisions, role and branch selectors, task completion, OTP confirmation, message previews and AI response selection.

The demo is **not connected** to a production database, secure authentication, server-enforced tenant isolation, server-side role permissions, telephony, AI voice calling, WhatsApp Business, SMS, lead-portal APIs, Meta Lead Ads, CIBIL, bank systems, insurer systems, payment gateways, GST e-invoicing, OEM DMS, Vahan/RTO services, native iOS/Android applications, document storage or live report export.

No real call, message, credit check, insurance policy issuance, payment, invoice or vehicle registration action is performed. Tax and invoice values are illustrative and must not be used as a tax invoice or tax calculation. External financial and insurance workflows require appropriate customer consent, authorisation and provider agreements.

## Production implementation checklist

Before a production rollout, implement and verify:
- Secure authentication, MFA and account recovery
- Tenant and branch data isolation
- Server-side role and record-level permissions
- Persistent relational database and transaction handling
- Configurable workflow and notification engine
- Audit logs for sensitive actions
- Encrypted document storage and controlled downloads
- Consent, privacy, retention and deletion workflows
- Approved provider integrations and verified webhooks
- Idempotency, retries and integration failure handling
- Backups, restore testing, monitoring and rate limiting
- Security review, data migration, user acceptance testing and support operations

## Product ownership and contact

**IAPFSAI Technologies Private Limited**  
Bengaluru, Karnataka, India  
https://iapfsai.com

IAPFSAI DealerOS is presented as an IAPFSAI Technologies product experience. Product scope, integrations, delivery commitments and commercial terms are defined separately in the client-approved statement of work.
