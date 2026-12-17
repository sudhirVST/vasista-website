export interface CaseStudy {
  client: string;
  headline: string;
  paragraphs: string[];
  metrics?: { value: string; label: string }[];
}

export interface ProductHub {
  slug: string;
  lineId: 'procurement' | 'milkosoft' | 'daily-orders';
  badge: string;
  navName: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  introHeading: string;
  introBody: string;
  benefits: string[];
  caseStudy: CaseStudy;
}

export interface ProductModule {
  slug: string;
  lineId: 'procurement' | 'milkosoft' | 'daily-orders';
  parentSlug: string;
  parentName: string;
  navLabel: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
  caseStudy: CaseStudy;
}

const DKMUL_BMCU_CASE_STUDY: CaseStudy = {
  client: 'DKMUL (Dakshina Kannada Co-operative Milk Producers Union Ltd.)',
  headline: 'Real-time milk collection and inventory visibility across 124 BMCUs',
  paragraphs: [
    'Dairy cooperative DKMUL operated 124 Bulk Milk Collection Units (BMCUs) collecting 3 to 5 lakh litres of milk every day and dispatching it downstream. Maintaining accurate daily records manually across all centers was complex and time-consuming.',
    'After deploying Vasista’s BMCU Management solution, DKMUL gained real-time updates on milk movement and inventory across all 124 BMCUs from a central dashboard, enabling accurate production and utilization planning aligned with market demand.',
  ],
  metrics: [
    { value: '124', label: 'BMCUs Connected Live' },
    { value: '3–5 Lakh L', label: 'Milk Tracked Daily' },
  ],
};

const DKMUL_BILLING_CASE_STUDY: CaseStudy = {
  client: 'DKMUL (Dakshina Kannada Co-operative Milk Producers Union Ltd.)',
  headline: 'One-click consolidated milk billing across all BMCUs and farmer deductions',
  paragraphs: [
    'Previously, each BMCU maintained manual records and sent physical sheets along with the dairy tanker for manual data entry at the plant. The billing team then had to gather farmer deductions manually from input services, Artificial Insemination, and Animal Health sections before generating bills.',
    'With Milkosoft, milk entries and input service records are captured directly at the BMCU level before dispatch. During billing, the system consolidates milk submissions and deductions automatically with a single click—cutting billing turnaround time and improving accuracy.',
  ],
  metrics: [
    { value: '124', label: 'BMCUs Consolidated' },
    { value: '1-Click', label: 'Automated Bill Generation' },
  ],
};

const DKMUL_AI_CASE_STUDY: CaseStudy = {
  client: 'DKMUL (Dakshina Kannada Co-operative Milk Producers Union Ltd.)',
  headline: 'Digitized Artificial Insemination tracking across 16 camp offices and 26 veterinarians',
  paragraphs: [
    'DKMUL coordinates 16 camp offices and 26 veterinarians, tracking villages covered, cattle inseminated, pregnancy test outcomes, medicines used, and female calf births to calculate incentives for AI workers and farmers.',
    'Before Milkosoft, village AI history and semen indents were recorded in physical ledgers and incentives were calculated manually. Milkosoft now automates incentive and recovery calculations directly from digital AI entries and semen indent records.',
  ],
  metrics: [
    { value: '16', label: 'Camp Offices' },
    { value: '26', label: 'Veterinarians Enabled' },
  ],
};

const BRAC_CASE_STUDY: CaseStudy = {
  client: 'BRAC Dairy & Food Project (Bangladesh)',
  headline: 'Scaling automated dairy operations from 140,000 to 250,000 litres per day',
  paragraphs: [
    'BRAC Dairy & Food Project—the first dairy company in Bangladesh to achieve ISO 22000 certification—was processing 140,000 litres of milk per day while facing manual rework and limited real-time operational data.',
    'By implementing Vasista’s cloud ERP Milkosoft, BRAC automated its supply chain, reduced manual rework, and gained real-time reporting across 101 chilling centres, over 50,000 registered farmers, and 1,500 employees—scaling daily processing to 250,000 litres of milk.',
  ],
  metrics: [
    { value: '250,000 L', label: 'Milk Processed Daily' },
    { value: '101', label: 'Chilling Centres' },
    { value: '50,000+', label: 'Registered Farmers' },
    { value: '1,500', label: 'Employees Managed' },
  ],
};

export const PRODUCT_HUBS: ProductHub[] = [
  {
    slug: 'procurement-management',
    lineId: 'procurement',
    badge: 'Daily P & I',
    navName: 'Procurement (Daily P & I)',
    title: 'Procurement Management Software for Your Dairy Business',
    seoTitle: 'Milk Procurement Management Software (Daily P & I) | Vasista',
    seoDescription:
      'End-to-end dairy milk procurement software tracking farmer Fat & SNF records, automated milk billing, cattle health, BMCUs, and tanker receipts in real time.',
    subtitle: 'Maintain milk collection, quality, and farmer billing records easily in one place.',
    heroImage: '/images/products/procurement-main.webp',
    heroImageAlt: 'Vasista Daily P & I milk procurement software interface showing collection and quality analytics',
    introHeading: 'How Vasista’s Procurement Management Software Helps You Stand Out',
    introBody:
      'Vasista offers end-to-end milk procurement software that tracks milk collection and quality data right from the farmer and village collection center to Bulk Milk Collection Units (BMCUs) and plant reception.',
    benefits: [
      'Maintain daily milk collection records as well as Fat and SNF data at the farmer level, generate billing invoices automatically, and clear dues periodically.',
      'Gain real-time visibility into the quantity and quality of milk stored across collection and chilling centers.',
      'Monitor tanker weight and milk transport temperature throughout the transit journey.',
      'Prevent fraudulent activities such as weight tampering, adulteration, and unrecorded mixing across BMCs to protect product quality.',
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },
  {
    slug: 'dairy-plant-management',
    lineId: 'milkosoft',
    badge: 'Milkosoft Cloud ERP',
    navName: 'Plant Operations (Milkosoft)',
    title: 'Dairy Plant Management Solution for Your Business',
    seoTitle: 'Dairy Plant Management Cloud ERP (Milkosoft) | Vasista',
    seoDescription:
      'Manage end-to-end dairy plant operations with Milkosoft Cloud ERP—covering production material balancing, stores and purchases, plant & field assets, HR, and accounting.',
    subtitle: 'Stay on top of your dairy plant operations, production, inventory, HR, accounting, and asset management.',
    heroImage: '/images/products/milkosoft-main.webp',
    heroImageAlt: 'Vasista Milkosoft dairy plant management ERP dashboard displaying operational analytics',
    introHeading: 'How Vasista’s Dairy Plant Management ERP Helps You Stand Out',
    introBody:
      'Milkosoft provides end-to-end cloud ERP management across all dairy plant operations—unifying production, stores and purchases, engineering and field assets, HR, and real-time finance in a single platform.',
    benefits: [
      'Enable traditional and specialty dairies to maintain inward logistics records alongside Fat and SNF material balancing for consistent quality.',
      'Streamline procurement and inventory across 2,500+ materials to prevent stock-out and dead-stock situations.',
      'Manage plant engineering machinery as well as refrigerators, coolers, and crates issued to field retailers and vendors.',
      'Automate biometric attendance, multi-branch payroll, and real-time multi-unit accounting with GST e-Invoice integration.',
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'sales-and-distribution-management',
    lineId: 'daily-orders',
    badge: 'Daily Orders Platform',
    navName: 'Sales & Distribution (Daily Orders)',
    title: 'Sales and Distribution Management Software for Your Dairy Business',
    seoTitle: 'Dairy Sales & Distribution Software (Daily Orders) | Vasista',
    seoDescription:
      'Digitize B2B and D2C dairy orders, outbound night logistics, crate tracking, field force automation, distributor networks, and digital payments with Daily Orders.',
    subtitle:
      'Take control of your entire sales operation—from demand collection and order processing to outbound logistics and digital collections.',
    heroImage: '/images/products/daily-orders-main.webp',
    heroImageAlt: 'Vasista Daily Orders sales and distribution management mobile and web dashboard',
    introHeading: 'How Vasista’s Sales and Distribution Software Helps You Stand Out',
    introBody:
      'Daily Orders is a mobile-first B2B2C trade platform that integrates seamlessly with Milkosoft, SAP, Tally, banking systems, and payment gateways—automating manual sales workflows and giving complete visibility across distributors, retailers, and end consumers.',
    benefits: [
      'Offer distributors, retailers, and consumers a unified mobile platform to place subscription or daily orders and track deliveries.',
      'Track van sales records, returnable crates, customer indents, and live GPS vehicle routes to ensure on-time cold-chain fulfillment.',
      'Stay on top of receivables with real-time ledgers, automated invoicing, credit-limit checks, UPI, and multi-gateway payments.',
      'Analyze household market penetration with interactive sales heat maps and automate field force beat plans and attendance.',
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
];

export const PRODUCT_MODULES: ProductModule[] = [
  // ================= PROCUREMENT (9 MODULES) =================
  {
    slug: 'milk-billing-invoice-generation',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Milk Billing',
    title: 'Milk Billing & Invoice Generation',
    seoTitle: 'Milk Billing & Farmer Invoice Generation Software | Vasista',
    seoDescription:
      'Automate farmer milk billing, Fat/SNF pricing charts, input service deductions, and multi-dairy milk submission statements with Vasista.',
    subtitle: 'Automated milk submission records, deduction consolidation, and timely farmer invoicing.',
    image: '/images/products/milk-billing.webp',
    imageAlt: 'Vasista Milk Billing and farmer creation screen',
    sections: [
      {
        heading: 'Accurate Milk Billing Is Essential',
        paragraphs: [
          'Creating accurate invoices for milk submitted by farmers—along with clear statements of net payable dues—is one of the most critical processes for any dairy company or village collection center. Farmers equally need transparent, up-to-date records of milk submitted, input services availed, and final payouts.',
        ],
      },
      {
        heading: 'Manage Multiple Milk Submissions and Payouts',
        paragraphs: [
          'Manual record-keeping quickly breaks down when hundreds of farmers and multiple collection cycles are involved. Through Vasista’s mobile app, farmers and collection centers capture milk submissions digitally, view account statements in real time, and track earnings and credit balances transparently.',
        ],
      },
      {
        heading: 'Stay on Top of Farmer Input Services',
        paragraphs: [
          'Keeping manual ledgers of farmer milk submissions alongside cattle feed advances, artificial insemination history, and veterinary services leads to reconciliation errors and revenue leakage. Consolidating all entries in one platform makes billing fast and reliable for both farmers and dairy institutions.',
        ],
      },
    ],
    caseStudy: DKMUL_BILLING_CASE_STUDY,
  },
  {
    slug: 'animal-health',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Animal Health',
    title: 'Animal Health',
    seoTitle: 'Dairy Cattle & Animal Health Management Software | Vasista',
    seoDescription:
      'Enable farmers and dairies to monitor cattle health, consult veterinarians remotely with photo uploads, and schedule timely veterinary visits.',
    subtitle: 'For an industry deeply dependent on cattle, keeping animals healthy is the highest priority.',
    image: '/images/products/animal-health.webp',
    imageAlt: 'Vasista Animal Health mobile workflow for cattle care and veterinary consultation',
    sections: [
      {
        heading: 'Take Proper Care of Cattle',
        paragraphs: [
          'Healthy cows and buffaloes are the foundation of consistent milk yield and quality. Both farmers and dairy organizations share the responsibility of ensuring timely supervision, vaccination, and preventive healthcare for cattle.',
        ],
      },
      {
        heading: 'Ensure Animal Health and Safety',
        paragraphs: [
          'Vasista’s Farmer Management module includes a dedicated Animal Health feature that enables farmers in remote villages to photograph a sick animal or health symptom and consult a veterinarian promptly to determine immediate treatment or schedule an on-farm visit.',
        ],
      },
      {
        heading: 'Seamless Veterinary Consultation',
        paragraphs: [
          'Remote veterinary triage saves farmers unnecessary travel for common treatable ailments while making it effortless to book an in-person veterinary visit for pregnant cattle near delivery or urgent medical conditions.',
        ],
      },
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },
  {
    slug: 'artificial-insemination',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Artificial Insemination',
    title: 'Artificial Insemination',
    seoTitle: 'Cattle Artificial Insemination Tracking Module | Vasista',
    seoDescription:
      'Track cattle Artificial Insemination schedules, bull semen indents, pregnancy outcomes, calf births, and AI worker incentives in one system.',
    subtitle: 'Improve cattle genetics, milk yield, and breeding outcomes with structured Artificial Insemination tracking.',
    image: '/images/products/artificial-insemination.webp',
    imageAlt: 'Vasista Artificial Insemination tracking mobile screen',
    sections: [
      {
        heading: 'Natural Mating Can Be Costly and Risky',
        paragraphs: [
          'Relying solely on natural breeding can be inefficient, expensive, and hazardous—exposing cattle to venereal disease transmission, inbreeding, and physical injury while requiring farmers to bear the cost of feeding and maintaining breeding bulls.',
        ],
      },
      {
        heading: 'Structured Artificial Insemination Adoption',
        paragraphs: [
          'Artificial Insemination offers a safe, disease-free breeding method where high-quality semen can be stored and transported to remote villages, helping farmers upgrade cattle genetics, improve reproductive efficiency, and reduce inbreeding.',
        ],
      },
      {
        heading: 'Track Process, Semen Indents, and Outcomes',
        paragraphs: [
          'Vasista’s Artificial Insemination module tracks bull semen movement, advises optimal insemination windows, records pregnancy diagnostics and calf birth outcomes, and automates incentive calculations for AI technicians and farmers.',
        ],
      },
    ],
    caseStudy: DKMUL_AI_CASE_STUDY,
  },
  {
    slug: 'bmcu-management',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'BMCU Management',
    title: 'BMCU Management',
    seoTitle: 'Bulk Milk Collection Unit (BMCU) Management Software | Vasista',
    seoDescription:
      'Digitize Bulk Milk Collection Units (BMCUs) with automated weighing and quality equipment integration, village-wise Fat/SNF reports, and immutable audit trails.',
    subtitle: 'Manage milk quantity, Fat/SNF quality, and collection center aggregation across BMCUs in real time.',
    image: '/images/products/bmcu-management.webp',
    imageAlt: 'Vasista BMCU milk procurement dashboard',
    sections: [
      {
        heading: 'Manage BMCU Milk Collection Data',
        paragraphs: [
          'Milk collected from farmers at village centers is aggregated into temperature-controlled Bulk Milk Collection Units (typically 2,500 to 10,000 litres) to preserve freshness. Manual registers and legacy tools struggle to protect both data accuracy and Fat/SNF integrity across dozens of feeder centers.',
        ],
      },
      {
        heading: 'Collection-Center-Wise Visibility',
        paragraphs: [
          'Vasista’s BMCU module supports multiple simultaneous queues and testing instruments during peak collection hours. Central procurement teams can view village-wise cow and buffalo milk volumes, Fat/SNF metrics, and collection timestamps to plan downstream processing or conversion.',
        ],
      },
      {
        heading: 'Prevent Adulteration, Manipulation, and Errors',
        paragraphs: [
          'Data flows directly from weighing scales and milk analyzers into Vasista’s cloud platform without manual intervention. Entries cannot be silently altered—an immutable audit trail logs any authorized adjustment alongside original values to deter mid-transit adulteration and weight discrepancies.',
        ],
      },
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },
  {
    slug: 'tanker-receipts',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Tanker Receipts',
    title: 'Tanker Receipts',
    seoTitle: 'Dairy Milk Tanker Receipts & GPS Transit Tracking | Vasista',
    seoDescription:
      'Track insulated milk tankers from chilling centers to dairy plants with weighbridge integration, lab quality capture, seal checks, and automated transporter payouts.',
    subtitle: 'Track milk movement from BMCUs, chilling centers, and third-party suppliers to the plant.',
    image: '/images/products/tanker-receipts.webp',
    imageAlt: 'Vasista Tanker Receipts management screen showing weight and quality checks',
    sections: [
      {
        heading: 'Achieve Efficient Milk Transportation',
        paragraphs: [
          'Transporting perishable milk in insulated 5,000 to 15,000-litre tankers across lean and flush seasons requires tight coordination. Milkosoft enforces transporter contract controls so only registered tankers with valid fitness checks and insurance coverage are deployed.',
        ],
      },
      {
        heading: 'Tamper-Proof Weighbridge, Lab, and Seal Controls',
        paragraphs: [
          'Upon plant arrival, Milkosoft integrates directly with weighbridges for gross and tare weights and with quality labs to record Fat, SNF, MBRT, acidity, CLR, COB, OT, and sediment tests without manual re-entry. Mandatory seal verification before and after unloading prevents mid-route tampering.',
        ],
      },
      {
        heading: 'Automated Route Tracking and Multi-BMC Reconciliation',
        paragraphs: [
          'GPS route monitoring prevents unauthorized detours, automates distance and diesel-linked contractor payouts, and accurately reconciles mixed tanker loads carrying milk of varying quantities and Fat percentages from multiple BMCs.',
        ],
      },
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },
  {
    slug: 'daily-pi',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Daily P & I App',
    title: 'Daily P & I',
    seoTitle: 'Daily P & I Mobile Milk Procurement Platform | Vasista',
    seoDescription:
      'Gain clear visibility into daily raw milk procurement, cow and buffalo Fat/SNF testing, and instant farmer bill generation with the Daily P & I app.',
    subtitle: 'Clear visibility of your daily milk procurement activities from a mobile app and web dashboard.',
    image: '/images/products/daily-pi.webp',
    imageAlt: 'Vasista Daily P & I mobile app interface for daily milk collection',
    sections: [
      {
        heading: 'Modernizing Legacy Milk Procurement',
        paragraphs: [
          'Raw milk collection from village centers has traditionally relied on paper slips and manual Fat/SNF calculations that are vulnerable to recording errors and manipulation.',
        ],
      },
      {
        heading: 'Automated Collection Capture and Instant Billing',
        paragraphs: [
          'Daily P & I combines a mobile app and cloud dashboard to record cow and buffalo milk quantities along with Fat and SNF values automatically, generating instant farmer receipts with complete billing history.',
        ],
      },
      {
        heading: 'Clear Dues Seamlessly',
        paragraphs: [
          'Tamper-evident digital entries prevent post-submission alterations and give collection center executives per-farmer ledgers to settle bills and dues accurately without searching through paper registers.',
        ],
      },
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },
  {
    slug: 'farmer-management',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Farmer Management',
    title: 'Farmer Management Solution',
    seoTitle: 'Dairy Farmer & Cattle Lifecycle Management App | Vasista',
    seoDescription:
      'Manage farmer milk bills, cattle identification, ration balancing, veterinary health, and artificial insemination from a single mobile platform.',
    subtitle: 'Seamlessly manage cattle feed, cattle health, and farmer milk billing through one mobile platform.',
    image: '/images/products/farmer-management.webp',
    imageAlt: 'Vasista Farmer Management mobile app dashboard',
    sections: [
      {
        heading: 'Complete Farmer & Cattle Lifecycle Support',
        paragraphs: [
          'Vasista’s Farmer Management mobile platform connects farmers, village societies, veterinarians, and dairies—tracking everything from cattle identification and balanced nutrition to veterinary care, artificial insemination, and consolidated milk payouts.',
        ],
      },
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },
  {
    slug: 'animal-identification',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Animal Identification',
    title: 'Animal Identification',
    seoTitle: 'Dairy Cattle & Animal Identification Dashboard | Vasista',
    seoDescription:
      'Maintain verified digital records of cattle count, age, health, pregnancy status, and valuation for farmers, dairies, banks, and insurers.',
    subtitle: 'Structured cattle registration and health records for higher milk yield and financial transparency.',
    image: '/images/products/animal-identification.webp',
    imageAlt: 'Vasista cattle registration and animal identification dashboard',
    sections: [
      {
        heading: 'Interactive Dashboard for Cattle Management',
        paragraphs: [
          'Farmers and village collection centers can record cattle count, age, breed, health history, pregnancy status, and market valuation digitally—replacing error-prone paper registers and flagging animals needing veterinary attention.',
        ],
      },
      {
        heading: 'Verified Data for Dairies, Banks, and Insurers',
        paragraphs: [
          'Verified cattle profiles help dairies, banks, and insurance partners validate livestock health and eligibility for cattle loans, insurance policies, and dairy input-service advances—reducing financial risk while supporting genuine farmers.',
        ],
      },
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },
  {
    slug: 'ration-balancing',
    lineId: 'procurement',
    parentSlug: 'procurement-management',
    parentName: 'Procurement (Daily P & I)',
    navLabel: 'Ration Balancing',
    title: 'Ration Balancing',
    seoTitle: 'Cattle Feed & Ration Balancing Software | Vasista',
    seoDescription:
      'Optimize cattle nutrition across regions, build diet charts by weight and lactation stage, and track dairy feed credit deductions with Vasista.',
    subtitle: 'Optimize cattle nutrition and feed costs to improve milk consistency and farmer margins.',
    image: '/images/products/ration-balancing.webp',
    imageAlt: 'Vasista Ration Balancing mobile screen for cattle nutrition management',
    sections: [
      {
        heading: 'Maintain Uniform Nutritional Intake for Cattle',
        paragraphs: [
          'Because available fodder varies widely across regions, maintaining uniform milk nutritional quality requires balanced daily intake tailored to each animal’s weight, age, health, and lactation cycle.',
        ],
      },
      {
        heading: 'Track Feed Demand and Compare Concentrate Rates',
        paragraphs: [
          'Farmers can follow structured diet charts, compare concentrate prices across vendors, and track cattle feed supplied on credit by the dairy for transparent deduction during periodic milk billing.',
        ],
      },
    ],
    caseStudy: DKMUL_BMCU_CASE_STUDY,
  },

  // ================= PLANT OPERATIONS — MILKOSOFT (6 MODULES) =================
  {
    slug: 'production-module',
    lineId: 'milkosoft',
    parentSlug: 'dairy-plant-management',
    parentName: 'Plant Operations (Milkosoft)',
    navLabel: 'Production Module',
    title: 'Production Operations',
    seoTitle: 'Dairy Plant Production & Material Balancing ERP Module | Vasista',
    seoDescription:
      'Plan dairy production across lean and flush seasons, balance Fat & SNF across BOMs, track finished goods inventory, and enforce quality checks in Milkosoft.',
    subtitle: 'Real-time plant visibility, Fat/SNF material balancing, and demand-driven production control.',
    image: '/images/products/production-module.webp',
    imageAlt: 'Vasista Milkosoft Production Dashboard showing material transfer and batch yield',
    sections: [
      {
        heading: 'Optimize Perishable Dairy Production',
        paragraphs: [
          'Dairy plants balance seasonal lean and flush cycles—converting surplus fresh milk into skim milk powder during flush months and reconstituting during lean periods—while serving both traditional products (milk, butter, ghee) and recipe-based value-added lines (ice cream, flavored milk, paneer, sweets).',
        ],
      },
      {
        heading: 'Forward & Backward BOM Material Balancing',
        paragraphs: [
          'Milkosoft supports availability-based synthesis as well as recipe-driven Bills of Materials (BOM), tracking inward and outward Fat and SNF content across every processing stage so dairy engineers can minimize process loss and optimize product mix.',
        ],
      },
      {
        heading: 'Integrated Quality Management & Audit Trail',
        paragraphs: [
          'Finished goods inventory, shift assignments, reprocessing decisions, returns assessment, and in-process lab quality checks across plants and third-party processors are unified on a single dashboard backed by an immutable audit trail.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'stores-and-purchases',
    lineId: 'milkosoft',
    parentSlug: 'dairy-plant-management',
    parentName: 'Plant Operations (Milkosoft)',
    navLabel: 'Stores and Purchases',
    title: 'Stores and Purchases',
    seoTitle: 'Dairy Stores, Inventory & Purchase Management ERP | Vasista',
    seoDescription:
      'Manage 2,500+ dairy packaging and plant materials, enquiry/tender workflows, vendor comparison, GST/FSSAI compliance, and stock expiry alerts in Milkosoft.',
    subtitle: 'Regulate purchases, vendor tenders, and multi-location plant inventory from a single dashboard.',
    image: '/images/products/stores-and-purchases.webp',
    imageAlt: 'Vasista Milkosoft Stores and Purchases dashboard',
    sections: [
      {
        heading: 'Keep Accurate Track of 2,500+ Materials and Expenses',
        paragraphs: [
          'Beyond raw milk, a dairy plant manages over 2,500 non-milk items including pouches, cartons, labels, spares, chemicals, and administrative supplies. Milkosoft centralizes purchase requisitions, budgets, purchase orders, and GST-compliant invoicing.',
        ],
      },
      {
        heading: 'Real-Time Consolidation, FSSAI Verification & Stock Alerts',
        paragraphs: [
          'Multi-location purchase orders update in real time for instant approval, vendor price comparison, tender/enquiry procurement, FSSAI quality verification, and ageing or near-expiry stock alerts that prevent both dead-stock and stock-out disruptions.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'fixed-asset-management',
    lineId: 'milkosoft',
    parentSlug: 'dairy-plant-management',
    parentName: 'Plant Operations (Milkosoft)',
    navLabel: 'Dairy Engineering (Fixed Assets)',
    title: 'Fixed Asset Management (Dairy Engineering)',
    seoTitle: 'Dairy Plant Engineering & Fixed Asset Management ERP | Vasista',
    seoDescription:
      'Track dairy plant machinery, preventive maintenance, spare parts, AMC and insurance contracts, logsheets, and statutory depreciation in Milkosoft.',
    subtitle: 'Lifecycle monitoring, preventive maintenance, AMC tracking, and statutory depreciation for plant machinery.',
    image: '/images/products/fixed-asset-management.webp',
    imageAlt: 'Vasista Milkosoft Dairy Engineering and Fixed Asset Management workflow',
    sections: [
      {
        heading: 'Full Lifecycle Plant Machinery & Maintenance Control',
        paragraphs: [
          'Large dairies manage extensive fixed assets across plant machinery, vehicles, buildings, and utilities. Milkosoft tracks each asset from acquisition to scrapping, enabling spare-part planning, periodic preventive maintenance, and internal breakdown tickets to engineering teams.',
        ],
      },
      {
        heading: 'Insurance, AMC Contracts, Logsheets & Depreciation',
        paragraphs: [
          'Manage insurance policies, Annual Maintenance Contracts (AMCs), claim workflows, meter readings, oil and electricity consumption logsheets, inter-departmental transfers, and automated depreciation under both the Income Tax Act and Companies Act.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'asset-management',
    lineId: 'milkosoft',
    parentSlug: 'dairy-plant-management',
    parentName: 'Plant Operations (Milkosoft)',
    navLabel: 'Field Asset Management',
    title: 'Field Asset Management',
    seoTitle: 'Dairy Field Asset, Freezer & Cooler Tracking Software | Vasista',
    seoDescription:
      'Track bottle coolers, deep freezers, refrigerators, and storage assets issued to dairy distributors and retail outlets with Milkosoft.',
    subtitle: 'Track refrigerators, freezers, and cold-chain assets issued to retailers and vendors.',
    image: '/images/products/asset-management.webp',
    imageAlt: 'Vasista Milkosoft Field Asset category-wise details dashboard',
    sections: [
      {
        heading: 'Visibility Over Cold-Chain Assets Issued to Outlets',
        paragraphs: [
          'Dairies invest heavily in refrigerators, bottle coolers, deep freezers, and storage equipment placed at retailer and distributor outlets. Spreadsheet tracking makes it difficult to verify asset health, utilization, and ROI.',
        ],
      },
      {
        heading: 'Allocation, Maintenance, Dues & Transfers',
        paragraphs: [
          'Milkosoft’s Field Asset Management module tracks exact outlet allocation, service history, damage reconciliation, vendor security deposits or dues, outlet-to-outlet transfers, and end-of-life disposal.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'hr',
    lineId: 'milkosoft',
    parentSlug: 'dairy-plant-management',
    parentName: 'Plant Operations (Milkosoft)',
    navLabel: 'HR & Payroll',
    title: 'HR & Payroll Management',
    seoTitle: 'Dairy Enterprise HR, Biometric Attendance & Payroll ERP | Vasista',
    seoDescription:
      'Automate dairy workforce records, biometric attendance, permanent and contractual payroll, multi-branch administration, and Form 16 tax compliance in Milkosoft.',
    subtitle: 'Manage permanent, casual, and contractual dairy workforces with biometric payroll automation.',
    image: '/images/products/hr.webp',
    imageAlt: 'Vasista Milkosoft HR employee information and payroll module',
    sections: [
      {
        heading: 'Biometric Attendance & Configurable Rule-Engine Payroll',
        paragraphs: [
          'Milkosoft centralizes employee service records, designations, leaves, and arrears while integrating directly with biometric devices to generate accurate monthly payslips for permanent, casual, and short-term contractual staff.',
        ],
      },
      {
        heading: 'Multi-Branch Workforce, Loans & Statutory Tax Forms',
        paragraphs: [
          'HR teams can view branch-wise or organization-wide employee data, configure complex benefit and deduction rules without developer intervention, and manage company loans, leases, LIC policies, Form 3, and Form 16 compliance.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'accounting',
    lineId: 'milkosoft',
    parentSlug: 'dairy-plant-management',
    parentName: 'Plant Operations (Milkosoft)',
    navLabel: 'Accounting & Finance',
    title: 'Finance and Accounting',
    seoTitle: 'Dairy Industry Finance, GST e-Invoice & Accounting ERP | Vasista',
    seoDescription:
      'Eliminate manual postings with real-time dairy accounting—handling farmer and distributor ledgers, TDS, GST e-Invoice/e-Waybill integration, and inter-unit consolidation.',
    subtitle: 'Say goodbye to manual postings and reconciliations—get real-time accounting as business happens.',
    image: '/images/products/accounting.webp',
    imageAlt: 'Vasista Milkosoft Accounts Payable and real-time financial ledger dashboard',
    sections: [
      {
        heading: 'Purpose-Built for High-Volume Dairy Ledgers',
        paragraphs: [
          'Managing thousands of daily farmer milk and loan-recovery entries alongside distributor promotions, credit limits, mixed GST-exempt and taxable SKUs, TDS thresholds, and live government e-Invoice and e-Waybill portals goes far beyond generic accounting tools.',
        ],
      },
      {
        heading: 'Automated Postings, Budget Controls & Multi-Plant Consolidation',
        paragraphs: [
          'Integrated tightly with procurement, production, stores, engineering, and HR, Milkosoft posts entries automatically with built-in control accounts, delegated budget approval audit trails, and instant inter-unit financial consolidation across plants and product divisions.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },

  // ================= SALES & DISTRIBUTION — DAILY ORDERS (9 MODULES) =================
  {
    slug: 'b2b-order-management',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'B2B Order Management',
    title: 'B2B Order Management',
    seoTitle: 'B2B Dairy Distributor & Retailer Order Management App | Vasista',
    seoDescription:
      'Digitize daily distributor and retailer dairy orders, crate indents, credit checks, real-time sales alerts, and bank/UPI collections with Daily Orders.',
    subtitle: 'Keep accurate real-time track of orders, crates, and collections across distributors and retailers.',
    image: '/images/products/b2b-order-management.webp',
    imageAlt: 'Vasista Daily Orders B2B distributor and retailer order management mobile screen',
    sections: [
      {
        heading: 'Replace Phone & Paper Ledger Indenting',
        paragraphs: [
          'Taking daily orders over phone calls, spreadsheets, or paper slips carried by drivers causes wrong dispatches and spoilage. Through the Daily Orders mobile app, distributors and retailers place daily and multi-window shipment orders digitally.',
        ],
      },
      {
        heading: 'Real-Time Sales Visibility & Integrated Digital Payments',
        paragraphs: [
          'Categorize orders by route, crate count, and value, receive instant alerts on regional sales dips, and collect post-paid, prepaid-wallet, or UPI/gateway payments with automated ledger reconciliation.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'd2c-order-management',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'D2C Order Management',
    title: 'D2C Order Management',
    seoTitle: 'D2C Dairy Subscription & Consumer Delivery App | Vasista',
    seoDescription:
      'Power Dairy-to-Consumer (D2C) and Retailer-to-Consumer subscriptions, flexible delivery schedules, live order tracking, and UPI wallet payments.',
    subtitle: 'An interactive mobile app to digitize Dairy-to-Consumer and Retailer-to-Consumer subscriptions, deliveries, and payments.',
    image: '/images/products/d2c-order-management.webp',
    imageAlt: 'Vasista Daily Orders D2C consumer subscription mobile app',
    sections: [
      {
        heading: 'Flexible Consumer Subscriptions & Inventory Sync',
        paragraphs: [
          'Consumers can subscribe to daily, alternate-day, or custom delivery schedules, modify quantities in a few taps, and view real-time stock availability—eliminating phone calls, duplicate orders, and monthly billing disputes.',
        ],
      },
      {
        heading: 'Live Delivery ETA & Seamless UPI Payments',
        paragraphs: [
          'Customers track order status and estimated arrival times on their phones and pay effortlessly via integrated UPI or virtual wallets, while D2C brands and retailers get unified demand visibility and payment history.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'order-management-and-logistics',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'Sales Logistics',
    title: 'Order Management and Logistics',
    seoTitle: 'Dairy Outbound Logistics & Route Optimization Software | Vasista',
    seoDescription:
      'Streamline overnight dairy dispatch, multi-plant trip sheets, cold-chain vehicle tracking, and route optimization for early-morning deliveries.',
    subtitle: 'Track cold-chain product movement and optimize overnight dispatch across scores of delivery vehicles.',
    image: '/images/products/order-management-and-logistics.webp',
    imageAlt: 'Vasista Daily Orders outbound logistics and delivery tracking screen',
    sections: [
      {
        heading: 'Built for High-Urgency Overnight Dairy Logistics',
        paragraphs: [
          'Most dairy dispatch operations run late at night to hit early-morning household and retail cut-offs. Daily Orders replaces thousands of printed dot-matrix trip sheets and invoices with paperless mobile screens for dispatchers, drivers, supervisors, and customers.',
        ],
      },
      {
        heading: 'Route Optimization & Demand Forecasting',
        paragraphs: [
          'Automated route optimization reduces transit time, prevents cold-chain spoilage, identifies route bottlenecks, and connects sales, production, and logistics teams with real-time demand predictions.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'field-force-automation',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'Field Force Automation',
    title: 'Field Force Automation',
    seoTitle: 'Dairy Sales Field Force Automation & Beat Tracking | Vasista',
    seoDescription:
      'Manage on-ground dairy sales teams with beat plans, GPS outlet check-ins, stock indents, digital vendor signatures, and automated bank/GST reconciliation.',
    subtitle: 'Centralized beat planning, live GPS visit tracking, and mobile order/invoice execution for field sales teams.',
    image: '/images/products/field-force-automation.webp',
    imageAlt: 'Vasista Field Force Automation sales team activity dashboard',
    sections: [
      {
        heading: 'Centralized Beat Plans & Geo-Tagged Outlet Visits',
        paragraphs: [
          'Track field sales attendance, daily beat routes, productive outlet calls, targets, outlet photos, GPS coordinates, stock indents, and batch manufacturing/expiry dates directly from the Daily Orders mobile app.',
        ],
      },
      {
        heading: 'Invoices, Commissions & Digital Vendor Acknowledgment',
        paragraphs: [
          'Capture vendor digital signatures on stock receipt, map CRN and invoice numbers across tiers, manage agent commissions, TDS, and product returns, and sync with banks, TA billing, and GST portals.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'sales-heat-maps',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'Sales Heat Maps',
    title: 'Sales Heat Maps',
    seoTitle: 'Dairy Market Share & Regional Sales Heat Maps | Vasista',
    seoDescription:
      'Visualize ward- and route-level dairy market share against household demographics, benchmark competitors, and right-size distributor territories.',
    subtitle: 'Visualize regional market penetration, household demand potential, and distributor performance on interactive maps.',
    image: '/images/products/sales-heat-maps.webp',
    imageAlt: 'Vasista interactive Sales Heat Map showing regional dairy market penetration',
    sections: [
      {
        heading: 'Color-Coded Market Share Against Household Demographics',
        paragraphs: [
          'Combining municipal household counts with actual distributor and retailer sales, Vasista’s Sales Heat Maps highlight strongholds in green, growth opportunities in orange, and under-penetrated zones in red across routes, wards, and regions.',
        ],
      },
      {
        heading: 'Competitor Benchmarking & Distributor Territory Sizing',
        paragraphs: [
          'Compare year-on-year regional performance, incorporate competitor benchmarks, evaluate distributor capacity utilization, and focus sales expansion where household consumption potential is highest.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'crates-management',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'Crates Management',
    title: 'Crates Management',
    seoTitle: 'Dairy Returnable Crates Tracking & Reverse Logistics | Vasista',
    seoDescription:
      'Eliminate lost or mixed dairy crates with mobile consignment scanning, plant-transporter-retailer crate ledgers, and dispatch packet verification.',
    subtitle: 'Eliminate crate losses, mix-ups, and dispatch discrepancies across plants, transporters, and retailers.',
    image: '/images/products/crates-management.webp',
    imageAlt: 'Vasista Crates Management mobile tracking workflow',
    sections: [
      {
        heading: 'Stop Losing Returnable Crates in Reverse Logistics',
        paragraphs: [
          'Returnable crates are vital physical assets that are frequently misplaced, damaged, or swapped during busy night dispatches. Logistics staff scan crates loaded per consignment and reconcile every crate returned at shift end across plant, transporter, and customer ledgers.',
        ],
      },
      {
        heading: 'Prevent Mixed-SKU Dispatch Errors',
        paragraphs: [
          'Packing verification ensures crates of toned milk are never accidentally mixed with full-cream packets—preventing costly mid-route return trips and retailer delivery disputes.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'vehicle-tracking',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'Vehicle Tracking',
    title: 'Vehicle Tracking',
    seoTitle: 'Live GPS Dairy Delivery Van & Cold-Chain Vehicle Tracking | Vasista',
    seoDescription:
      'Monitor dairy delivery vans from plant loading to doorstep drop-off with real-time GPS tracking, detour alerts, breakdown dispatch, and live customer ETAs.',
    subtitle: 'Real-time visibility over delivery vans from plant loading bay to final retail and consumer drop-off.',
    image: '/images/products/vehicle-tracking.webp',
    imageAlt: 'Vasista GPS Vehicle Tracking mobile map screen',
    sections: [
      {
        heading: 'Live Route Control, Loading Alerts & Breakdown Response',
        paragraphs: [
          'Logistics managers monitor delivery vans via live GPS, receive automatic arrival notifications when empty trucks approach plant loading bays, spot route detours or traffic delays immediately, and dispatch replacement vans before cold-chain milk is compromised.',
        ],
      },
      {
        heading: 'Transporter Contract Billing & Accurate Customer ETAs',
        paragraphs: [
          'Automate vehicle contract payouts tied to distance traveled and diesel rates while giving curbside vendors, retailers, and consumers accurate real-time arrival estimates.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'distributor-management-system',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'Distributor Management (DMS)',
    title: 'Distributor / Dealer Management System (DMS)',
    seoTitle: 'Dairy Distributor & Dealer Management System (DMS) | Vasista',
    seoDescription:
      'Digitally manage your dairy distributor and dealer network, selfie-based geo-tagged outlet onboarding, sales executive routes, and secondary sales analytics.',
    subtitle: 'Digitally manage distributors, dealers, retailers, and field sales executives on one unified platform.',
    image: '/images/products/distributor-management-system.webp',
    imageAlt: 'Vasista Distributor and Dealer Management System mobile interface',
    sections: [
      {
        heading: 'Market Work & Instant Geo-Tagged Outlet Onboarding',
        paragraphs: [
          'Sales executives launch daily routes under assigned distributors using the Market Work workflow, fulfill outlet orders on the go, and onboard new retail outlets simply by capturing a photo—automatically logging address, city, state, PIN code, and GPS coordinates.',
        ],
      },
      {
        heading: 'Market Summary & Secondary Sales Analytics',
        paragraphs: [
          'Dealers and OEM managers review executive-wise hours worked, distance traveled, outlets covered, and orders fulfilled, giving full visibility into primary and secondary sales performance.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
  {
    slug: 'van-sales',
    lineId: 'daily-orders',
    parentSlug: 'sales-and-distribution-management',
    parentName: 'Sales & Distribution (Daily Orders)',
    navLabel: 'Van Sales',
    title: 'Van Sales',
    seoTitle: 'Dairy Van Sales & Direct Route Billing Software | Vasista',
    seoDescription:
      'Digitize on-route milk van sales to retail shops and direct consumers, reconcile van inventory against collections, and eliminate unrecorded cash sales.',
    subtitle: 'Capture every on-route milk van transaction, inventory count, and payment receipt digitally.',
    image: '/images/products/van-sales.webp',
    imageAlt: 'Vasista Van Sales mobile billing and receipt screen',
    sections: [
      {
        heading: 'Centralized View of Twice-Daily Route Van Sales',
        paragraphs: [
          'Milk vans frequently supply shops, supermarkets, and direct consumers up to twice a day. Vasista replaces confusing handwritten van ledgers with instant mobile billing, receipt listing, and real-time demand analytics by vendor and route.',
        ],
      },
      {
        heading: 'Prevent Inventory Discrepancies and Unrecorded Sales',
        paragraphs: [
          'Reconciling dispatched packets and crates against recorded sales and payments prevents inflated off-ledger cash sales and short-delivery disputes.',
        ],
      },
    ],
    caseStudy: BRAC_CASE_STUDY,
  },
];

export function getModulesByLine(lineId: ProductHub['lineId']): ProductModule[] {
  return PRODUCT_MODULES.filter((m) => m.lineId === lineId);
}
