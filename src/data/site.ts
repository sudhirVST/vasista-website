export const SITE = {
  name: 'Vasista Enterprise Solutions Pvt Ltd',
  shortName: 'Vasista',
  url: 'https://vasista.in',
  tagline: 'Transforming the way dairy management works',
  description:
    'Get end-to-end visibility on your dairy supply chain, establish better farmer connections, and produce superior quality products.',
  subTagline: 'Agri Supply Chain ERP and B2B2C Mobile Trade Platform',
  phoneDisplay: '+91 9513252633',
  phoneHref: 'tel:+919513252633',
  email: 'info@vasista.in',
  emailHref: 'mailto:info@vasista.in',
  address:
    '3rd Floor, High Spirits, Capital Pk Rd, VIP Hills, Silicon Valley, Madhapur, Hyderabad, Telangana 500081',
  copyrightYear: 2027,
  gaMeasurementId: 'G-H088CSXBFF',
  appLinks: {
    appStore: 'https://apps.apple.com/in/app/daily-orders/id1574498143',
    playStore: 'https://play.google.com/store/apps/details?id=in.vasista.suprabhat',
  },
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/vasista-enterprise-solutions-private-limited/',
    },
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/channel/UCVnb8K10N_BoRNqm4VilTmw',
    },
    {
      label: 'Twitter',
      href: 'https://twitter.com/vasistaBiz',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/vasistabiz/',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/people/VasistaBiz/100091063600029/',
    },
  ],
} as const;

export const PRODUCT_LINES = [
  {
    id: 'procurement',
    badge: 'Daily P & I',
    name: 'Procurement',
    fullName: 'Procurement (Daily P & I)',
    href: '/procurement-management/',
    image: '/images/products/procurement-main.webp',
    imageAlt: 'Vasista Daily P & I milk procurement dashboard showing farmer collection, Fat and SNF metrics',
    summary:
      'Get clear visibility on daily milk procurement activity, Fat and SNF content, farmer billing, BMCUs, and tanker movement.',
    highlights: [
      'Village & farmer-level Fat/SNF records with automated milk billing',
      'Real-time visibility across collection centers and Bulk Milk Collection Units (BMCUs)',
      'Tamper-proof tanker weighbridge, quality lab, and GPS tracking',
      'Integrated cattle health, ration balancing, and artificial insemination tracking',
    ],
  },
  {
    id: 'milkosoft',
    badge: 'Cloud Dairy ERP',
    name: 'Milkosoft',
    fullName: 'Plant Operations (Milkosoft)',
    href: '/dairy-plant-management/',
    image: '/images/products/milkosoft-main.webp',
    imageAlt: 'Vasista Milkosoft cloud dairy ERP plant operations and analytics dashboard',
    summary:
      'Stay on top of your dairy plant operations, production material balancing, stores and purchases, engineering assets, HR, and real-time accounting.',
    highlights: [
      'Cloud-based Dairy ERP developed jointly by Vasista and APDDFC',
      'Production planning, seasonal milk-to-powder conversion, and BOM material balancing',
      'Centralized stores & inventory for 2,500+ materials with GST and FSSAI compliance',
      'Biometric HR payroll, plant & field asset tracking, and automated e-Invoice accounting',
    ],
  },
  {
    id: 'daily-orders',
    badge: 'Mobile Trade Platform',
    name: 'Daily Orders',
    fullName: 'Sales & Distribution (Daily Orders)',
    href: '/sales-and-distribution-management/',
    image: '/images/products/daily-orders-main.webp',
    imageAlt: 'Vasista Daily Orders B2B and D2C dairy order management and distribution platform',
    summary:
      'Manage B2B and D2C orders, night-to-morning dispatch logistics, crate ledgers, field force automation, and digital payments from a single platform.',
    highlights: [
      'Multi-tenant B2B and D2C mobile ordering with subscription and slot cut-offs',
      'Automated route optimization, live GPS vehicle tracking, and reverse crate ledgers',
      'Field force beat plans, geo-tagged outlet visits, and distributor management (DMS)',
      'Integrates with Milkosoft, SAP, Tally, banking systems, UPI, and GST portals',
    ],
  },
] as const;

export const KEY_METRICS = [
  {
    value: '11M+',
    label: 'Litres of Milk Processed Daily',
    detail: 'Across co-operative, government, and private dairies',
  },
  {
    value: 'Rs. 55+ Cr',
    label: 'Daily Transaction Value',
    detail: 'Automated billing, digital collections, and payouts',
  },
  {
    value: '100K+',
    label: 'Orders Processed Daily',
    detail: '24×7 high-availability B2B and D2C order fulfillment',
  },
  {
    value: '100+',
    label: 'Successful Integrations',
    detail: 'ERPs, weighing scales, quality labs, banks, and GST portals',
  },
] as const;

export const ADDITIONAL_METRICS = [
  { value: '25K+', label: 'SKUs Managed' },
  { value: '100K+', label: 'App Downloads' },
  { value: '25K+', label: 'Daily Active Users' },
  { value: '2M+', label: 'Requests Handled Daily' },
] as const;

export const CLIENT_LOGOS = [
  { src: '/images/clients/client-01-heritage.webp', alt: 'Heritage Foods logo' },
  { src: '/images/clients/client-03-aavin.webp', alt: 'Aavin Dairy logo' },
  { src: '/images/clients/client-04-nandini.webp', alt: 'KMF Nandini logo' },
  { src: '/images/clients/client-05-itc.webp', alt: 'ITC Limited logo' },
  { src: '/images/clients/client-28-sudha.webp', alt: 'Sudha Dairy Patna logo' },
  { src: '/images/clients/client-15-cavinkare.webp', alt: 'CavinKare logo' },
  { src: '/images/clients/client-16-nds.webp', alt: 'NDS Dairy Services logo' },
  { src: '/images/clients/client-09-nutrivet.webp', alt: 'Nutrivet logo' },
  { src: '/images/clients/client-25-mv.webp', alt: 'MV Dairy partner logo' },
  { src: '/images/clients/client-02.webp', alt: 'Vasista dairy enterprise client logo 1' },
  { src: '/images/clients/client-06.webp', alt: 'Vasista dairy enterprise client logo 2' },
  { src: '/images/clients/client-07.webp', alt: 'Vasista dairy enterprise client logo 3' },
  { src: '/images/clients/client-08.webp', alt: 'Vasista dairy enterprise client logo 4' },
  { src: '/images/clients/client-10.webp', alt: 'Vasista dairy enterprise client logo 5' },
  { src: '/images/clients/client-11.webp', alt: 'Vasista dairy enterprise client logo 6' },
  { src: '/images/clients/client-12.webp', alt: 'Vasista dairy enterprise client logo 7' },
  { src: '/images/clients/client-13.webp', alt: 'Vasista dairy enterprise client logo 8' },
  { src: '/images/clients/client-14.webp', alt: 'Vasista dairy enterprise client logo 9' },
  { src: '/images/clients/client-17.webp', alt: 'Vasista dairy enterprise client logo 10' },
  { src: '/images/clients/client-18.webp', alt: 'Vasista dairy enterprise client logo 11' },
  { src: '/images/clients/client-19.webp', alt: 'Vasista dairy enterprise client logo 12' },
  { src: '/images/clients/client-20.webp', alt: 'Vasista dairy enterprise client logo 13' },
  { src: '/images/clients/client-21.webp', alt: 'Vasista dairy enterprise client logo 14' },
  { src: '/images/clients/client-22.webp', alt: 'Vasista dairy enterprise client logo 15' },
  { src: '/images/clients/client-23.webp', alt: 'Vasista dairy enterprise client logo 16' },
  { src: '/images/clients/client-24.webp', alt: 'Vasista dairy enterprise client logo 17' },
  { src: '/images/clients/client-26.webp', alt: 'Vasista dairy enterprise client logo 18' },
  { src: '/images/clients/client-27.webp', alt: 'Vasista dairy enterprise client logo 19' },
] as const;

export const TESTIMONIALS = [
  {
    quote:
      "As a market leader in Dairy Industry in Karnataka, Mother Dairy Yelahanka (a unit of Karnataka Milk Federation) sensed technology adoption was the need of the hour to connect the dairy ecosystem. Vasista's team has deep understanding of the dairy domain which helped Mother Dairy to automate and integrate dairy operations to achieve transparency and accountability with various stakeholders, reduce costs at various layers and boost brand image to retain market leadership.",
    author: 'KMF (Nandini)',
    role: 'Milkosoft User — Mother Dairy, Yelahanka',
    type: 'ERP',
  },
  {
    quote:
      'We at Sunrise Dairy appreciate the Vasista group for the successful implementation of the online procurement application. We especially appreciate Ms. Mounika Samunuri for her co-operation and extended support during the implementation of the program. We are very thankful to your team.',
    author: 'Ramana',
    role: 'Managing Director, Sunrise Dairy',
    type: 'Procurement',
  },
  {
    quote:
      'We believe that you really have the capability of adapting complex business scenarios and deliver reasonable solutions which is really great. In our case, we faced few challenges like offsite/remote implementation support, lack of development and release schedule etc., but everything was resolved in a very timely manner.',
    author: 'BRAC Dairy and Food Enterprise',
    role: 'Milkosoft User',
    type: 'ERP',
  },
  {
    quote:
      "In love with this initiative. Very helpful. I'm in subscription with Sids Farm. I am able to edit daily, weekly requirements. Delivery is on time. Very happy. No need to call, everything happens with just few clicks.",
    author: 'Anuradha Inamdar',
    role: 'Daily Orders Mobile App User',
    type: 'Mobile',
  },
  {
    quote:
      'Best featured app for the dairy industry that is easy to use and very helpful for managing daily orders, subscriptions and customer deliveries.',
    author: 'Nandyala Sai Krishna',
    role: 'Daily Orders Mobile App User',
    type: 'Mobile',
  },
  {
    quote:
      'Vasista has been a game-changer for our procurement operations. Real-time visibility across all our collection centers has helped us reduce losses and improve farmer satisfaction significantly.',
    author: 'Heritage Foods',
    role: 'Daily P & I User',
    type: 'Procurement',
  },
] as const;

export const LEGAL_LINKS = [
  { label: 'General Terms and Conditions', href: '/general-terms-and-conditions/' },
  { label: 'Payments Terms and Conditions', href: '/payments-terms-and-conditions/' },
  { label: 'Refund, Cancellation, Return & Shipping Policy', href: '/refund-cancellation-return-shipping-policy/' },
  { label: 'DailyFarmPro App Privacy Policy', href: '/dailyfarmpro-privacy-policy/' },
  { label: 'DailyBiz App Privacy Policy', href: '/dailybiz-privacy-policy/' },
] as const;

/**
 * Feature bento grid items for the homepage.
 * Each card has a visual accent color, an icon path key, and a screenshot image.
 */
export const FEATURES_BENTO = [
  {
    id: 'procurement',
    accentColor: '#F47521',
    badge: 'Procurement',
    title: 'Real-time milk procurement, right from the village',
    body: 'Track Fat & SNF at every collection centre, automate farmer billing, and get end-to-end visibility across all BMCUs and tanker routes.',
    image: '/images/products/procurement-main.webp',
    imageAlt: 'Vasista Daily P&I procurement dashboard',
    href: '/procurement-management/',
    size: 'large', // spans bento-col-7
  },
  {
    id: 'milkosoft',
    accentColor: '#0EA5E9',
    badge: 'Plant ERP',
    title: 'Cloud ERP built for the dairy plant floor',
    body: 'Production planning, BOM balancing, stores & purchases, HR payroll, and automated GST accounting — all in one cloud platform.',
    image: '/images/products/milkosoft-main.webp',
    imageAlt: 'Vasista Milkosoft cloud dairy ERP dashboard',
    href: '/dairy-plant-management/',
    size: 'small', // spans bento-col-5
  },
  {
    id: 'daily-orders',
    accentColor: '#10B981',
    badge: 'Mobile Trade',
    title: 'B2B & D2C ordering, dispatched before dawn',
    body: 'Multi-tenant mobile ordering, night-to-morning dispatch, GPS tracking, crate ledgers, and digital payments — unified on one platform.',
    image: '/images/products/daily-orders-main.webp',
    imageAlt: 'Vasista Daily Orders mobile trade platform',
    href: '/sales-and-distribution-management/',
    size: 'full', // spans bento-col-12
  },
] as const;

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Village Procurement',
    desc: 'Farmers bring milk to collection centres. Fat & SNF is recorded instantly. Automated billing runs overnight.',
  },
  {
    step: '02',
    title: 'Plant Operations',
    desc: 'Tankers arrive at the plant. Production, storage, and quality checks flow through Milkosoft ERP.',
  },
  {
    step: '03',
    title: 'Sales & Distribution',
    desc: 'Orders pour in via Daily Orders app. Routes optimise, vehicles dispatch, and customers receive on time.',
  },
] as const;
