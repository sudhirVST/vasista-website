export interface EventItem {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  dateDisplay: string;
  isoDate: string;
  bannerImage: string;
  bannerAlt: string;
  summary: string;
  paragraphs: string[];
  highlights?: { title: string; points: string[] }[];
  speakers?: { name: string; role: string; org: string; image: string }[];
  gallery?: { src: string; alt: string }[];
  downloads?: { label: string; href: string; note?: string }[];
  externalDeckUrl?: string;
  statusNote?: string;
}

export const EVENTS: EventItem[] = [
  {
    slug: 'member-of-ifcci',
    title: 'Vasista Joins Indo-French Chamber of Commerce & Industry (IFCCI)',
    seoTitle: 'Vasista Joins IFCCI Business Networking Forum | Vasista Events',
    seoDescription:
      'Vasista Enterprise Solutions Pvt. Ltd. becomes an official member of the Indo-French Chamber of Commerce & Industry (IFCCI).',
    dateDisplay: 'June 6, 2024',
    isoDate: '2024-06-06',
    bannerImage: '/images/events/ifcci-2024.webp',
    bannerAlt: 'Vasista official membership announcement banner for Indo-French Chamber of Commerce and Industry',
    summary:
      'Vasista Enterprise Solutions Pvt. Ltd. became an official member of the Indo-French Chamber of Commerce & Industry (IFCCI) Business Networking Forum.',
    paragraphs: [
      'We are pleased to share that Vasista Enterprise Solutions Pvt. Ltd. is an official member of the Indo-French Chamber of Commerce & Industry (IFCCI) for its Business Networking Forum.',
      'Joining IFCCI opens new opportunities to connect, collaborate, and innovate within the Indo-French enterprise and agri-food technology ecosystem.',
      'Our team has actively participated in IFCCI networking forums, representing Vasista alongside industry leaders to explore partnerships and contribute to the Indo-French business community.',
    ],
  },
  {
    slug: 'world-milk-day-2024',
    title: 'World Milk Day 2024 — Focused on Nutritional Values of Milk',
    seoTitle: 'World Milk Day 2024 Community Celebration | Vasista Events',
    seoDescription:
      'Vasista partnered with Common School Association and Heritage Foods to celebrate World Milk Day 2024 with student farm visits and dairy nutrition education.',
    dateDisplay: 'June 1, 2024',
    isoDate: '2024-06-01',
    bannerImage: '/images/events/world-milk-day-2024.webp',
    bannerAlt: 'Vasista World Milk Day 2024 community celebration banner',
    summary:
      'Vasista collaborated with Common School Association and Heritage Foods for hands-on student farm visits, nutrition posters, and interactive farm-to-doorstep displays.',
    paragraphs: [
      'To celebrate World Milk Day 2024 meaningfully, Vasista partnered with the Common School Association—led by Mrs. Renuka Devi—a vibrant learning center dedicated to educating children from underprivileged families, alongside leading dairy brand Heritage Foods.',
      'Students formed three project groups: exploring the history of dairy farming, designing informative posters on the nutritional benefits of milk, and spending an immersive day at a local dairy farm where they fed cattle, helped clean farm floors, and learned about hygienic milking directly from experienced farmers.',
      'On the day of the celebration, Heritage Foods shared milkshakes, sweets, and ice creams while Vasista set up interactive educational displays demonstrating the complete journey from village milk collection to doorstep delivery.',
    ],
    gallery: [
      { src: '/images/events/md24-1.webp', alt: 'Students participating in World Milk Day 2024 activities' },
      { src: '/images/events/md24-2.webp', alt: 'World Milk Day 2024 interactive dairy nutrition presentation' },
      { src: '/images/events/md24-3.webp', alt: 'Children and Vasista team during World Milk Day 2024 celebration' },
      { src: '/images/events/md24-4.webp', alt: 'Dairy products and student poster showcase on World Milk Day 2024' },
    ],
    downloads: [
      {
        label: 'A Day in a Local Dairy Farm (PDF, 324 KB)',
        href: '/downloads/A-Day-in-Local-Dairy-Farm.pdf',
      },
      {
        label: 'Story of Milk Day Celebrations (ODT Document, 474 KB)',
        href: '/downloads/Story-of-Milk-Day-celebrations-.odt',
      },
    ],
  },
  {
    slug: 'ida-conference-2024',
    title: '50th Golden Jubilee Dairy Industry Conference (IDA 2024)',
    seoTitle: 'IDA Conference 2024 — Golden Jubilee Dairy Conference | Vasista',
    seoDescription:
      'Vasista commemorated a decade of dairy supply chain expertise at the 2024 Golden Jubilee Indian Dairy Association (IDA) Conference.',
    dateDisplay: 'March 4, 2024',
    isoDate: '2024-03-04',
    bannerImage: '/images/events/ida-2024.webp',
    bannerAlt: 'Vasista at the 50th Golden Jubilee IDA Dairy Industry Conference 2024',
    summary:
      'Vasista presented “Revolutionizing Dairy Supply Chain Operations Using Vasista’s Cloud Solutions” at the 50th Golden Jubilee Dairy Industry Conference.',
    paragraphs: [
      'Vasista commemorated ten years of dairy technology leadership at the 2024 Golden Jubilee Dairy Industry Conference (DIC). Our session on “Revolutionizing Dairy Supply Chain Operations Using Vasista’s Cloud Solutions” was warmly received by dairy leaders across the country.',
      'At this milestone conference—with the Indian dairy sector reporting 6% annual growth—Vasista highlighted both cloud digitization across farm-to-consumer supply chains and our shared responsibility toward animal welfare and sustainable rural livelihoods.',
    ],
    gallery: [
      { src: '/images/events/ida-photo-1.webp', alt: 'Vasista booth and team at IDA Dairy Industry Conference 2024' },
      { src: '/images/events/ida-photo-2.webp', alt: 'Industry delegates visiting Vasista at IDA Conference 2024' },
      { src: '/images/events/ida-photo-3.webp', alt: 'Vasista presentation session at Golden Jubilee IDA Conference 2024' },
    ],
  },
  {
    slug: 'international-womens-day-2024',
    title: 'International Women’s Day 2024',
    seoTitle: 'International Women’s Day 2024 Celebration | Vasista Events',
    seoDescription:
      'Vasista celebrated International Women’s Day 2024 with team members and guests from Heritage Foods and KITE Telangana.',
    dateDisplay: 'March 8, 2024',
    isoDate: '2024-03-08',
    bannerImage: '/images/events/womens-day-2024.webp',
    bannerAlt: 'Vasista International Women’s Day 2024 celebration banner',
    summary:
      'Vasista women team members gathered in person with industry guests from Heritage Foods and KITE (Telangana Government) to celebrate International Women’s Day 2024.',
    paragraphs: [
      'Women team members across Vasista came together for an in-person celebration on International Women’s Day 2024—reconnecting colleagues and welcoming special guests Ms. Bindu from Heritage Foods and Ms. Sravani from KITE (Government of Telangana).',
      'Over a celebratory lunch, participants shared career experiences, lessons learned from their mothers, and practical ways to advance environmental sustainability.',
    ],
    gallery: [
      { src: '/images/events/wd24-1.webp', alt: 'Vasista team members at International Women’s Day 2024 gathering' },
      { src: '/images/events/wd24-2.webp', alt: 'Group celebration lunch on International Women’s Day 2024' },
      { src: '/images/events/wd24-3.webp', alt: 'Team interaction during Women’s Day 2024 event' },
      { src: '/images/events/wd24-4.webp', alt: 'Women’s Day 2024 commemorative photo session' },
    ],
    downloads: [
      {
        label: 'Best of Her — Women’s Day Brochure (PDF, 16.9 MB)',
        href: '/downloads/Womens-Day-Brochure-final.pdf',
      },
    ],
  },
  {
    slug: 'deet-job-fair-in-2024',
    title: 'DEET Job Fair 2024',
    seoTitle: 'DEET Job Fair 2024 Campus Recruitment | Vasista Events',
    seoDescription:
      'Vasista participated as a recruiting technology employer at the February 29, 2024 DEET Job Fair at Sai Sudheer Degree and PG College, ECIL.',
    dateDisplay: 'February 29, 2024',
    isoDate: '2024-02-29',
    bannerImage: '/images/events/deet-2024.webp',
    bannerAlt: 'Vasista recruitment team at DEET Job Fair 2024 in ECIL Hyderabad',
    summary:
      'Vasista participated as a recruiting technology company at the DEET Job Fair at Sai Sudheer Degree and PG College in ECIL, Hyderabad.',
    paragraphs: [
      'Attending the 2024 DEET Job Fair at Sai Sudheer Degree and PG College in ECIL enabled Vasista—represented by Neelima (HR Executive) and Vamshi Krishna (Trainee Software Developer)—to connect directly with graduating engineering and degree talent.',
      'The job fair served as a bridge between academia and industry, introducing students to career and internship paths in cloud ERP and supply chain software engineering.',
    ],
  },
  {
    slug: 'vasista-10th-anniversary',
    title: 'Vasista 10th Anniversary Celebration',
    seoTitle: 'Vasista 10th Anniversary — Four Quadrants of Growth | Vasista Events',
    seoDescription:
      'Co-founder Hari Varma outlines Vasista’s decade of growth across Technology, Domain, Commercials, and Markets on Vasista’s 10th Anniversary.',
    dateDisplay: 'August 14, 2023',
    isoDate: '2023-08-14',
    bannerImage: '/images/events/anniversary-10th.webp',
    bannerAlt: 'Vasista 10th Anniversary commemorative banner',
    summary:
      'Co-founder Hari Varma addressed employees and thanked customers while outlining Vasista’s strategic vision across Technology, Domain, Commercials, and Markets.',
    paragraphs: [
      'On August 14, 2023, Vasista celebrated ten years of building digital infrastructure for the dairy industry. Co-founder and Director Mr. Hari Varma addressed the team on Vasista’s achievements across four strategic quadrants and the roadmap ahead.',
    ],
    highlights: [
      {
        title: '1. Technology Quadrant',
        points: [
          'Continuous investment in cloud architecture, resilience, and product innovation.',
          'Adding AI and ML capabilities to optimize dairy and supply chain operations.',
        ],
      },
      {
        title: '2. Domain Quadrant',
        points: [
          'Solving end-to-end dairy challenges from farmer relations to quality control and cold-chain transit.',
          'Expanding farmer digitization through Daily Farm Pro across domestic and international markets.',
        ],
      },
      {
        title: '3. Commercials Quadrant',
        points: [
          'Sustained growth powered by employee dedication and measurable customer ROI through continuous innovation.',
        ],
      },
      {
        title: '4. Markets Quadrant',
        points: [
          'Expanding Vbiz supply chain capabilities into adjacent FMCG and modern trade sectors alongside system-integrator alliances.',
        ],
      },
    ],
  },
  {
    slug: 'world-milk-day',
    title: 'World Milk Day 2023',
    seoTitle: 'World Milk Day 2023 Tribute to Dairy Farmers | Vasista Events',
    seoDescription:
      'Honoring dairy farmers, processors, transporters, retailers, and supply chain teams on World Milk Day (June 1, 2023).',
    dateDisplay: 'June 1, 2023',
    isoDate: '2023-06-01',
    bannerImage: '/images/events/world-milk-day-2023-full.webp',
    bannerAlt: 'Vasista World Milk Day 2023 banner featuring children of Vasista employees',
    summary:
      'Honoring farmers, collection centers, dairy plant staff, drivers, and retailers who bring fresh milk from farm to doorstep every day.',
    paragraphs: [
      'On World Milk Day (June 1, 2023), Vasista honored the people behind every glass of milk—from smallholder farmers and village collection operators to milk processors, drivers, distributors, and retailers.',
      'We remain grateful to empower these resilient supply chains with digital tools that bring transparency, speed, and reliability to millions of households every day. (Note: The children featured in our World Milk Day banner are children of Vasista team members.)',
    ],
  },
  {
    slug: 'world-environment-day',
    title: 'World Environment Day Plantation Drive — 2023',
    seoTitle: 'World Environment Day Plantation Drive | Vasista Events',
    seoDescription:
      'Vasista Enterprise Solutions supported Project Hasiru Sankalpa through tree plantation initiatives for World Environment Day 2023.',
    dateDisplay: 'June 5, 2023 (Planted Nov 16, 2022)',
    isoDate: '2023-06-05',
    bannerImage: '/images/events/world-env-day-2023.webp',
    bannerAlt: 'Vasista World Environment Day 2023 plantation drive banner',
    summary:
      'Vasista contributed to Project Hasiru Sankalpa through a Guava tree plantation initiative recorded under Tree ID 2995404.',
    paragraphs: [
      'As part of our commitment to environmental stewardship, Vasista Enterprise Solutions Pvt. Ltd. participated in Project Hasiru Sankalpa (Tree ID: 2995404 · Species: Guava · Planted Date: November 16, 2022 · Coordinates: 15.3147° N, 76.8425° E).',
    ],
  },
  {
    slug: 'international-womens-day',
    title: 'International Women’s Day 2023 Webinar — Women Leaders in Dairy & FinTech',
    seoTitle: 'Women Leaders in Dairy & FinTech Webinar (2023) | Vasista Events',
    seoDescription:
      'Archive of Vasista’s March 15, 2023 International Women’s Day webinar featuring women leaders from Mother Dairy, AWS, KMF, Cashfree, Lactalis India, and NASSCOM.',
    dateDisplay: 'March 15, 2023 · 11:30 AM – 1:00 PM IST',
    isoDate: '2023-03-15',
    bannerImage: '/images/events/womens-day-2023.webp',
    bannerAlt: 'Vasista International Women’s Day 2023 Dairy and FinTech webinar banner',
    statusNote: 'Past Webinar Archive — This live webinar concluded on March 15, 2023.',
    summary:
      'A sector-specific panel celebrating women leaders driving digital platforms and FinTech growth across the Indian dairy industry.',
    paragraphs: [
      'To mark International Women’s Day 2023, Vasista hosted an industry webinar titled “Sector-Specific Platform for the Dairy Industry and FinTech-Driven Growth,” bringing together six accomplished women leaders across dairy enterprises, cloud infrastructure, digital payments, and technology research.',
    ],
    speakers: [
      {
        name: 'Ms. Annie Mathew',
        role: 'Chief Information Officer (CIO)',
        org: 'Mother Dairy Fruit & Vegetable Pvt Ltd',
        image: '/images/events/speaker-annie.webp',
      },
      {
        name: 'Ms. Anubhuti Singh',
        role: 'Strategic Alliance Leader',
        org: 'Amazon Web Services (AWS)',
        image: '/images/events/speaker-anubhuti.webp',
      },
      {
        name: 'Ms. Padmavathi',
        role: 'Managing Director',
        org: 'Chikkaballapur Milk Union (Karnataka)',
        image: '/images/events/speaker-padmavathi.webp',
      },
      {
        name: 'Ms. Aditi Olemann',
        role: 'Director — New Initiatives',
        org: 'Cashfree Payments',
        image: '/images/events/speaker-aditi.webp',
      },
      {
        name: 'Ms. Anjali Vaidya',
        role: 'General Manager, IT',
        org: 'Lactalis India',
        image: '/images/events/speaker-anjali.webp',
      },
      {
        name: 'Ms. Diksha Nerurkar',
        role: 'Deputy Director — Research',
        org: 'NASSCOM',
        image: '/images/events/speaker-diksha.webp',
      },
    ],
  },
];

// World Food India 2024 card on /events/ had no standalone article page on vasista.in (was miswired to /member-of-ifcci/)
export const EXTRA_EVENT_HIGHLIGHT = {
  title: 'World Food India — 2024',
  dateDisplay: '2024',
  bannerImage: '/images/events/wfi-2024.webp',
  bannerAlt: 'Vasista Co-founder Hari Varma at World Food India 2024',
  summary: 'Vasista participated in World Food India 2024, showcasing digital dairy and agri supply chain solutions.',
};
