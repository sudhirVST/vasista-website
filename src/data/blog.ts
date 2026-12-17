export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  publishedDate: string;
  isoDate: string;
  author: string;
  authorRole: string;
  authorAvatar?: string;
  authorLinkedIn?: string;
  category: string;
  image?: string;
  imageAlt?: string;
  quote?: string;
  excerpt: string;
  blocks: Array<
    | { type: 'p'; text: string }
    | { type: 'h2'; text: string }
    | { type: 'ul'; items: string[] }
  >;
}

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'scaling',
    title: 'Scaling Multi-Tenant Dairy SaaS Platforms',
    seoTitle: 'Scaling Multi-Tenant Dairy SaaS Platforms | Vasista Blog',
    seoDescription:
      'How Vasista re-architected Daily Orders, Daily P & I, and Daily Farm Pro across partitioned database schemas, AWS Lambda, S3, and Athena/QuickSight for 24×7 dairy operations.',
    publishedDate: 'September 11, 2023',
    isoDate: '2023-09-11',
    author: 'Krishna Varma',
    authorRole:
      'Co-founder at Vasista leading the technical team in building cloud-based products focused on the dairy and agri supply chain.',
    authorAvatar: '/images/blog/krishna-varma.webp',
    authorLinkedIn: 'https://www.linkedin.com/in/kvvarma/',
    category: 'Engineering & Architecture',
    image: '/images/blog/scaling.webp',
    imageAlt: 'Vasista multi-tenant SaaS cloud architecture diagram',
    quote: '“It always seems impossible until it’s done.”',
    excerpt:
      'How Vasista scaled Daily Orders and its dairy SaaS suite to handle millions of daily requests, zero-downtime 24×7 operations, and bursty GPS workloads.',
    blocks: [
      {
        type: 'p',
        text: 'Over the years, some of the largest dairy companies across India and Bangladesh have adopted one or more of Vasista’s SaaS solutions. We have also expanded our dairy product suite with Daily P & I and Daily Farm Pro—mobile-first multi-tenant SaaS platforms that enable dairy companies, chilling center operators, village societies, veterinarians, and farmers to seamlessly manage dairying operations and animal care.',
      },
      {
        type: 'p',
        text: 'Usage across our core products (Milkosoft and Daily Orders) has grown rapidly, with daily traffic volume doubling every year. We support flexible multi-tenant deployment models: dedicated isolated deployments for large Milkosoft enterprises, shared-application separate-database deployments for mid-sized Milkosoft clients, and a shared-application, shared-database multi-tenant architecture for Daily Orders.',
      },
      {
        type: 'p',
        text: 'Because dairy operations run 24×7—with critical dispatch and delivery workflows happening late at night and in the early morning hours—Daily Orders must maintain 24×7×365 availability with virtually zero maintenance downtime windows.',
      },
      { type: 'h2', text: 'Horizontal Data-Tier Partitioning' },
      {
        type: 'p',
        text: 'Daily Orders started as a monolith, so we reworked both the data and application tiers to scale independently with minimal application-code churn. At the data tier, we partitioned schemas by logical entity groupings with targeted denormalization so partitions can run on independent, horizontally replicated database instances.',
      },
      {
        type: 'p',
        text: 'By adding a load-balancing indirection layer inside our ORM configuration, dev and test environments continue to run on a single database instance while production scales horizontally across database instances via configuration alone.',
      },
      { type: 'h2', text: 'Serverless Burst Handling & S3 Asset Storage' },
      {
        type: 'p',
        text: 'As location-based field force and live GPS vehicle tracking workloads introduced massive spikes of short, parallel requests, we offloaded bursty services to AWS Lambda fronted by our Apache web server and AWS API Gateway—preventing vendor lock-in while serving millions of location updates for a few dollars per month. Tens of millions of generated invoices, statements, and field photos are managed on AWS S3.',
      },
      { type: 'h2', text: 'Eliminating Distributed Cache Thrashing' },
      {
        type: 'p',
        text: 'During peak loads, we traced intermittent CPU spikes to distributed ORM object-cache thrashing over ActiveMQ. Benchmarking showed that bypassing the distributed cache in favor of direct low-latency reads against well-sized database caches delivered markedly higher throughput and stability.',
      },
      { type: 'h2', text: 'Embedded Analytics & DevOps Automation' },
      {
        type: 'p',
        text: 'Thousands of daily background jobs orchestrate ERP integrations (Milkosoft, SAP, Tally), half a dozen payment gateways, auto trip-sheet generation, and partitioned S3-to-AWS Athena pipelines powering embedded QuickSight dashboards and AI/ML seasonal demand forecasts. Custom Python CI/CD, health-check, and self-healing monitoring tools allow a lean DevOps team across Akamai and AWS to keep infrastructure reliable and cost-efficient.',
      },
    ],
  },
  {
    slug: 'unlocking-business-success-with-critical-capabilities-for-supply-chain-planning-solutions',
    title: 'Unlocking Business Success with Critical Capabilities for Supply Chain Planning Solutions',
    seoTitle: '15 Critical Capabilities for Supply Chain Planning Solutions | Vasista Blog',
    seoDescription:
      'Explore 15 essential capabilities for modern digital supply chain planning—from real-time visibility and demand forecasting to route and quality management.',
    publishedDate: 'May 10, 2023',
    isoDate: '2023-05-10',
    author: 'Harika Pidikiti',
    authorRole: 'Supply Chain & Product Insights, Vasista Enterprise Solutions',
    category: 'Industry Insights · Supply Chain',
    image: '/images/blog/supply-chain.webp',
    imageAlt: 'Digital supply chain planning capabilities illustration',
    excerpt:
      'As businesses navigate dynamic demand and perishable logistics, these 15 supply chain planning capabilities separate resilient operations from legacy workflows.',
    blocks: [
      {
        type: 'p',
        text: 'As businesses navigate the uncertainties of today’s dynamic market environment, supply chain planning has become a decisive operational capability. Staying competitive requires a comprehensive digital supply chain planning solution that connects procurement, production, inventory, and last-mile fulfillment.',
      },
      { type: 'h2', text: '15 Critical Supply Chain Planning Capabilities' },
      {
        type: 'ul',
        items: [
          'Real-time visibility: Track and monitor the movement of goods and raw materials in real time to enable proactive decision-making.',
          'Predictive analytics: Leverage historical trends and machine learning models to forecast demand, anticipate disruptions, and optimize stock.',
          'Inventory optimization: Balance stock levels against live demand to minimize both stock-outs and excess perishable inventory.',
          'Demand planning: Forecast customer demand accurately to align daily procurement and plant production schedules.',
          'Order management: Capture orders across B2B and D2C channels, automate fulfillment rules, and track order status live.',
          'Supplier management: Coordinate supplier relationships, monitor quality performance, and streamline producer payouts.',
          'Logistics management: Optimize delivery routes, track cold-chain shipments, and manage transporter contracts.',
          'Warehouse management: Streamline storage locations, lot tracking, and dispatch accuracy.',
          'Quality management: Enforce quality checks across inward milk, in-process batches, and regulatory standards (such as FSSAI).',
          'Cost management: Track end-to-end supply chain costs, identify leakage, and protect operating margins.',
          'Sustainability management: Reduce spoilage, paper usage, and fuel waste through route and load optimization.',
          'Risk management: Mitigate operational, seasonal, and supplier disruptions proactively.',
          'Collaboration and communication: Connect farmers, plants, distributors, retailers, and finance teams on shared live data.',
          'Artificial intelligence and machine learning: Automate repetitive planning tasks and sharpen seasonal demand predictions.',
          'Digital twin: Model supply chain flows digitally to test route, capacity, and inventory scenarios.',
        ],
      },
      {
        type: 'p',
        text: 'With a proven track record digitizing some of the largest and most complex dairy supply chains, Vasista empowers enterprises with these capabilities end to end.',
      },
      {
        type: 'p',
        text: 'References: [1] Gartner, “Critical Capabilities for Supply Chain Planning Solutions,” Tim Payne, Amber Salley, John Christoffersen, Pia Orup Lund, 24 February 2021. [2] Gartner, “Magic Quadrant for Supply Chain Planning Solutions,” Amber Salley, Tim Payne, Pia Orup Lund, 22 February 2021.',
      },
    ],
  },
  {
    slug: 'dailyorders',
    title: 'Daily Orders: Building a Multi-Tenant B2B2C Mobile Trade Platform',
    seoTitle: 'Daily Orders: Building a B2B2C Dairy Mobile Trade Platform | Vasista Blog',
    seoDescription:
      'The product journey behind Daily Orders—how Vasista decoupled mobile ordering from ERP into a multi-tenant B2B2C platform handling 1M+ daily requests and RBI-audited UPI payments.',
    publishedDate: 'July 18, 2022',
    isoDate: '2022-07-18',
    author: 'Krishna Varma',
    authorRole:
      'Co-founder at Vasista leading the technical team in building cloud-based products focused on the dairy and agri supply chain.',
    authorAvatar: '/images/blog/krishna-varma.webp',
    authorLinkedIn: 'https://www.linkedin.com/in/kvvarma/',
    category: 'Product Journey',
    image: '/images/blog/daily-orders.webp',
    imageAlt: 'Daily Orders B2B2C supply chain graph connecting OEMs, distributors, retailers, and consumers',
    quote: '“Then, there was neither non-existence nor existence.”',
    excerpt:
      'How inquiries from SAP-run enterprises inspired Vasista to decouple mobile sales from ERP and build Daily Orders into a paperless B2B2C trade network.',
    blocks: [
      {
        type: 'p',
        text: 'As our Cloud Dairy ERP matured, enterprises running third-party ERPs such as SAP approached us asking for our mobile ordering app alone. Even after spending hundreds of thousands of dollars on core ERP rollouts, many large dairies still collected thousands of daily orders in spreadsheets at cut-off times before uploading them for invoicing and trip sheets.',
      },
      {
        type: 'p',
        text: 'Studying downstream distribution revealed two distinct flows: pouch milk typically moves directly from dairy OEMs to retailers/agents and then to households daily, whereas value-added products (cheese, ice cream, paneer) flow through distributors to retailers to consumers—where distributors and retailers aggregate multiple brands with manual orders and heavy cash-collection burdens.',
      },
      { type: 'h2', text: 'Architecting a Multi-Tenant Supply Chain Graph' },
      {
        type: 'p',
        text: 'We extracted our ERP Sales & Distribution module into an independent multi-tenant mobile-first B2B2C platform—originally launched as Suprabhat and quickly renamed Daily Orders for clear, industry-agnostic positioning. Suppliers (OEMs, distributors, or retail agents) onboard their customer nodes by invite, isolate data strictly by Supplier ID, and track primary, secondary, and tertiary sales—including ROI on bottle coolers and freezers placed in retail shops.',
      },
      { type: 'h2', text: 'Flexible Ordering, RBI-Audited UPI & Field Force' },
      {
        type: 'p',
        text: 'Daily Orders supports mixed subscription, cart, and rapid B2B order models; prepaid wallets, post-paid credit-limit checks, and geo-tagged cash collection; multi-slot regional ordering windows; and location-specific crate units of measure. It was also among the earliest non-banking apps in India to clear an RBI-mandated security audit to embed a native UPI SDK, alongside full field force beat tracking.',
      },
      { type: 'h2', text: 'Paperless Overnight Logistics at Scale' },
      {
        type: 'p',
        text: 'We helped one of India’s largest private dairies eliminate thousands of daily dot-matrix printed trip sheets and invoices by putting dispatch, live GPS van arrival tracking for early-morning curbside vendors, and reverse crate ledgers on mobile—scaling past 1 million daily requests, 50,000+ daily orders, and 1 million+ daily GPS points.',
      },
    ],
  },
  {
    slug: 'dairy-cloud-erp',
    title: 'Dairy Cloud ERP: How Milkosoft Was Born',
    seoTitle: 'Dairy Cloud ERP: The Founding Story of Milkosoft | Vasista Blog',
    seoDescription:
      'How co-founders Krishna Varma and Hari Varma started in a Hyderabad basement in 2011 and built Milkosoft into a pioneering SaaS Dairy ERP across India.',
    publishedDate: 'July 7, 2022',
    isoDate: '2022-07-07',
    author: 'Krishna Varma',
    authorRole:
      'Co-founder at Vasista leading the technical team in building cloud-based products focused on the dairy and agri supply chain.',
    authorAvatar: '/images/blog/krishna-varma.webp',
    authorLinkedIn: 'https://www.linkedin.com/in/kvvarma/',
    category: 'Founding Story',
    excerpt:
      'From an Apache OFBiz prototype in a Banjara Hills basement in 2011 to replacing 20-year-old FoxPro systems across major state dairy federations.',
    blocks: [
      {
        type: 'p',
        text: 'Co-founder Hari Varma and I began building a cloud ERP in early 2011 from a modest basement office in Banjara Hills, Hyderabad. Drawing on enterprise software experience in the Bay Area and Hari’s Chartered Accountancy background, we built Indian accounting and HR compliance layers atop Apache OFBiz’s entity and service engine.',
      },
      {
        type: 'p',
        text: 'Pivoting from SMEs to larger enterprises led to our breakthrough with a major state dairy federation looking to replace a 20-year-old FoxPro Sales & Distribution system. We delivered the replacement in under a month, ran a one-month parallel validation across 3,000+ daily orders, and won the mandate to digitize their entire supply chain—christened Milkosoft by the client.',
      },
      { type: 'h2', text: 'Solving Rural Milk Procurement & Pricing' },
      {
        type: 'p',
        text: 'Unlike large western farms, Indian dairies aggregate 1 to 5 litres twice daily from tens of thousands of smallholder farmers across remote villages with spotty connectivity. We engineered direct weighing-scale and milk-analyzer capture, end-to-end Fat/SNF material balancing, and a zero-code pricing engine capable of handling any dairy Fat/SNF rate chart and deduction rule to the exact paisa.',
      },
      {
        type: 'p',
        text: 'When the legacy desktop system suffered an unrecoverable crash right before a fortnightly payout for tens of thousands of farmers, Milkosoft processed the entire district billing seamlessly—turning skeptical operators into our strongest product champions across every district.',
      },
      { type: 'h2', text: 'Recipe Material Balancing, Biometric HR & First Mobile App' },
      {
        type: 'p',
        text: 'Subsequent rollouts added configurable manufacturing templates balancing thousands of raw materials and finished goods, a no-code HR benefits/deductions engine with biometric payroll for large public institutions, and—in 2014—a native Android retailer ordering app built in a single week that proved so popular the client shut down its manual order-taking call center within weeks.',
      },
    ],
  },
];
