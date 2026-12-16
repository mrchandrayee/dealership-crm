# IAPFSAI DealerOS
## Automotive Dealership Operating Platform

**A dealership SaaS product by IAPFSAI Technologies Private Limited**  
Bengaluru, Karnataka, India · [iapfsai.com](https://iapfsai.com)

> **Product direction:** Don't sell just a CRM. Build a dealership SaaS business.
>
> **First customer:** Saarathi Motors — validate a paying pilot and real dealership workflows.  
> **Reusable product:** Convert validated workflows into a configurable, multi-tenant automotive operating platform.  
> **Recurring business:** Onboard additional dealerships with subscriptions, branch controls, modules and partner integrations.  
> **Long-term expansion:** Reuse the SaaS foundation for adjacent industries through separately designed workflow packs.

---

## 1. What DealerOS is

IAPFSAI DealerOS is being developed as an **Automotive Dealership Operating Platform**, not merely a lead-management CRM. It is intended to connect the complete customer and vehicle lifecycle in one operating system:

**Enquiry → qualification → follow-up → test drive → quotation → booking → finance & insurance → payment → invoice → delivery → registration → service & renewals.**

The platform is designed for dealership owners, general managers, sales managers, sales executives, accounts teams, finance and insurance partners, and after-sales teams. It brings customer records, vehicle stock, deal progress, branch operations, approvals, partner interactions and management reporting into a common workflow.

The first product vertical is automobile dealerships. The initial Saarathi Motors engagement is intended to validate the workflows, usability, branch operations and adoption requirements before the platform is hardened and offered to more dealerships.

### What makes it a SaaS business

A SaaS product is not created simply by adding a dealership switcher or subscription pricing screen. The commercial platform must provide:

- A central IAPFSAI platform control plane.
- Independently provisioned dealership tenants.
- Server-enforced tenant and branch data isolation.
- User identity, roles, permissions and audit history.
- Configurable modules, fields, stages, approval rules and workflows.
- Subscription plans, billing, renewals, entitlements and usage metering.
- Repeatable onboarding, support, monitoring, backups and upgrades.
- Provider integrations that can be configured per tenant where contracts allow.

These are production architecture requirements and are **not yet implemented by the current front-end prototype**. See [current implementation status](#5-current-implementation-status).

---

## 2. Product areas and intended workflows

| Product area | What it is intended to do | Primary users |
|---|---|---|
| Overview & MIS | Sales pulse, branch performance, funnel, revenue and operational alerts | Owner, MD, GM |
| Leads & customer 360 | Capture enquiries, deduplicate, assign owner, track source, consent, interactions and next action | Sales team |
| Sales pipeline | Move opportunities through configurable stages, manage follow-ups and conversion | Sales manager, executives |
| Test drives | Vehicle/slot availability, appointment, assignment, confirmation and outcome | Sales team |
| Vehicle inventory | Model, variant, colour, VIN/chassis, stock status, branch, ageing and reservation | Inventory, managers |
| Quotations | Ex-showroom/on-road components, accessories, discounts, taxes and versioned offers | Sales, accounts |
| Bookings & approvals | Booking amount, receipt, allocation, cancellation and approval limits | Sales, accounts, managers |
| Finance desk | Customer consent, document checklist, lender routing, application status and decision tracking | Finance desk, lender partner |
| Insurance desk | Insurer/broker quote comparison, customer selection, policy issuance and renewal tracking | Insurance desk |
| Payments & accounts | Payment links, verified payment events, receipts, refunds and reconciliation | Accounts/cashier |
| Invoice & statutory | Tax-master validation, GST invoice data, IRN/QR and eligible e-way bill workflow | Accounts |
| Delivery control | PDI, accessories, payment clearance, documents, handover and customer acknowledgement | Delivery team |
| RTO & registration | Temporary/permanent registration milestones, authorised document tracking and plate handover | RTO coordinator |
| Service & renewals | Service schedules, warranty, complaints, insurance renewal and customer retention | After-sales |
| Team & branches | Branch setup, staff assignment, targets, partner access and role permissions | Platform/dealership admins |
| Integrations centre | Provider catalogue, data flow, credentials checklist, webhook lifecycle and integration monitoring | Admin, IT, operations |
| AI Sales Copilot | Assisted summaries, suggested follow-ups and draft communication with human review | Sales team |
| SaaS Console | Tenant portfolio, onboarding, plans, entitlements and platform-level operations | IAPFSAI platform admin |

The final scope, workflows, approval limits, statutory rules and role matrix must be confirmed during discovery with each dealership. The table describes the intended product scope; it does not imply that every module is currently production-functional.

---

## 3. How the dealership workflow should work

### 3.1 Enquiry to test drive

1. An enquiry enters from a website form, walk-in, phone call, WhatsApp, OEM/marketplace lead source or manual entry.
2. DealerOS validates required fields and checks duplicate records within the authorised tenant.
3. The lead is assigned using branch, source, vehicle interest, workload and dealership rules.
4. A sales executive records contact attempts, consent, customer requirements and next follow-up.
5. A test-drive slot is reserved against branch, vehicle and staff availability.
6. The customer receives confirmation through an enabled communication provider.
7. Test-drive outcome and customer feedback update the customer timeline and next action.

**External dependencies:** Website/OEM/lead-source APIs where available; Meta WhatsApp Business Platform; SMS provider; cloud telephony; optional maps/location service. Each source requires its own account, permissions, credentials and commercial terms.

### 3.2 Quotation to booking

1. Sales selects a valid model, variant and available stock item.
2. The quotation engine calculates configured price components, discounts, accessories, taxes and on-road charges.
3. Discounts outside an employee's approval limit enter a manager approval queue.
4. An accepted quotation is converted into a booking.
5. The booking transaction reserves the selected stock item, subject to reservation rules.
6. The customer receives a booking acknowledgement and payment instructions.

**External dependencies:** OEM/dealer price and stock feeds if available; payment gateway for online collection; GST/tax master data and approved tax/e-invoice route where applicable. Tax calculations must be reviewed against current law and dealership configuration.

### 3.3 Finance and insurance

1. The customer is shown the relevant consent and privacy notice.
2. The dealership captures only the documents and information required for the selected partner.
3. The finance desk routes the application to an onboarded bank/NBFC through its approved API or partner portal.
4. The insurer/broker route returns eligible quotes and policy status.
5. Partner references, outstanding documents, decisions and timestamps are recorded.
6. Only verified partner responses change the application or policy status.

**External dependencies:** Each bank/NBFC and insurer/broker separately. There is no universal bank or insurance API that automatically grants access to all providers. Commercial agreements, onboarding, product mapping, sandbox testing and production credentials are required.

### 3.4 Payment, invoice and delivery

1. DealerOS creates a payment order through the configured payment provider.
2. The backend verifies the signed provider webhook and reconciles the payment with the booking.
3. Accounts confirms applicable statutory and accounting data.
4. Where the dealership and transaction are eligible, the configured authorised IRP/GSP route submits the e-invoice payload.
5. The returned IRN, acknowledgement and signed QR data are validated and stored.
6. Delivery readiness checks verify payment, PDI, documents, accessories and customer acknowledgement.
7. The handover is recorded and the customer enters the after-sales lifecycle.

**External dependencies:** Payment gateway, accounting/ERP if required, GST IRP/GSP, document storage and customer communication provider.

### 3.5 RTO and after-sales

1. The RTO coordinator records the application/reference and document checklist.
2. Status is updated through an authorised API route where access is granted, or through a controlled staff-operated workflow.
3. Registration and number-plate handover milestones are recorded.
4. Delivery triggers service, warranty and insurance-renewal schedules.
5. Reminders are sent only through enabled providers and permitted customer communication preferences.

**External dependencies:** State-specific RTO processes and any approved MoRTH/NIC/VAHAN access; SMS/WhatsApp/email; optional OEM warranty/service systems. Do not assume unrestricted public VAHAN API access.

---

## 4. Third-party services and API integration plan

DealerOS should use a provider adapter layer. Business modules call an internal DealerOS API; the backend adapter communicates with the provider; verified responses and webhooks update the relevant workflow. Provider credentials must never be exposed to the browser.

### 4.1 Integration catalogue

| Capability | Candidate provider / route | What DealerOS sends | What it receives | Activation requirements |
|---|---|---|---|---|
| WhatsApp messaging | Meta WhatsApp Business Platform / Cloud API | Opted-in customer number, approved template, message variables and media reference | Message ID, delivery/read/failure status and inbound messages via webhook | Meta Business Portfolio, WABA, verified number, approved templates, access token, webhook verification and customer opt-in |
| Voice calling | Exotel or another selected Indian CPaaS | Agent/lead numbers, call flow and callback URL | Call reference, status, duration and configured recording metadata | Provider account, approved phone number, API credentials, regional endpoint, webhook configuration and lawful recording/consent policy |
| SMS | Exotel or another DLT-enabled SMS provider | Destination, approved template variables, sender/header and DLT metadata | Provider message ID and delivery receipt | Provider account, Indian DLT Principal Entity/sender/template approvals as applicable, credentials and callback URL |
| Email | Selected transactional email provider | Recipient, template, variables and document link | Provider message ID, accepted/delivered/bounced events | Verified sending domain, SPF, DKIM, DMARC, API key and webhook secret |
| Payment collection | Razorpay, Cashfree or selected gateway | Order reference, amount, currency and customer reference | Payment state, payment ID, refund/settlement events | Merchant KYC, test/live keys, webhook secret, enabled methods, reconciliation and refund policy |
| GST e-invoice | Eligible IRP direct API route or authorised GSP/ASP arrangement | Validated invoice payload and taxpayer details | IRN, acknowledgement, signed QR data and IRP error/status | GSTIN/taxpayer onboarding, API Integrator or GSP route, credentials, sandbox/certification and eligibility |
| E-way bill | Applicable authorised IRP/GSP route | Eligible consignment/transport data | E-way bill number, validity and status | Applicable GST registration, authorised API route, credentials and business eligibility |
| Vehicle finance | Each selected bank/NBFC | Consent-backed application and required documents | Application reference, checklist, decision and permitted loan terms | Separate lender agreement, partner API/portal access, product mapping, consent and security review |
| Motor insurance | IRDAI-licensed insurer or broker partner | Vehicle/customer risk data and selected coverage request | Quote, premium breakup, IDV, add-ons, policy reference and document | Insurer/broker appointment, API contract, product mapping, compliance and sandbox/live access |
| RTO / vehicle registration | Authorised MoRTH/NIC/state RTO access route; otherwise staff-operated process | Only permitted application/vehicle fields | Permitted status/reference data | Documented eligibility, approval, purpose, security audit and access credentials; availability differs by state/process |
| Address & maps | Google Maps Platform Places / Routes / Geocoding | Address query or origin/destination | Place/address result, coordinates, route and distance | Google Cloud project, billing-enabled account, enabled APIs, restricted keys and quotas |
| Identity/document checks | Approved KYC/document-verification provider, subject to use case | Minimum necessary data with explicit lawful basis/consent | Verification reference and permitted result | Provider contract, permitted purpose, customer notice/consent, security review and retention policy |
| OEM / DMS / marketplace leads | OEM, dealer group or lead marketplace API where offered | Provider-defined lead/stock/order payload | Lead, vehicle, stock or order updates | Separate OEM/platform agreement, API access, mapping and certification |
| Cloud document storage | Selected object storage provider | Encrypted document objects and metadata | Object reference, upload/download result | Cloud account, private buckets, IAM, encryption, lifecycle and signed URL policy |
| AI text/voice | Selected AI model and voice/telephony provider | Minimum required prompt/context, consented call context and task | Draft, summary, transcription or structured output | Provider account, API key, data processing review, model/usage budget, consent and human review policy |

**Provider names above are candidates, not signed partnerships or claims of current connectivity.** The final provider selection depends on Saarathi Motors' existing contracts, transaction volume, required features, geographic coverage, commercial pricing and API eligibility.

### 4.2 Standard API request lifecycle

1. A user action or business event occurs in DealerOS.
2. Backend checks authentication, tenant, branch, role, record access and customer consent.
3. The integration adapter validates the payload and maps DealerOS fields to the provider's schema.
4. A server-side secret is retrieved from a managed secret store.
5. The backend sends the request over HTTPS with timeout, correlation ID and idempotency key where supported.
6. The provider returns an immediate response or asynchronous reference.
7. The provider webhook is received at a dedicated HTTPS endpoint.
8. The backend verifies the webhook signature/authenticity, deduplicates the event and queues processing.
9. The internal workflow is updated only after validation; failures enter retry/dead-letter handling and alert the responsible team.
10. Request metadata, provider reference, timestamps and outcome are written to an audit/integration log. Avoid retaining unnecessary sensitive payloads.

### 4.3 Integration status definitions

- **Mapped:** Business purpose, request/response mapping and onboarding requirements are documented.
- **Sandbox configured:** Test credentials and provider sandbox are configured securely.
- **Sandbox verified:** Contract tests and end-to-end sandbox scenarios pass.
- **Production approved:** Provider and business approvals are complete.
- **Live monitored:** Production traffic, webhooks, failures, costs and service health are monitored.

A button that generates a local sample response is not an API test. A green status must never be shown unless the relevant provider environment was actually contacted and the response verified.

### 4.4 Cost ownership

Third-party costs are not included automatically in software development or subscription fees. They may include:
- WhatsApp template/conversation charges and provider fees.
- Telephony numbers, call minutes, recording and SMS charges.
- DLT registration and messaging provider charges.
- Payment gateway transaction fees and settlement/refund costs.
- Maps API usage and Google Cloud billing.
- GST/GSP/IRP commercial charges where applicable.
- KYC/document verification per-check fees.
- AI model tokens, voice generation, transcription and call minutes.
- Cloud hosting, database, object storage, email, monitoring and backups.

Each provider should be budgeted using actual account quotations, usage assumptions and current pricing. DealerOS should meter usage per tenant where contracts and provider reporting permit, apply limits and show pass-through charges transparently.

---

## 5. Current implementation status

This repository currently contains a **front-end product prototype**, not a production SaaS backend.

| Area | Current state in this repository | Production work still required |
|---|---|---|
| Dashboard and dealership pages | UI with local/sample JSON records | Shared APIs, database-backed queries and complete workflows |
| Deal Workspace | Interactive deal stages and browser local-storage persistence | Server persistence, transactional booking/stock logic, validation and shared records across modules |
| Integrations Centre | Provider catalogue, documented flow and local sample API simulator | Real provider adapters, credentials, sandbox calls, verified webhooks and monitoring |
| SaaS Console | Interactive sample tenants, plans and local onboarding preview | Tenant provisioning, isolation, auth, subscription billing, entitlements and audit |
| AI Sales Copilot | Front-end interaction / sample behaviour | Approved model integration, tenant-safe retrieval, consent, evaluation, cost limits and human review |
| Inventory / finance / insurance / RTO / delivery | Sample records and UI workflows | Complete business rules, shared database, partner connections and UAT |
| Authentication & roles | UI concepts / workspace preview | Secure identity, MFA, server-side authorisation and branch/record-level policies |
| Reporting | Sample metrics and charts | Verified transactional data, reconciliation and export jobs |
| Mobile applications | Responsive web experience only | Separate Android/iOS scope if native apps are required |

### Important data and demo boundaries

- Sample records are fictional and must not be used to contact real customers.
- Browser local storage is not a secure multi-user database and does not provide cross-device sync, backup or tenant isolation.
- A local API simulator does not send data to Meta, Exotel, banks, insurers, GST, VAHAN, payment providers or any other external service.
- Sample tenant records and sample subscription values do not provision accounts, collect payments or create actual recurring revenue.
- No real credit bureau enquiry, loan approval, insurance policy, payment, GST invoice, vehicle registration or phone call is performed by this prototype.
- Tax, loan, insurance and on-road amounts are illustrative until connected to approved, verified business rules and data sources.

---

## 6. Production SaaS architecture

The target platform should be divided into these layers:

### A. SaaS control plane
- Platform tenant registry and lifecycle.
- Tenant onboarding, suspension and offboarding.
- Subscription plans, entitlements, billing and renewals.
- Platform-level administration, support access and audit trail.
- Usage metering, quotas and provider cost allocation.

### B. Tenant-aware application plane
- Dealership workspace, branches and teams.
- Customer, lead, vehicle, deal, booking and service records.
- Configurable role/permission matrix and approval limits.
- Workflow, notification and document services.
- Tenant-scoped reports and search.

### C. Integration plane
- Provider adapter registry and tenant/provider configuration.
- Server-side secret management and credential rotation.
- Webhook ingress, signature verification and idempotency.
- Queue-based processing, retry policies and dead-letter handling.
- Provider health, usage, cost and audit monitoring.

### D. Data and security plane
- Relational database with tenant-aware access policies.
- Transaction boundaries for booking, stock reservation and payment reconciliation.
- Private object storage and short-lived authorised download links.
- Encryption in transit and at rest, backups and restore drills.
- Data retention, export, correction and deletion processes.
- Security monitoring, rate limits, incident response and audit logs.

**Multi-tenancy must be enforced in backend services and storage.** A tenant ID passed by a browser is not trusted by itself. The server derives the authenticated tenant context and enforces it for every request, background job, file operation and report.

---

## 7. Suggested technology direction

The existing prototype uses:
- Next.js 16 and React 19.
- TypeScript.
- Recharts for dashboard charts.
- Lucide React for interface icons.
- JSON sample data and browser-side state for the prototype.

A production architecture can retain Next.js for the web application and use a separately scoped backend/API service, PostgreSQL, object storage, a queue/worker system, managed secrets and observability. The final choice should follow expected tenant count, data volume, team capability, hosting cost, regional requirements and integration contracts.

Do not add a technology or vendor merely for appearance. Each component must solve an agreed production requirement and be supported operationally.

---

## 8. SaaS packaging and commercial model

The product can be packaged around dealership size, branch count, user seats, enabled modules, support level and usage.

Illustrative subscription concepts shown in the prototype:

| Plan | Illustrative price | Intended fit |
|---|---:|---|
| Starter | ₹9,999 / month | Single-branch smaller dealership, core sales workflows |
| Growth | ₹24,999 / month | Multi-branch dealership with connected operations |
| Enterprise | Custom | Dealer groups, advanced controls and custom integrations |

These are **prototype assumptions only**, not an approved price list or binding offer. Final prices must account for onboarding, support, hosting, backup, storage, security, integrations, provider usage, taxes and target gross margin.

### Saarathi Motors commercial path

- **Stage 1 — Paid pilot:** A tightly scoped dealership pilot to validate priority workflows, user adoption and operational fit. The previously discussed ₹63,000 amount should be treated only as a proposed one-time pilot scope, not as a commitment to deliver a full multi-tenant SaaS platform, native apps or every third-party integration.
- **Stage 2 — Commercial SaaS MVP:** A separately estimated and contracted phase for production authentication, tenant/branch isolation, shared database, core workflows, audit, deployment and agreed integrations. The earlier ₹8–12 lakh discussion is an indicative planning range only; final estimate follows discovery and acceptance criteria.
- **Stage 3 — Scale:** Repeatable onboarding, subscription billing, usage metering, support operations, additional providers and more dealerships.
- **Stage 4 — New verticals:** Separate discovery and workflow packs on the reusable SaaS foundation.

### Ownership and licensing

IAPFSAI DealerOS is presented as an IAPFSAI Technologies product. The final agreement must explicitly state:
- Ownership of reusable platform source code and core IP.
- Client-specific configuration, data and deliverables.
- Whether Saarathi Motors receives a customer subscription, exclusive licence, source-code transfer or resale rights.
- Rights to reuse generic modules and improvements for other dealerships.
- Third-party software/API terms and data-controller/data-processor responsibilities.
- Hosting, support, warranty, change requests and exit/data-export obligations.

No exclusive rights, source-code transfer or resale rights should be assumed unless written into the signed agreement.

---

## 9. Privacy, compliance and security considerations

DealerOS may process personal data, identity documents, financial application data, call metadata and vehicle registration information. The production design must include:
- Clear customer notices and consent capture where required.
- Purpose limitation and data minimisation.
- Access controls and least-privilege partner sharing.
- Encryption, secure transfer and secret rotation.
- Retention schedules, correction and deletion workflows.
- Audit trails for sensitive access and decisions.
- Incident response and vendor/data-processing agreements.
- Legal review of applicable Indian privacy, telecom, financial, insurance, tax and motor-vehicle requirements.

The Digital Personal Data Protection Act, 2023 and DPDP Rules, 2025 should be assessed for the actual deployment and commencement provisions. Sector-specific requirements may also apply. This README is a technical product description, not legal or tax advice.

---

## 10. Delivery roadmap and acceptance gates

| Phase | Deliverable | Acceptance gate |
|---|---|---|
| 0. Discovery | Dealership workflow map, roles, branches, data fields, provider shortlist and signed scope | Saarathi Motors approves workflows and priorities |
| 1. Pilot | Agreed core lead-to-booking/delivery workflows and pilot reporting | Named users complete UAT scenarios and defects are resolved |
| 2. SaaS foundation | Authentication, tenant provisioning, branch isolation, database, audit and backups | Cross-tenant security tests and restore test pass |
| 3. Dealership MVP | Inventory, quotation, booking, finance/insurance tracking, delivery, RTO and service workflows | Agreed end-to-end acceptance scenarios pass |
| 4. Integrations | Provider sandbox certification, webhooks, reconciliation, monitoring and production approvals | Each provider integration passes its own test and go-live checklist |
| 5. Commercial SaaS | Subscription billing, entitlements, usage metering, support and onboarding | Subscription lifecycle and tenant lifecycle UAT pass |
| 6. Scale | Additional dealership onboarding and vertical-specific workflow packs | Repeatable onboarding, operational metrics and support readiness |

A phase is complete only when its agreed acceptance criteria, tests, documentation and handover are satisfied. A UI screen or a simulated response alone is not an acceptance criterion for a live integration.

---

## 11. Running the prototype locally

### Requirements
- Node.js 20.9 or newer
- npm

### Install and run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Available scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

The project is configured for deployment through its connected Vercel/GitHub workflow. Production environment variables, database services and provider credentials must be configured separately before enabling corresponding server-side functionality.

---

## Browser and exploratory testing

DealerOS includes an in-app **Quality Lab** for persona-driven manual reviews and a Playwright browser suite for repeatable desktop/mobile-web checks.

### Quality Lab

Open **Quality Lab** from the application sidebar. Select a persona (busy showroom executive, dealership owner, low-vision user, keyboard-only operator, Hindi-first staff member or sales manager), choose a workflow suite, and open the relevant product area. Mark each expected outcome as Pass, Fail or Blocked. Save a run, file issues and export a JSON quality report.

Manual test runs and issue notes are stored in the current browser's local storage. They are not shared with other users or devices and are not automatically uploaded to IAPFSAI.

Personas describe testing constraints. The in-app persona selector is not a device emulator. For actual viewport/browser emulation use Playwright projects below; for native iOS/Android app binaries use a separate mobile test harness.

### Playwright end-to-end suite

**Runtime:** Node.js 22 or newer is required for the pinned Playwright 1.66 toolchain. Install the browser binaries once per machine.

The repository includes repeatable tests for:
- Guided test navigation and lead creation.
- Customer deal stage changes and activity history.
- Integrations Centre and SaaS Console navigation.
- Quality Lab scenario recording.
- Mobile-sized browser layout and dialog usability.

Install dependencies and browser binaries:

```bash
npm install
npx playwright install chromium webkit
```

Run against the local development server (Playwright starts it automatically):

```bash
npm run test:e2e
```

Run with a visible browser or interactive test runner:

```bash
npm run test:e2e:headed
npm run test:e2e:ui
```

Run against an existing staging/preview deployment:

```bash
BASE_URL=https://your-preview.example.com npm run test:e2e
```

The default projects exercise desktop Chromium, Pixel 7-sized Chromium and iPhone-sized WebKit. Playwright saves traces, screenshots and video for failed tests under ignored output folders; open the HTML report with:

```bash
npm run test:e2e:report
```

These tests use local sample records. They must not perform real customer outreach, payments, lender submissions, insurance issuance or statutory registrations. Do not point test runs at systems or data you are not authorised to test.

The Playwright harness is a web adaptation of persona-driven exploration and deterministic replay ideas from [mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) and [web-agent-testers](https://github.com/pierridotite/web-agent-testers). The original projects are MIT-licensed. This repository uses its own DealerOS test scenarios and does not bundle their mobile-agent runner or claim that the AI-agent runs have been executed here.

---

## 12. Official provider and policy references

Provider documentation and access requirements change. Confirm the current provider contract, pricing, API version, regional availability and approval process before implementation.

### Communication and calling
- [Meta WhatsApp Business Platform](https://developers.facebook.com/docs/whatsapp/)
- [Exotel API documentation and OpenAPI specifications](https://developer.exotel.com/docs/getting-started/openapi-specs)
- [Exotel webhooks and callbacks](https://developer.exotel.com/docs/references/webhooks/)

### Payments
- [Razorpay API documentation](https://razorpay.com/docs/api/)
- [Razorpay webhooks](https://razorpay.com/docs/webhooks/)
- [Cashfree Payments developer documentation](https://www.cashfree.com/docs/)

### GST and vehicle registration
- [GST e-Invoice API integration portal](https://einvoice6.gst.gov.in/content/api-integration/)
- [Ministry of Road Transport and Highways](https://morth.gov.in/)
- [MoRTH Data Sharing Policy (2025)](https://www.morth.gov.in/sites/default/files/circulars_document/Data-Sharing-policy-20082025-merged.pdf)

### Maps and location
- [Google Maps Platform setup](https://developers.google.com/maps/get-started)
- [Places API setup and key restrictions](https://developers.google.com/maps/documentation/places/web-service/get-api-key)
- [Routes API usage and billing](https://developers.google.com/maps/documentation/routes/usage-and-billing)

### Privacy
- [Digital Personal Data Protection Rules, 2025 — MeitY](https://www.meity.gov.in/)
- [PIB: DPDP Rules notification](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2190014)

### Provider selection note
Bank/NBFC, insurer/broker, OEM, marketplace, KYC and RTO access is partner- and eligibility-specific. Obtain official partner documentation and written access confirmation from the selected organisation; do not rely on unofficial endpoints or assume that a public website implies API access.

---

## 13. Product governance

- Product owner: **IAPFSAI Technologies Private Limited**.
- First dealership validation customer: **Saarathi Motors** (subject to agreed pilot scope).
- Product name: **IAPFSAI DealerOS**.
- Product category: Automotive Dealership Operating Platform / Dealership SaaS.
- Repository: [github.com/mrchandrayee/dealership-crm](https://github.com/mrchandrayee/dealership-crm).
- Company website: [iapfsai.com](https://iapfsai.com).

Product requirements, provider approvals, pricing, implementation milestones, service levels, ownership and acceptance criteria are governed by the separately approved proposal, statement of work and definitive agreement.

---

## Copyright and proprietary notice

**Copyright © 2026 IAPFSAI Technologies Private Limited. All rights reserved.**

IAPFSAI DealerOS, its product concept, original source code, interface designs, documentation, workflows, product architecture, branding and associated materials are proprietary to IAPFSAI Technologies Private Limited, except for third-party components and materials governed by their respective licences and terms.

No part of this repository or its contents may be copied, republished, redistributed, sublicensed, commercially exploited, reverse engineered or used to create a competing derivative product without prior written permission from IAPFSAI Technologies Private Limited, except where applicable law or a third-party licence expressly permits it.

Access to this repository or a product demonstration does not grant ownership, source-code rights, exclusivity, resale rights or a production licence to any customer or third party. Customer-specific rights must be defined in a signed written agreement. Third-party APIs, SDKs, libraries, trademarks and provider documentation remain the property of their respective owners and are subject to their own terms.

**This repository is not offered under an open-source licence.** For licensing, commercial use, partnership or product enquiries, contact IAPFSAI Technologies Private Limited through [iapfsai.com](https://iapfsai.com).
