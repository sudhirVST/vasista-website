# Step 1 Audit & Proposed Sitemap — `https://vasista.in/`

> [!NOTE]
> **Crawl Scope & Methodology:** Crawled `https://vasista.in/` via live navigation, `robots.txt`, `sitemap.xml`, and `sitemap.rss` on **December 17, 2026**. Discovered **68 internal URLs** (52 linked HTML pages/redirects + 16 sitemap-only URLs) and verified HTTP status across **395 linked assets, documents, videos, and external URLs**. No website code has been written yet.

---

## 1. Executive Summary of Findings

- **Platform:** WordPress + Elementor + ElementsKit (`hostinza` theme) + Contact Form 7 + All in One SEO v4.8.2.
- **Total Discovered Internal URLs:** **68**
  - **48** unique content pages (Home, About, Contact, 3 Product Line hubs, 19 linked module pages, 5 orphaned sitemap-only module pages, Brochures, Blog index + 4 posts + 3 author/category archives, Events index + 9 event pages, 3 footer legal pages, 2 sitemap-only mobile app privacy policies).
  - **5** duplicate/redirecting internal link variants (`/Animal-Health`, `/Artificial-Insemination`, `/accounting`, `/b2b-order-management`, `/blog`).
  - **9** leaked WordPress plugin/theme/template junk URLs indexed in `sitemap.xml` (including `/whmcs-bridge/`, which loads live scripts/forms from an external third-party domain `ataurr.com` and Stripe JS, and `/mega_menu/products/`, which links to a broken staging server `dev.vasista.in`).
  - *(Note: 6 crawl entries were redirect aliases/duplicates of canonical trailing-slash pages, accounted for in the 68 total.)*
- **Critical Live Defects Found:**
  1. **Broken Form Shortcodes on 9 Key Pages:** `/about-vasista/`, `/procurement-management/`, `/dairy-plant-management/`, and `/sales-and-distribution-management/` render literal `[wpforms id="5955"]` and `[wpforms id="6029"]` as plain text; 5 orphaned product pages render `"Error: Contact form not found."`
  2. **Unedited Placeholders & AI Prompt Leaks:** `/member-of-ifcci/` contains `[Your Company Name]`; `/refund-cancellation-return-shipping-policy/` contains `–Company Name–`, blank day counts (`"within days"`, `"within working days"`), missing company subjects, and an unedited `"OR"` template clause; `/blog/unlocking-business-success-...` begins with raw ChatGPT text `"Sure, here are 15 critical capabilities..."`.
  3. **Negative Customer Quote in Live Testimonials:** The `BRAC Dairy and Food Enterprise` testimonial on the homepage states: *"In our case, we faced few challenges like offsite/remote implementation support, lack of development and release schedule etc."*
  4. **Miswired Event Cards & Dead Webinar CTA:** 4 of the 10 cards on `/events/` link to the wrong event page (`World Food India -2024` links to `/member-of-ifcci/`; text titles for `International Women's Day 2024`, `IDA Conference 2024`, and `DEET Job Fair in 2024` all link to `/world-environment-day/`). `/international-womens-day/` still has an active `REGISTER NOW` button pointing to an expired Zoom webinar (**HTTP 404**).
  5. **Systemic SEO & Accessibility Gaps:** **0 of 68** pages have an `og:image`; **19** real pages have missing or empty `<h1>` tags; meta descriptions are auto-scraped from body text (concatenating `"Schedule a demo"` mid-sentence); **131+** images have empty or missing `alt` attributes; media includes a **30.7 MB** self-hosted MP4, **24.8 MB** & **17.7 MB** PDFs, and **4.3–4.8 MB** JPEGs.

---

## 2. Complete URL, Content & SEO Meta Tag Inventory

> [!IMPORTANT]
> **Systemic SEO Note (applies to every URL below):**
> - `<html lang="en-US">` is set across all pages.
> - **`og:image` is `(MISSING)` on 100% of pages**, even though `twitter:card` is set to `summary_large_image`.
> - Unless noted otherwise, `robots` meta is `max-image-preview:large` and `canonical` is self-referencing (`https://vasista.in/<slug>/`).

### 2.1 Core Pages

| URL | Status | `<title>` | `<meta name="description">` | `H1` Count & Text | Content Summary | Forms | Images |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `/` | 200 | `Vasista Enterprise Solutions Pvt Ltd` | `Get end-to-end visibility on your dairy supply chain, establish better farmer connections and produce superior quality products.` *(Note: `og:title` is just `Vasista ›`)* | **1:** `Transforming the way dairy management works` | Hero + Schedule a Demo CTA, 28 client logos, IDA Conference 2024 callout, Most-Loved Products (Daily Orders & Milkosoft), 3 ERP pillars (Procurement, Plant Operations, Sales & Distribution), 8 Growth Metrics, 5 Customer Testimonials, 14-day trial CTA, Newsletter + Footer. | 1 (CF7 `#7135` Newsletter) | 76 |
| `/about-vasista/` | 200 | `Vasista › About Vasista` | Auto-scraped (363 chars): `"About Vasista We are VasistaBringing Milk Revolution to your Table... Schedule a demo Mission..."` | **1:** `About Vasista` | Hero, Mission, Vision, Company Overview (70+ team, 10+ yrs, >1 Crore litres/day), 3 pillars (*We Focus on Everything*, *We are Easy to Use*, *A Tech Dedicated Company*), Disruptive Innovation section + 30.7 MB lightbox video (`about-us.mp4`), 6-bullet *Why You Should Get In Business With Vasista* + awards graphic (`awards.png`). | **0** *(2 broken `[wpforms]` shortcodes)* | 30 |
| `/contact/` | 200 | `Vasista › Contact` | Auto-scraped (345 chars): `"Contact With Us The Future of Your Dairy is Just a Call Away Our in-house ERP Milkosoft..."` | **0 (Missing `H1`)** *(Uses `H2: Contact With Us`)* | Contact form + *"The Future of Your Dairy is Just a Call Away"* Milkosoft pitch + 3 cards: *Send Mail* (`info@vasista.in`), *Make a Call* (`+91 9513252633`), *Find us* (Madhapur, Hyderabad address). Includes Capterra tracking pixel. | 1 (CF7 `#7131` Contact) | 28 |

### 2.2 Product Line 1: Procurement (`Daily P & I`) — Hub + 5 Linked + 4 Orphaned Pages

| URL | Status / Redirect | `<title>` | Meta Description Issue | `H1` | Content & Case Study Summary | Forms | Images |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `/procurement-management/` | 200 | `Vasista › Procurement Management` | Auto-scraped (342 chars, includes `"Schedule a demo"`) | `Procurement Management Software for Your Business` | End-to-end milk procurement overview, 4 differentiators (farmer Fat/SNF & billing, chilling center visibility, tanker weight/temp, anti-fraud), 5 feature cards, **DKMUL Case Study** (124 BMCUs, 3–5 lakh L/day). | **0** *(2 broken `[wpforms]` shortcodes)* | 30 |
| `/milk-billing-invoice-generation/` | 200 | `Vasista › Milk Billing/Invoice Generation` | Auto-scraped (348 chars) | `Milk Billing/Invoice Generation` | Farmer & collection center invoicing, multi-dairy milk submissions, input services deductions, **DKMUL Milk Billing Case Study** (one-click consolidated billing). | 2 (`#7131` + `#7135`) | 28 |
| `/animal-health/` *(Menu links to `/Animal-Health` -> 301 `/Animal-Health/`)* | 200 *(dup URL case)* | `Vasista › Animal Health` | Auto-scraped; typo `"independent on animals"` | `Animal Health` | Cattle care, photo-based remote vet consultation via Farmer Management module, vet visit booking, **DKMUL Case Study** (generic BMCU copy). | 2 (`#7131` + `#7135`) | 28 |
| `/artificial-insemination/` *(Menu links to `/Artificial-Insemination` -> 301 `/Artificial-Insemination/`)* | 200 *(dup URL case)* | `Vasista › Artificial Insemination` | Auto-scraped; truncated sentence `"successful in maintaining"` | `Artificial Insemination` | Challenges of natural mating, disease-free AI & genetics, semen movement tracking & timing suggestions, **DKMUL AI Case Study** (16 camp offices, 26 vets, automated AI worker/farmer incentives). | 2 (`#7131` + `#7135`) | 28 |
| `/bmcu-management/` | 200 | `Vasista › BMCU Management` | Auto-scraped (372 chars) | `BMCU Management` | Village collection to BMCU (2,500–10,000 L), multi-queue weighing/testing IoT capture, immutable audit trail against adulteration, **DKMUL Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/tanker-receipts/` | 200 | `Vasista › Tanker Receipts` | Auto-scraped (360 chars) | `Tanker Receipts` | Insulated tankers (5,000–15,000 L), transporter fitness/insurance controls, weighbridge & lab integration (Fat, SNF, MBRT, acidity, CLR, COB, OT, Sediment), seal checks, GPS route & diesel payout automation, **DKMUL Case Study**. | 2 (`#7131` + `#7135`) | 29 |
| `/daily-pi/` *(Sitemap-only / Orphaned)* | 200 | `Vasista › Daily P&I` | Auto-scraped (346 chars) | `Daily P&I` | Daily P&I mobile app + web dashboard for raw milk collection, automated Fat/SNF capture, instant farmer bill generation, cow vs buffalo datasets, **DKMUL Case Study**. | 1 (`#7131`) + *"Error: Contact form not found."* | 28 |
| `/farmer-management/` *(Sitemap-only / Orphaned)* | 200 | `Vasista › Farmer Management` | Auto-scraped; typo `"income aspect of your income"` | `The Complete Farmer Management Solution for your Dairy Business` | Hub page for Farmer Management mobile app linking to Animal Identification, Ration Balancing, Animal Health, Artificial Insemination, and Milk Billing + **DKMUL Case Study**. | 1 (`#7131`) + *"Error: Contact form not found."* | 31 |
| `/animal-identification/` *(Sitemap-only / Orphaned)* | 200 | `Vasista › Animal Identification` | Auto-scraped (342 chars) | `Animal Identification` | Cattle count, health, age, pregnancy, market value dashboard, bank & insurer loan/claim verification, **DKMUL Case Study**. | 1 (`#7131`) + *"Error: Contact form not found."* | 28 |
| `/ration-balancing/` *(Sitemap-only / Orphaned)* | 200 | `Vasista › Ration Balancing` | Auto-scraped; truncated `"India is a vast country"` & `"Cattles"` | `Ration Balancing` | Regional cattle feed nutrition uniformity, grass/concentrate diet charts by weight/age/lactation, vendor concentrate price comparison & credit deduction, **DKMUL Case Study**. | 1 (`#7131`) + *"Error: Contact form not found."* | 28 |

### 2.3 Product Line 2: Plant Operations (`Milkosoft`) — Hub + 6 Linked Pages

| URL | Status / Redirect | `<title>` | Meta Description Issue | `H1` | Content & Case Study Summary | Forms | Images |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `/dairy-plant-management/` | 200 | `Vasista › Dairy Plant Management` | Auto-scraped (354 chars) | `Dairy Plant Management Solution for your Business` | End-to-end dairy plant ERP overview (production, HR, accounting, plant & field assets, stores/purchases), 6 module cards, **BRAC Dairy Case Study** (ISO 22000, 140k -> 250k L/day, 101 chilling centres, 50,000+ farmers, 1,500 staff). | **0** *(2 broken `[wpforms]` shortcodes)* | 34 |
| `/production-module/` | 200 | `Vasista › Production Module` | Auto-scraped (402 chars) | `Production Operations` | Lean/flush seasonal milk-to-powder conversion, availability-based & recipe-based BOM material balancing, Fat/SNF inward-outward tracking, FGS inventory, integrated QA & audit trail, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 29 |
| `/stores-and-purchases/` | 200 | `Vasista › Stores and Purchases` | Auto-scraped (342 chars) | `Stores and Purchases` | Purchase order/budget dashboard, tracking 2,500+ non-milk SKUs (packaging, cartons, labels), GST & FSSAI compliance, vendor comparison, ageing/expiry stock alerts, tender/enquiry workflows, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 29 |
| `/fixed-asset-management/` *(Menu label: `Dairy Engineering`)* | 200 | `Vasista › Fixed Asset Management` | Copy-paste error: `"Crates management is an important aspect..."` + `"plant emissaries"` | `Fixed Asset Management` | Lifecycle tracking of plant machinery, vehicles, buildings, spare parts, breakdown engineering tickets, insurance & AMC contracts, IT Act / Companies Act depreciation, meter/oil/electricity logsheets, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 29 |
| `/asset-management/` *(Menu label: `Field Asset Management`)* | 200 | `Vasista › Asset Management` | Copy-paste error: `"Knowing which market area you have a larger or smaller share..."` | `Asset Management` | Tracking refrigerators, coolers, and storage crates issued to retailers/vendors, health/maintenance status, vendor payment dues, transfers & scrapping, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/hr/` | 200 | `Vasista › HR` | Auto-scraped; truncated `"With Milkosoft’s HR module"` | `HR` | Employee records, CSV import, biometric attendance integration, automated payroll for permanent/casual/contractual staff, multi-branch workforce, loans/leases, LIC, Form 3 & Form 16, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 29 |
| `/accounting/` *(Menu links to `/accounting` -> 301)* | 200 | `Vasista › Accounting` | Auto-scraped; typo `"perculates"` | `Accounting` | High-volume farmer & distributor ledgers, loan installments, TDS, GST exemptions, live e-Invoice & e-Waybill portal integration, credit risk controls, budget workflows, multi-plant inter-unit reconciliations, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |

### 2.4 Product Line 3: Sales & Distribution (`Daily Orders`) — Hub + 8 Linked + 1 Orphaned Page

| URL | Status / Redirect | `<title>` | Meta Description Issue | `H1` | Content & Case Study Summary | Forms | Images |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `/sales-and-distribution-management/` | 200 | `Vasista › Sales and Distribution Management` | Auto-scraped (367 chars) | `Sales and Distribution Management Software for Your Dairy Business` | Demand collection, order processing, outbound logistics, multi-platform payments, heat maps, field force automation, 8 feature cards, **BRAC Case Study**. | **0** *(2 broken `[wpforms]` shortcodes)* | 33 |
| `/b2b-order-management/` *(Menu links to `/b2b-order-management` -> 301)* | 200 | `Vasista › B2B Order Management` | Auto-scraped (337 chars) | `B2B Order Management` | Digital distributor/retailer daily shipment ordering, route/crate categorization, real-time sales dip alerts, bank & payment gateway integration, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/d2c-order-management/` | 200 | `Vasista › D2C Order Management` | Auto-scraped (382 chars) | `D2C Order Management` | Dairy-to-Consumer & Retailer-to-Consumer mobile ordering, subscription/frequency indenting, real-time inventory sync, live ETA tracking, UPI & digital payments, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/order-management-and-logistics/` *(Menu label: `Sales Logistics`)* | 200 | `Vasista › Order Management and Logistics` | Auto-scraped; typo `"on figure tips now"` | `Order Management and Logistics` | Nighttime dispatch & early-morning delivery planning, multi-unit demand prediction, cold-chain urgency, automated route optimization, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 29 |
| `/field-force-automation/` | 200 | `Vasista › Field Force Automation` | Auto-scraped (354 chars) | `Field Force Automation` | On-ground sales team beat plans, GPS & photo outlet check-ins, stock indents, manufacturing/expiry capture, bank & GST portal integration, commissions/TDS/returns, vendor digital signature, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/sales-heat-maps/` | 200 | `Vasista › Sales Heat Maps` | Auto-scraped; truncated `"can be"` | `Sales Heat Maps` | Municipal household demographic mapping, red/green/orange market-share heat maps, area/route/region revenue & seasonal analytics, competitor comparison, distributor capacity sizing, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 29 |
| `/crates-management/` | 200 | `Vasista › Crates Management` | Auto-scraped (349 chars) | `Crates Management` | Mobile crate scanning per consignment, return reconciliation, preventing lost/tampered crates, packet-mix dispatch verification, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/vehicle-tracking/` | 200 | `Vasista › Vehicle Tracking` | Auto-scraped (356 chars) | `Vehicle Tracking` | Real-time GPS delivery van tracking, detour/stoppage alerts, plant arrival loading notifications, breakdown/replacement dispatch, diesel/distance transporter contracts, live consumer ETA, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/distributor-management-system/` | 200 | `Vasista › Distributor Management System` | Auto-scraped (345 chars) | `Distributor / Dealer Management System` | Dealer/retailer/sales-exec hierarchy, *Market Work* route execution, selfie-based new outlet onboarding (auto geo/PIN capture), *Market Summary* analytics, **BRAC Case Study**. | 2 (`#7131` + `#7135`) | 28 |
| `/van-sales/` *(Sitemap-only / Orphaned)* | 200 | `Vasista › Van Sales` | Auto-scraped; typo `"milking vans"` | `Van Sales` | Twice-daily van sales to shops & direct consumers, centralized receipt listing, preventing unrecorded inflated cash sales & dispatch mismatches, **BRAC Case Study**. | 1 (`#7131`) + *"Error: Contact form not found."* | 28 |

### 2.5 Resources: Brochures, Blog & Events

| URL | Status | `<title>` | `<meta name="description">` | `H1` | Content Summary | Forms / Embeds | Images |
| :--- | :---: | :--- | :--- | :--- | :--- | :---: | :---: |
| `/brochures/` | 200 | `Vasista › Brochures` | Auto-scraped (398 chars, includes hashtags) | **0 (Missing)** | 4 downloadable PDF cards: *Vasista 10 Years Anniversary Booklet* (24.8 MB), *Distributor Management System (DMS)* (2.69 MB), *Inventory Management Module* (2.70 MB), *Marketing & Sales* (2.73 MB). | 0 | 24 |
| `/blog/` *(Menu links to `/blog` -> 301)* | 200 | `Vasista › Blog` | `Innovation through high quality research` *(OG desc missing)* | **1 (Empty `<h1></h1>`)** | Lists 4 blog articles with excerpts + search widget (`xs-serach`). | 1 (WP Search) | 28 |
| `/blog/scaling/` | 200 | `Vasista › Scaling` | Auto-scraped (342 chars) | **0 (Missing)** | Sep 11, 2023 by Krishna Varma — Engineering deep-dive on scaling Daily Orders, Daily PI & Daily Farm Pro (ORM schema partitioning, AWS Lambda, S3, removing ActiveMQ cache bottleneck, Athena + QuickSight, Akamai + AWS). | 0 | 26 |
| `/blog/unlocking-business-success-with-critical-capabilities-for-supply-chain-planning-solutions/` | 200 | `Vasista › Unlocking Business Success...` (99 chars) | Clean 322-char summary | **0 (Missing)** | May 10, 2023 by Harika Pidikiti — 15 Gartner Supply Chain Planning capabilities (**contains leaked ChatGPT prompt intro** & merged bullet #9/#10). | 0 | 26 |
| `/blog/dailyorders/` | 200 | `Vasista › Daily Orders` | Clean 156-char summary | **1 (Empty `<h1></h1>`)** | Jul 18, 2022 by Krishna Varma — Origin of Daily Orders (renamed from Suprabhat), B2B2C multi-tenant graph, RBI-audited native UPI SDK, field force, night logistics, 1M+ requests/day & 50K+ orders/day. | 0 | 27 |
| `/blog/dairy-cloud-erp/` | 200 | `Vasista › Dairy Cloud ERP` | Clean 125-char summary | **1 (Empty `<h1></h1>`)** | Jul 7, 2022 by Krishna Varma — Founding story (2011 with co-founder Hari Varma on Apache OFBiz), pivoting from SME to first state dairy replacing FoxPro, birth of Milkosoft, biometric HR & Android ordering app. | 0 | 26 |
| `/blog/category/blog/` | 200 | `Blog › Vasista` | **(MISSING)** | **0 (Missing)** | Duplicate listing of all 4 blog posts. | 1 (WP Search) | 28 |
| `/author/vasista/` | 200 | `Krishna Varma › Vasista` | Author bio + LinkedIn URL (`kvvarma`) | **0 (Missing)** | Lists Krishna Varma's 3 posts. | 1 (WP Search) | 27 |
| `/author/harika-pidikiti/` | 200 | `Harika Pidikiti › Vasista` | **(MISSING)** | **0 (Missing)** | Lists Harika Pidikiti's 1 post. | 1 (WP Search) | 25 |
| `/events/` | 200 | `Vasista › Events` | Concatenated list of 10 event titles | **0 (Missing)** | Grid of 10 event cards (2023–2024). **4 cards have miswired links.** | 0 | 34 |
| `/member-of-ifcci/` | 200 | `Vasista › member-of-ifcci` *(raw slug!)* | Auto-scraped with emojis | **0 (Missing)** | Jun 6, 2024 — Vasista joins Indo-French Chamber of Commerce & Industry (IFCCI). **Contains unedited `[Your Company Name]`.** | 0 | 27 |
| `/world-milk-day-2024/` | 200 | `Vasista › World Milk Day 2024` | Auto-scraped with emojis | **0 (Missing)** | Jun 1, 2024 — Celebration with Common School Association & Heritage; 14 photos + 1 PDF (`A-Day-in-Local-Dairy-Farm.pdf`) + 1 raw `.odt` file (`Story-of-Milk-Day-celebrations-.odt`). | 0 | 38 |
| `/ida-conference-2024/` | 200 | `Vasista › IDA Conference 2024` | Auto-scraped (342 chars) | **0 (Missing)** | Mar 4, 2024 — Golden Jubilee Dairy Industry Conference presentation + embedded Visme slide deck (`vdngzjrz-vasista-lt-gt-dic`) + 3 photos. | Visme JS embed | 28 |
| `/international-womens-day-2024/` | 200 | `Vasista › international women’s day 2024` *(lowercase)* | Auto-scraped; says `Date: March 8, 2023` | **0 (Missing)** | Women's Day 2024 team lunch recap (with Heritage & KITE guests), 4 photos, 17.7 MB *Best of Her Brochure* PDF. | 0 | 28 |
| `/deet-job-fair-in-2024/` | 200 | `Vasista › DEET Job Fair in 2024` | Auto-scraped (349 chars) | **0 (Missing)** | Feb 29, 2024 — Recruiting at Sai Sudheer Degree & PG College, ECIL (4.76 MB banner image). | 0 | 25 |
| `/vasista-10th-anniversary/` | 200 | `Vasista › vasista-10th-anniversary` *(raw slug!)* | Auto-scraped (357 chars) | **0 (Missing)** | Aug 14, 2023 — Co-founder Hari Varma's 10th-anniversary address covering 4 growth quadrants (Technology, Domain, Commercials, Markets). | 0 | 26 |
| `/world-milk-day/` | 200 | `Vasista › World Milk Day` | Auto-scraped (349 chars) | **0 (Missing)** | Jun 1, 2023 — Tribute to farmers & dairy supply chain workers (4.74 MB banner image). | 0 | 37 |
| `/world-environment-day/` | 200 | `Vasista › World Environment Day` | Auto-scraped tree metadata | **0 (Missing)** | 2023 Plantation Drive — Two duplicated cards (`Hari Varma's tree` & `tree 2`, both Tree ID `2995404`, Guava, planted Nov 16, 2022 at Project Hasiru Sankalpa) + 2 duplicate Google Maps iframes + broken `placeholder.png` + empty social links. | 2 Google Maps iframes | 26 |
| `/international-womens-day/` | 200 | `Vasista › International Women’s Day` | Auto-scraped webinar invite | **0 (Missing)** | Mar 15, 2023 Webinar invite (*Sector Specific Platform for the Dairy Industry and Fintech Driven Growth*) with 6 speakers & **dead Zoom registration link (404)**. | 0 | 30 |

### 2.6 Policy & Legal Pages (3 Footer-Linked + 2 Sitemap-Only App Policies)

| URL | Status | `<title>` | Last Updated on Page | `H1` Count | Audit Notes |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `/general-terms-and-conditions/` | 200 | `Vasista › General terms and conditions` | Effective Nov 19, 2018; Updated **Dec 30, 2021** | **0 (Missing)** | 21-section Terms of Use & Privacy Policy written for legacy product name **`Suprabhat` / `Suprabhatapp`**; includes mobile app Location/Storage/Phone permission disclosures; duplicated line in Section 7. |
| `/payments-terms-and-conditions/` | 200 | `Vasista › Payments terms and conditions` | Effective Nov 19, 2018; Updated **Dec 30, 2021** | **0 (Missing)** | Nearly identical text to General T&C (also references **`Suprabhat`**); contains leaked HTML fragment `Vasista Privacy Policya>;` and broken word split `an` / `d f.` in Section 5. |
| `/refund-cancellation-return-shipping-policy/` | 200 | `Vasista › Refund , Cancellation, Return, Shipping Policy` *(extra space before comma)* | Effective & Updated **Mar 8, 2023** | **0 (Missing)** | **Unfinished e-commerce template:** blank return/refund day numbers, missing company subject nouns, literal `"OR"` between two template clauses, literal `–Company Name–` placeholder, empty `"Contact Us:-"`. |
| `/dailyfarmpro-privacy-policy/` *(Sitemap-only)* | 200 | `Vasista › dailyfarmpro-privacy-policy` *(raw slug)* | **Nov 4, 2023** | **7 `H1` tags** | App store privacy policy for `DailyFarmPro` mobile app (contact: `dailyordersapp@vasista.in`). Must keep URL live for app store compliance. |
| `/dailybiz-privacy-policy/` *(Sitemap-only)* | 200 | `Vasista › dailybiz-privacy-policy` *(raw slug)* | **Jun 19, 2023** | **7 `H1` tags** | App store privacy policy for `DailyBiz` mobile app (contact: `dailybiz@vasista.in`). Contains UTF-8 mojibake (`ï¿½`). Must keep URL live for app store compliance. |

### 2.7 Leaked WordPress / Plugin / Theme Junk URLs in `sitemap.xml` (To Remove / De-index)

| URL | Status | `robots` Meta | Why It Is Problematic |
| :--- | :---: | :---: | :--- |
| `/whmcs-bridge/` | 200 | `max-image-preview:large` *(INDEXABLE!)* | Leftover WHMCS Bridge plugin page rendering `H1: My Blog`, `H2: 404`, **15 links & a search form pointing to external domain `https://ataurr.com/`**, plus external scripts from `ataurr.com`, `cdn.weglot.com`, and `js.stripe.com/v3/`. |
| `/mega_menu/` | 200 | `max-image-preview:large` *(INDEXABLE!)* | Leftover `hostinza` theme archive displaying fake US address **`759 Pinewood Avenue, Marquette, Michigan`** and fake EN/VI/FR/DE flag language switcher. |
| `/mega_menu/products/` | 200 | `max-image-preview:large` *(INDEXABLE!)* | Old mega-menu post linking 4 cards to dead staging URLs **`https://dev.vasista.in/...`** (broken SSL certificate). |
| `/?elementskit_template=header` | 200 | `noindex,nofollow` | Raw ElementsKit header fragment exposed in `sitemap.xml`. |
| `/?elementskit_template=footer` | 200 | `noindex,nofollow` | Raw ElementsKit footer fragment exposed in `sitemap.xml`. |
| `/elementskit-content/dynamic-content-megamenu-menuitem17/` | 200 | `noindex,nofollow` | Raw ElementsKit mega-menu fragment exposed in `sitemap.xml`. |
| `/elementskit-content/dynamic-content-megamenu-menuitem6249/` | 200 | `noindex,nofollow` | Raw ElementsKit fragment (`International Women's Day`, `World Milk Day` linking to `#`). |
| `/elementskit-content/dynamic-content-megamenu-menuitem2641/` | 200 | `noindex,nofollow` | Empty ElementsKit fragment exposed in `sitemap.xml`. |
| `/elementskit-content/dynamic-content-megamenu-menuitem/` | 200 | `noindex,nofollow` | Empty ElementsKit fragment exposed in `sitemap.xml`. |

---

## 3. Verified Facts, Metrics, Logos & Testimonials Baseline (Zero Invention)

### 3.1 Brand Identity & Colours from Existing Logo
- **Live Header/Footer PNG (`vasista-logo-with-anniversary-14.png`):** White wordmark + orange checkmark circle + 2023 `"Celebrating 10 Years of Excellence"` badge (`alt=""`).
- **Clean Official Vector Logo on Server (`VasistaLogo-04.svg`):** Crisp SVG wordmark + signature orange checkmark badge without the outdated 10-year stamp.
- **Extracted Logo Hex Palette:**
  - **Brand Orange:** `#F47521` / `#F47522` (with soft warm gradient stop `#F0B690` / `#FCC39B`)
  - **Brand Charcoal / Slate:** `#303030` and `#666666` / `#878787`
  - **Surface White:** `#FFFFFF`
  - *(WCAG AA Note for Step 2: Pure `#F47521` with white text has a ~2.95:1 contrast ratio, which fails WCAG AA 4.5:1 for normal text. In Step 2 we will pair `#F47521` accents with a darkened accessible brand orange `#C2410C` [5.18:1 with white] or dark charcoal `#1E293B` buttons/text so every interactive element passes WCAG AA strictly.)*

### 3.2 All 8 Current Homepage Metrics (Select 4 for Redesigned Homepage)
1. **`11M+`** — Litres Milk Processed Daily *(Recommended #1 — corrected label: "Litres of Milk Processed Daily")*
2. **`Rs. 55+ Cr`** — Value Transaction Daily *(Recommended #2 — corrected label: "Daily Transaction Value")*
3. **`100K+`** — Order Processed Daily *(Recommended #3 — corrected label: "Orders Processed Daily")*
4. **`100+`** — Successful Integration *(Recommended #4 — corrected label: "Successful Integrations")*
5. `25K+` — SKU Managed *(corrected: "SKUs Managed")*
6. `100K+` — App Downloads
7. `25K+` — Daily Active Users
8. `2M+` — Request Handled Daily *(corrected: "Requests Handled Daily")*
*(Additional verified facts from `/about-vasista/`: **70+** team members, **10+ years** of dairy domain experience, **1+ Crore** litres of milk processed daily.)*

### 3.3 All 28 Client Logos on Current Homepage
All 28 client logo files return HTTP 200 (currently rendered in a Swiper carousel without `width`/`height` and with raw filename `alt` tags):
- Named/identifiable files: `Client-logos-HeriatgeHFL-.png` (Heritage Foods), `logo3-150x80.png` (Aavin), `Client-logosnan-.png` (KMF Nandini), `itc-logo.png` (ITC), `Client-logos-nutrivet-.png` (Nutrivet), `Client-logos-cav-.png` (CavinKare), `NDS-Logo-1.png` (NDS), `MV-show-care-logo-08.png`, `Sudha-patna-logo-01-3.png` (Sudha Dairy Patna).
- Numbered client logo files (19): `logo1-150x80.png`, `Client-logos-15.jpg`, `Client-logos-11.jpg`, `Client-logos-08.jpg`, `Client-logos-04.jpg`, `Client-logos-03.jpg`, `Client-logosn4-.png`, `Client-logosN3-.png`, `Client-logos-.png`, `client-logos-02.jpg`, `client-logos-01.jpg`, `client-logos-01-2.png`, `client-logos-02-2.png`, `client-logos-04-2.png`, `client-logos-05-2.png`, `client-logos-06-2.png`, `client-logos-07-2.png`, `28.png`, `29.png`.

### 3.4 All 5 Current Homepage Testimonials

> [!WARNING]
> **Flagged Testimonial (#5 — BRAC Dairy):** The fifth quote currently live on `vasista.in` contains direct customer criticism (*"In our case, we faced few challenges like offsite/remote implementation support, lack of development and release schedule etc."*). For the redesigned homepage's **2–3 testimonials**, I strongly recommend featuring **#1 (KMF Nandini)**, **#2 (Sunrise Dairy)**, and **#3 (Anuradha Inamdar)**.

1. **KMF (Nandini)** — *Milkosoft User* (Mother Dairy, Yelahanka — a unit of Karnataka Milk Federation): Praises Vasista's deep dairy domain expertise in automating and integrating end-to-end operations, achieving stakeholder transparency, reducing costs, and strengthening market leadership. *(Recommended)*
2. **Sunrise Dairy** — *Ramana, Managing Director*: Praises Vasista group (and specifically Ms. Mounika Samunuri) for the successful implementation and support of the online procurement application. *(Recommended)*
3. **Anuradha Inamdar** — *Mobile App User* (Sid's Farm subscriber): Praises effortless daily/weekly subscription edits in a few clicks and on-time delivery without phone calls. *(Recommended)*
4. **Nandyala Sai Krishna** — *Mobile App User*: *"Best featured app for the dairy industry that is easy to use and very helpful..."*
5. **BRAC Dairy and Food Enterprise** — *Milkosoft User*: Praises capability to adapt complex business scenarios, **but critiques offsite/remote support and lack of release schedule**. *(Flagged — recommend omitting from homepage)*

---

## 4. Images, Videos & Downloadable Documents Audit

- **249 Unique Images Crawled (0 broken HTTP URLs, 1 placeholder image):**
  - **Missing/Empty Alt Text:** **17** global mega-menu icons + Capterra pixel have **no `alt` attribute at all**; **114+** product UI screenshots, event photos, author avatars, and the sitewide header/footer Vasista logo have empty `alt=""`; **35+** client logos and metric icons use raw filenames as alt text (e.g., `1.Value-Transacted-Monthly.png`, `Client-logos-HeriatgeHFL-`, `28`).
  - **Missing Explicit Dimensions (`width` / `height`):** All 28 client logos and 40+ icons lack `width`/`height` attributes, contributing to Cumulative Layout Shift (CLS).
  - **Broken Visual Asset:** `/world-environment-day/` renders Elementor's fallback `wp-content/plugins/elementor/assets/images/placeholder.png`.
  - **Heavy Unoptimized Images (>500 KB):**
    - `DEET-Job-Fair-in-2024-02.jpg` — **4.76 MB**
    - `Milk-day-banner-03.jpg` — **4.74 MB**
    - `DIC-Conference-page-banner-01.jpg` — **4.38 MB**
    - `World-Milk-Day-Banner-website-01.png` — **3.54 MB**
    - `Anniversary-SM-banner.png` — **960 KB**
    - `Events-images-02.png` — **690 KB**
    - `main-Procurement.png` — **543 KB**, `1-Analytics-1024x600.png` — **543 KB**, `vasista-thumbnail.png` — **529 KB**
- **1 Self-Hosted Video:**
  - `https://vasista.in/wp-content/uploads/2022/01/about-us.mp4` on `/about-vasista/` — **30.7 MB** MP4 loaded via Elementor lightbox.
- **7 Downloadable Documents (All HTTP 200):**
  1. `Vasista-10th-year-anniversary-booklet-final.pdf` (`/brochures/`) — **24.77 MB** PDF
  2. `Distributor-Management-System-DMS.pdf` (`/brochures/`) — **2.69 MB** PDF
  3. `Inventory-Management-Module.pdf` (`/brochures/`) — **2.70 MB** PDF
  4. `Marketing-Sales.pdf` (`/brochures/`) — **2.73 MB** PDF
  5. `Womens-Day-Brochure-final.pdf` (`/international-womens-day-2024/`) — **17.69 MB** PDF
  6. `A-Day-in-Local-Dairy-Farm.pdf` (`/world-milk-day-2024/`) — **332 KB** PDF
  7. `Story-of-Milk-Day-celebrations-.odt` (`/world-milk-day-2024/`) — **485 KB** LibreOffice `.odt` file *(should be converted to PDF or web copy so users don't need LibreOffice to open it)*.

---

## 5. Forms & Backend Integrations Inventory

Every form and third-party integration currently on `vasista.in` that requires a backend or external service in the new static Astro site:

| # | Form / Integration | Current Implementation | Fields & Validation | Pages Present / Broken | Static Site Requirement (Step 2) |
| :-: | :--- | :--- | :--- | :--- | :--- |
| **1** | **Contact / Schedule a Demo Form** | WordPress Contact Form 7 (`_wpcf7 = 7131`, `POST` to page URL + WP REST API) | `Name *` (`text-250`, req), `Email *` (`your-email`, email, req), `Mobile Number *` (`tel-513`, 10-digit tel, req), `Website` (`url-844`, opt), `Comment or Message` (`text-688`, opt) | Working on `/contact/` & 22 module pages. **Broken (`[wpforms id="5955"]`)** on About & all 3 Product Line hub pages! *(Note: All "Schedule a Demo" CTAs currently just link to `/contact/`.)* | Needs a form-handling backend endpoint (e.g. serverless webhook / Formspree / Web3Forms / CRM API) delivering leads to `info@vasista.in`. |
| **2** | **Newsletter Subscription Form** (*"Get the latest update on Dairy Management"*) | WordPress Contact Form 7 (`_wpcf7 = 7135`) | `Email *` (`your-email`, email, req) + `Subscribe` submit button | Working on `/` & 17 module pages. **Broken (`[wpforms id="6029"]`)** on About & 3 hubs; **Broken (`"Error: Contact form not found."`)** on 5 orphaned module pages. | Needs an email-marketing / newsletter endpoint (e.g. Mailchimp / Brevo / ConvertKit / webhook), or can be omitted if Vasista doesn't run an active newsletter. |
| **3** | **Blog Search Form** | WordPress PHP GET search (`action="https://vasista.in/"`, `name="s"`, class `xs-serach`) | `Search` (`s`) | `/blog/`, `/blog/category/blog/`, `/author/vasista/`, `/author/harika-pidikiti/` | No backend needed for 4 static posts — can be replaced with instant client-side JS filter or omitted for simplicity. |
| **4** | **Google reCAPTCHA v3** | `google.com/recaptcha/api.js?render=6LfgaSAr...` loaded globally on all 68 pages | Hidden `_wpcf7_recaptcha_response` token | All 68 pages (adds ~300 KB third-party JS overhead even on pages with 0 forms!) | Replace global load with lightweight honeypot + Turnstile/reCAPTCHA loaded **only** on form interaction, verified by the form backend. |
| **5** | **Analytics & Ad Pixels** | Google Analytics 4 (`G-H088CSXBFF`), legacy Universal Analytics (`UA-154559449-2`), Capterra pixel (`vid=2228156` on `/contact/`) | Client-side tracking beacons | GA4 & UA on all 68 pages; Capterra on `/contact/` | Keep GA4 (`G-H088CSXBFF`) & Capterra pixel if still active; **remove dead `UA-154559449-2`**. |
| **6** | **Rich Embeds** | Visme deck (`visme.co/visme-embed.js` on `/ida-conference-2024/`), Google Maps iframe (`15.3147425,76.8424683` on `/world-environment-day/`) | Client-side embeds | 2 event pages | Keep lazy-loaded iframe/link on those two historical event pages (no custom backend required). |

---

## 6. Broken Links, Miswired Links, Typos & Outdated Content

### 6.1 Broken & Miswired Links

| Location | Link Text / Element | Target URL | Defect |
| :--- | :--- | :--- | :--- |
| `/international-womens-day/` | `REGISTER NOW` CTA button | `https://us06web.zoom.us/webinar/register/WN_h69wnXXgSbG6k-js82tEzQ` | **HTTP 404 Not Found** (expired 2023 Zoom webinar). |
| `/events/` | `World Food India -2024` (card image & title) | `https://vasista.in/member-of-ifcci/` | **Miswired link** — points to IFCCI announcement; no World Food India page exists. |
| `/events/` | `International Women’s Day 2024` (card title text) | `https://vasista.in/world-environment-day/` | **Miswired link** — image links to `/international-womens-day-2024/`, but title links to World Environment Day. |
| `/events/` | `IDA Conference 2024` (card title text) | `https://vasista.in/world-environment-day/` | **Miswired link** — image links to `/ida-conference-2024/`, but title links to World Environment Day. |
| `/events/` | `DEET Job Fair in 2024` (card title text) | `https://vasista.in/world-environment-day/` | **Miswired link** — image links to `/deet-job-fair-in-2024/`, but title links to World Environment Day. |
| `/mega_menu/products/` | All 4 product cards | `https://dev.vasista.in/?page_id=1810`, `2395`, `2437`, `/dairy-plant-management/` | **Dead staging links (SSL Hostname Mismatch)**. |
| `/whmcs-bridge/` | 15 nav/shop links + search form | `https://ataurr.com/...` | **Foreign developer site links & scripts** leaked onto live domain. |
| `/world-environment-day/` | `Facebook`, `Twitter`, `Youtube` share links | `href=""` (empty) | **Broken empty anchor links** (`href=""`). |
| Global Header (62 pages) | `Products`, `Documents` top-level nav items | `href="#"` | Non-navigable `#` anchors; mixed-case `/Animal-Health` & `/Artificial-Insemination` and non-slash `/accounting`, `/b2b-order-management`, `/blog` cause extra 301 redirects. |
| `/blog/scaling/`, `/blog/dailyorders/`, `/blog/dairy-cloud-erp/` | *"For the original Medium.com article click Here"* | `https://medium.com/@kvarma/...` (4 URLs) | Returns **HTTP 403** to automated crawlers (Cloudflare bot protection on Medium); also uses non-descriptive `"Here"` anchor text. |
| `/international-womens-day/` | 3 speaker LinkedIn links (`Diksha Nerurkar`, `Padmavathi`, `Anjali Vaidya`) | `https://www.linkedin.com/in/.../?originalSubdomain=in` | LinkedIn returns HTTP 999 to unauthenticated checks and strips `?originalSubdomain=in`; `Diksha-Nerurkar-1a3434` slug appears truncated. |
| Global Footer (58 pages) | App Store & Google Play image links + Footer Logo link | `apps.apple.com/...`, `play.google.com/...`, `vasista.in` | **Empty accessible link names** (clickable links wrapping images with `alt=""` or `app-store-new.png`). |

### 6.2 Spelling, Grammar, Copy-Paste & Placeholder Errors (To Fix & Log in Step 2)

| Location | Current Live Copy | Issue & Proposed Correction |
| :--- | :--- | :--- |
| **Global Footer** (61 pages) | `"Get end-to-end visiblity on your dairy supply chain, establish better farmer connections and product superior quality products."` | Two typos: **`visiblity`** → `visibility`; **`product superior`** → `produce superior`. |
| **Homepage** (`/`) | `"discuss tailore made solutions for your unique daily management problems."` | Two typos: **`tailore made`** → `tailor-made`; **`daily management`** → `dairy management`. |
| **Homepage** (`/`) | `"Value Transaction Daily"`, `"Successful Integration"`, `"SKU Managed"`, `"Request Handled Daily"`, `"Order Processed Daily"`, `"Plant Operation (Milkosoft)"` | Singular/awkward labels → `"Daily Transaction Value"`, `"Successful Integrations"`, `"SKUs Managed"`, `"Requests Handled Daily"`, `"Orders Processed Daily"`, `"Plant Operations (Milkosoft)"`. |
| **Homepage** (`/`) | `"Karnataka Mother Dairy. Yelahanka ... automate Operations ... stakeholders, Vasista's"` | Punctuation/capitalization in KMF quote (period instead of comma after `Mother Dairy`, capital `Operations`, comma splice). |
| **About** (`/about-vasista/`) | `"Share processes and data secure Our solution comes..."`; `"combine all thier processes"`; `"Vasista aims in bringing"` | Missing period + adverb (`"Share processes and data securely. Our solution..."`); **`thier`** → `their`; **`aims in bringing`** → `aims to bring`. |
| **Procurement, Animal Health & Farmer Mgmt** | `"For an industry that is so independent on animals, keeping them healthy is the biggest priority."` | Opposite meaning! **`independent on`** → `dependent on`. |
| **Procurement, AI & Farmer Mgmt** | `"Although still a fairly new concept, Artificial Insemination has been successful in maintaining"` | **Sentence cut off mid-thought** → complete using page context (*"...successful in maintaining cattle health and improving milk yield."*). |
| **8 Procurement Module Pages** | `"Diary company DKMUL had 124 BMCUs..."` | **`Diary`** → `Dairy` (repeated across 8 pages!). |
| **Milk Billing & AI Case Studies** | `"Before Milko soft each BMCU’s maintained manual records and dispatch..."` / `"DkMUL"` / `"how many Medicine are used"` | Standardize **`Milko soft` / `milko soft`** → `Milkosoft`, **`DkMUL`** → `DKMUL`, and fix broken verb tense/pluralization while preserving 100% of facts. |
| **Tanker Receipts** (`/tanker-receipts/`) | `"improves recording keeping capabilities"` / `"It also solves the problem of. With accurate data..."` | **`recording keeping`** → `record-keeping`; **incomplete sentence** `"It also solves the problem of."` → remove orphan fragment or complete from adjacent context (milk mixing reconciliation). |
| **Dairy Plant Mgmt & Fixed Asset Mgmt** | Fixed Asset subtitle: `"Crates management is an important aspect for dairy companies"`; body: `"plant emissaries, furniture, vehicles, building"` | **Wrong copy-pasted subtitle** (from Crates Management) + malapropism **`plant emissaries`** → `plant machinery`, `buildings`. |
| **Dairy Plant Mgmt & Field Asset Mgmt** | Field Asset subtitle: `"Knowing which market area you have a larger or smaller share in, can be immensely powerful"` | **Wrong copy-pasted subtitle** (from Sales Heat Maps) → replace with accurate Field Asset summary from body copy. |
| **Dairy Plant Mgmt, HR & Sales Heat Maps** | Truncated subtitles: `"The Production module enables traditional as well as non-traditional dairy companies"`, `"With Milkosoft’s HR module"`, `"Knowing which market area you have a larger or smaller share in, can be"` | **Truncated mid-sentence subtitles** → complete cleanly from each module's own body text. |
| **Production & Sales Logistics** | `"at figure tips"` / `"on figure tips now"` / `"dispose off"` | **`figure tips`** → `fingertips`; **`dispose off`** → `dispose of`. |
| **Accounting** (`/accounting/`) | `"Generally, this perculates to numerous transactions each day... is no mean task."` / `"updation"` | **`perculates`** → `percolates` (and fix double-verb sentence structure). |
| **Sales & Distribution** | `"Managing losistics, vehicle movement"` | **`losistics`** → `logistics`. |
| **B2B Order Mgmt** | `"The daily order app allows online payments and have partnered"` | Capitalize `Daily Orders app` + **`have`** → `has`. |
| **Van Sales, Ration Balancing, Farmer Mgmt** | `"milking vans"`; `"Intake for Cattles"` / `"feeding cattles"`; `"expenditure and income aspect of your income"` | **`milking vans`** → `milk vans`; **`Cattles`** → `Cattle`; **`aspect of your income`** → `aspects of your dairy farming business`. |
| **Brochures** (`/brochures/`) | `"Vasista 10 Years anniversary Booklet"` / `"It’s decade of success"` / `"10 Years achievements"` | `"Vasista 10-Year Anniversary Booklet"`, `"It’s a decade of success"`, `"10 years of achievements"`. |
| **Contact** (`/contact/`) | `"Contact With Us"` | **`Contact With Us`** → `Contact Us` (and promote to `<h1>`). |
| **Blog — Supply Chain** | `"Sure, here are 15 critical capabilities and use cases..."` + merged bullet #9/#10 (`Quality management... Cost management...`) | Remove leaked ChatGPT conversational prefix and split `Cost management` onto its own bullet (#10 of 15). |
| **Event — IFCCI** (`/member-of-ifcci/`) | `"representing [Your Company Name] at these events"` | Replace **`[Your Company Name]`** → `Vasista`. |
| **Event — World Milk Day 2024** | `"cleaning the flours"`, `"doorset delivery"`, `"icecreams"`, `"Mrs.Renuka Devi"`, mixed past/present tense | **`flours`** → `floors`; **`doorset`** → `doorstep`; **`icecreams`** → `ice creams`; `Mrs. Renuka Devi`. |
| **Event — Women's Day 2024** | `Date: March 8, 2023` (on the 2024 page!) + `"how to a way to save"` | Fix year mismatch (`March 8, 2024`) and grammar (`"ways to save"`). |
| **Event — Women's Day 2023** | `"Lactalis Indai"` | **`Lactalis Indai`** → `Lactalis India`. |
| **Event — World Env Day** | `"Vasista Enterprises Solutions Pvt Ltd"` + duplicated `Tree Id 2995404` card | **`Enterprises`** → `Enterprise`; deduplicate identical second tree card. |
| **Payments T&C** | `"Vasista Privacy Policya>;"` and `"an"` / `"d f."` | Strip leaked HTML `a>;` and fix broken line wrap `and` / `f.`. |
| **DailyBiz Privacy Policy** | `"transferred to ï¿½ and maintained on ï¿½ computers"` | Fix corrupted em-dashes (`—`). |
| **Refund/Shipping Policy** | `"within days"`, `"within working days"`, `"OR"`, `"–Company Name–"`, missing subjects, `"Refund , Cancellation"` | **Flagged for client review** (unfinished template — see Section 6.3 below). |

### 6.3 Outdated Content Flagged (As of December 2026)

1. **10th Anniversary Logo Badge (`2023`):** Sitewide logo `vasista-logo-with-anniversary-14.png` still advertises *"Celebrating 10 Years of Excellence"* (celebrated in August 2023; Vasista is now 13+ years old). *Recommendation: Switch to clean vector `VasistaLogo-04.svg`.*
2. **Homepage "IDA Conference 2024" Promo Block:** Still sits prominently at the top of the homepage right under client logos, promoting a March 2024 conference. *Recommendation: Keep `/ida-conference-2024/` under Resources → Events, and remove the dated 2024 banner from the homepage.*
3. **Stale Footer Copyright Year:** Says `© Copyright 2025 Vasista Enterprise Solutions Pvt Ltd` (current year is `2026`).
4. **Content Freshness Gap:** Most recent blog post is **September 11, 2023** (>3 years old); most recent event is **June 2024** (~2.5 years old).
5. **Active "REGISTER NOW" CTA on 2023 Webinar (`/international-womens-day/`):** Invites visitors to register for a March 15, 2023 Zoom webinar that returns 404. *Recommendation: Convert button to an archive badge ("Past Webinar — March 15, 2023").*
6. **Retired Product Name `"Suprabhat"` in Legal Policies (`2018–2021`):** Both `/general-terms-and-conditions/` and `/payments-terms-and-conditions/` were last updated **December 30, 2021** and govern `"Suprabhat"` / `"Suprabhatapp"`, which Vasista's own July 2022 blog post notes was renamed to **Daily Orders** (note: the Google Play package ID `in.vasista.suprabhat` still uses the legacy identifier).
7. **Unfinished Physical-Goods Refund/Shipping Policy (`March 8, 2023`):** `/refund-cancellation-return-shipping-policy/` contains physical courier & clothing-tag boilerplate (`"returned with all tags attached"`, `"within [blank] days"`, `"–Company Name–"`). Needs legal confirmation from Vasista before altering substantive terms beyond obvious placeholder/spacing cleanup.
8. **Sunset Universal Analytics Script (`UA-154559449-2`):** Google permanently shut down Universal Analytics in July 2024, yet the tracking config still loads on all 68 pages.

---

## 7. Proposed Sitemap & URL Preservation Strategy

### 7.1 Top-Level Navigation & Homepage Structure
Per your brief:
- **Header Menu:** `Products` (clean structured dropdown of the 3 product lines) · `About` · `Resources` (Blog, Brochures, Events) · `Contact` + primary **`Schedule a Demo`** CTA button.
- **Homepage Section Order:**
  1. **Hero** — Clear value proposition + primary `"Schedule a Demo"` CTA
  2. **3 Product Lines** — **Procurement** (*Daily P & I*), **Milkosoft** (*Dairy Plant Operations ERP*), **Daily Orders** (*Sales & Distribution Platform*)
  3. **4 Key Metrics** — Verified numbers from current site
  4. **Client Logos** — Clean static responsive grid (no slider/carousel)
  5. **2–3 Customer Testimonials** — Static cards (KMF Nandini, Sunrise Dairy, Anuradha Inamdar — no slider)
  6. **Contact / Schedule a Demo Section** — Direct inquiry form + Hyderabad office, phone (`+91 9513252633`), and email (`info@vasista.in`)

### 7.2 Visual Sitemap

```mermaid
flowchart TD
    Home["/ (Home)"]
    Home --> Products["Products (Menu + /products/ overview)"]
    Home --> About["/about-vasista/ (About)"]
    Home --> Resources["Resources (Menu + /resources/ hub)"]
    Home --> Contact["/contact/ (Contact & Schedule a Demo)"]
    Home --> Policies["Legal & Policy Pages (Footer)"]

    Products --> P1["/procurement-management/ (Procurement — Daily P & I)"]
    Products --> P2["/dairy-plant-management/ (Plant Operations — Milkosoft)"]
    Products --> P3["/sales-and-distribution-management/ (Sales & Distribution — Daily Orders)"]

    P1 --> P1M["Modules: /milk-billing-invoice-generation/, /animal-health/, /artificial-insemination/, /bmcu-management/, /tanker-receipts/ (+ orphaned: /daily-pi/, /farmer-management/, /animal-identification/, /ration-balancing/)"]
    P2 --> P2M["Modules: /production-module/, /stores-and-purchases/, /fixed-asset-management/, /asset-management/, /hr/, /accounting/"]
    P3 --> P3M["Modules: /b2b-order-management/, /d2c-order-management/, /order-management-and-logistics/, /field-force-automation/, /sales-heat-maps/, /crates-management/, /vehicle-tracking/, /distributor-management-system/ (+ orphaned: /van-sales/)"]

    Resources --> Blog["/blog/ + 4 Blog Articles"]
    Resources --> Brochures["/brochures/ (4 PDF Brochures)"]
    Resources --> Events["/events/ + 9 Event Pages"]

    Policies --> L1["/general-terms-and-conditions/"]
    Policies --> L2["/payments-terms-and-conditions/"]
    Policies --> L3["/refund-cancellation-return-shipping-policy/"]
    Policies --> L4["App Store Policies: /dailyfarmpro-privacy-policy/, /dailybiz-privacy-policy/"]
```

### 7.3 URL Preservation & 301 Redirect Plan (Protecting Search Ranking)

1. **100% Existing Canonical Slug Preservation:** Every existing canonical page URL (`/about-vasista/`, `/contact/`, `/procurement-management/`, `/dairy-plant-management/`, `/sales-and-distribution-management/`, all 24 module slugs, `/brochures/`, `/blog/` + 4 post slugs, `/events/` + 9 event slugs, and all 5 policy slugs) is **kept at its exact existing URL** so zero organic rankings or app-store compliance links break.
2. **New Convenience Hub Routes (Optional/Additive):** Add `/products/` (overview of the 3 product lines) and `/resources/` (unified hub linking to Blog, Brochures, and Events) so clicking top-level `Products` or `Resources` opens a real accessible page instead of `href="#"`.
3. **301 Redirect Rules (`public/_redirects` + `vercel.json` / Astro config):**
   - `/Animal-Health` & `/Animal-Health/` → `301` → `/animal-health/`
   - `/Artificial-Insemination` & `/Artificial-Insemination/` → `301` → `/artificial-insemination/`
   - `/accounting`, `/b2b-order-management`, `/blog` (non-slash) → `301` → trailing-slash canonicals
   - `/blog/category/blog/` → `301` → `/blog/`
   - `/author/vasista/` & `/author/harika-pidikiti/` → `301` → `/blog/` (or keep as static author pages)
   - `/mega_menu/products/` & `/mega_menu/` → `301` → `/products/`
   - `/whmcs-bridge/` & `/elementskit-content/*` → `301` → `/` (or `410 Gone` so Google drops the leaked plugin pages immediately)
   - Legacy `/wp-content/uploads/.../*.pdf` brochure URLs → `301` → local optimized `/downloads/*.pdf` copies so external backlinks to PDFs continue working.

---

## 8. Open Questions for Your Approval Before Step 2 (Build)

1. **4 Homepage Metrics:** Do you approve featuring **`11M+` Litres of Milk Processed Daily**, **`₹55+ Cr` Daily Transaction Value**, **`100K+` Orders Processed Daily**, and **`100+` Successful Integrations** (from the 8 metrics on the live site)?
2. **Homepage Testimonials:** Do you approve featuring **KMF (Nandini)**, **Sunrise Dairy**, and **Anuradha Inamdar** (3 testimonials) and **excluding** the critical BRAC Dairy quote?
3. **5 Orphaned Product Module Pages:** Should we include the 5 unlinked sitemap-only product pages (`/daily-pi/`, `/farmer-management/`, `/animal-identification/`, `/ration-balancing/`, `/van-sales/`) cleanly under their respective product lines (with copy errors fixed), or redirect them via 301 to their parent product hubs?
4. **Legal Policy Placeholders:** On `/refund-cancellation-return-shipping-policy/`, should we keep the legal text verbatim (fixing only spacing/typos) and flag the blank return/refund day numbers for Vasista's legal team, or hide/redirect that page if unused?
5. **Forms in Static Build:** Should we wire the Contact / `"Schedule a Demo"` form (and optional Newsletter form) to a configurable `PUBLIC_FORM_ENDPOINT` environment variable with full client-side validation + accessible status messaging ready for your preferred backend (Formspree / Web3Forms / custom webhook)?
