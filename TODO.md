# DreamKeys — Product Roadmap & TODO

> **Guiding rule:** Lock down core reliability, data hygiene, and polish across the existing product **before** starting Stage B feature development.

---

## 1. Pre-Stage B — Production-Readiness & Hardening (Do First)

### Data Hygiene & Personas
- [ ] Review and refresh all remaining demo/legacy user names across DB & UI (testimonials on `/`, secondary demo accounts `Lucas Bernard`, `Camille Laurent`, `Antoine Lefebvre`, `Sophie Dupont`, `Thomas Petit`, `Hugo Mercier`, `Léa Garnier`, and seeded applications/payments).
- [ ] Audit seeded property specs in Supabase (e.g., fix ceiling height unit `"2.65 cm"` → `"2,65 m"` on property #4 and verify all 6 demo listings' measures, charges, and DPE values).
- [ ] Replace any remaining sample/fallback PDFs in Supabase Storage (`property-documents` bucket) with real uploaded test documents for end-to-end storage verification.

### UI/UX & Route-Level Polish
- [ ] Polish remaining secondary routes not yet migrated to the unified dashboard system:
  - Tenant intervention detail (`/user/tenant/interventions/[interventionId]`) and creation forms (`/user/owner/interventions/create`, `/user/tenant/interventions/create`) — remove residual `border-black` / `border-blackDK` classes.
  - Owner onboarding & property creation wizard (`/user/owner/properties/create/*`, `/onboarding/*`) — unify inputs (`rounded-lg`), borders (`border-slate-200`), and step navigation.
  - Tenant dossier edit forms (`/user/tenant/informations-generales`, `components/views/tenant/forms/*`) and slide-overs (`owner-slide-over.tsx`, `tenant-slide-over.tsx`).
- [ ] Ensure client-side route transitions from scrolled list pages (e.g., `/admin/dashboard/properties` → `/admin/dashboard/properties/[id]`) reliably reset scroll position to top so breadcrumbs are immediately visible under the sticky `h-14` header.
- [ ] Full mobile (`390×844`) & tablet (`768×1024`) QA pass across public site and all 3 dashboards (drawer navigation, tables, date pickers, PDF dialogs, and MapLibre map).

### Reliability, Security & Ops
- [ ] Audit Supabase Row-Level Security (RLS) policies across `properties`, `payments`, `interventions`, `applications`, `tenant_files`, `mandates`, and `properties_documents` for strict multi-tenant isolation.
- [ ] Add automated Playwright E2E smoke suite covering 1-click demo logins, map interactions, PDF previews, intervention state transitions, and zero console/HTTP errors.
- [ ] Audit Core Web Vitals (LCP, CLS, INP) on `/`, `/appartements`, `/appartements/[slug]`, and `/user/owner` in Lighthouse.

---

## 2. Stage B — Differentiating Features (10× Better Than Manda)

> **Goal:** Move beyond parity with [Manda](https://www.manda.fr/) by delivering real financial intelligence, zero-friction automation, and total transparency for French landlords, tenants, and property managers.

### Owner Experience (Landlord Retention & Yield Intelligence)
- [ ] **Automated Rent Receipts (Quittances de loyer PDF):** 1-click and automatic monthly PDF generation + email delivery upon rent reconciliation, archived in both Owner and Tenant document vaults.
- [ ] **IRL Rent Indexation Calculator & Automation:** automatic INSEE IRL (Indice de Référence des Loyers) lookup by lease anniversary date, legal cap checks (including DPE F/G rent-freeze compliance under *Loi Climat & Résilience*), and generated landlord notice PDF.
- [ ] **Multi-Property Yield & Cashflow Analytics:** net/gross yield (*rendement brut / net / net-net*), occupancy rate, vacancy cost tracking, per-property P&L breakdown, and multi-year comparison charts.
- [ ] **One-Click Tax Export Pack (Déclaration 2044 / LMNP):** downloadable ZIP/PDF fiscal pack combining annual income/expense ledger, management fee statements, intervention invoices, and pre-filled 2044 line mappings.
- [ ] **Proactive Compliance & Expiry Alerts:** automated reminders for expiring DPE/ERP/gas/electrical diagnostics, PNO insurance renewals, *attestation d'assurance habitation* (annual tenant check), and lease notice deadlines.

### Tenant Experience (Zero-Friction Digital Leasing)
- [ ] **DossierFacile Integration & Verification:** import verified government-backed *DossierFacile* links directly into the DreamKeys tenant file.
- [ ] **Digital Lease Signing & Electronic EDL (État des lieux):** embedded e-signature workflow (Yousign / DocuSign) for leases and management mandates, plus side-by-side entry/exit inspection photo comparisons.
- [ ] **Tenant Payment Portal & Receipt Vault:** SEPA direct debit status, upcoming rent schedule, instant download of all past *quittances de loyer*, and annual *attestation d'assurance* upload reminder.
- [ ] **Guided Incident Triage:** photo-assisted incident reporting that automatically classifies landlord vs. tenant maintenance responsibility (*Décret n°87-712 — réparations locatives*) before dispatching an artisan.

### Agency Back-Office (10× Operational Leverage)
- [ ] **AI Dossier Scoring & Fraud Detection:** automated solvency ratio (`revenus / loyer`), guarantor strength scoring (physical vs. Garantme/Visale), document consistency checks (payslips, *avis d'imposition*, ID), and ranked candidate comparison matrix.
- [ ] **Bank Reconciliation & Automated Arrears Workflow:** Open Banking / SEPA reconciliation matching incoming tenant transfers to expected rents, with staged automated reminders (J+5 friendly nudge, J+10 formal notice, GLI insurer claim packet).
- [ ] **Artisan Marketplace & SLA Tracking:** preferred vendor directory per city/trade, multi-quote comparison side-by-side for owners, and SLA response-time tracking on open interventions.
- [ ] **Unified Activity Timeline & Messaging:** contextual threaded messaging per property, application, and intervention linking tenant, owner, and property manager in one auditable stream (eliminating scattered email threads).
