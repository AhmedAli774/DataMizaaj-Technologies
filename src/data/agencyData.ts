export type ServiceCategory = 'web-seo' | 'design-social';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
}

export interface CaseStudy {
  id: string;
  client: string;
  sector: string;
  serviceLine: string;
  metric: string;
  timeframe: string;
  summary: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

export const COMPANY_INFO = {
  name: 'DataMizaaj Technologies',
  phoneDisplay: '+9203054452631',
  phoneHref: 'tel:+9203054452631',
  email: 'Hr@datamizaajtechnologies.com',
  emailHref: 'mailto:Hr@datamizaajtechnologies.com',
  address: 'Office 14, 2nd Floor, Commercial Plaza, Model Town Link Road, Lahore, Pakistan',
  shortAddress: 'Model Town Link Road, Lahore',
  hours: 'Mon – Sat · 9:00 AM – 6:30 PM PKT',
  mapCenter: {lat: 31.46976, lng: 74.3179},
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Model+Town+Link+Road+Lahore+Pakistan',
};

export const HERO_MEDIA = {
  image: '/src/assets/images/hero_datamizaaj_studio_1797231019841.jpg',
  alt: 'DataMizaaj Technologies modern engineering and design workspace with natural daylight',
};

export const STUDIO_METRICS = [
  {value: '60+', label: 'Web Platforms & Stores Shipped'},
  {value: '140%', label: 'Median Organic Traffic Lift'},
  {value: '99.2%', label: 'Core Web Vitals Pass Rate'},
  {value: '4.2x', label: 'Average Paid Campaign ROAS'},
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    title: 'Website Development',
    category: 'web-seo',
    categoryLabel: 'Engineering & Platforms',
    summary:
      'Custom corporate websites, e-commerce storefronts, and full-stack React web applications built for fast load speeds, security, and clear conversion paths.',
    deliverables: [
      'Custom React, Next.js & TypeScript frontends',
      'Responsive business & SaaS landing systems',
      'E-commerce checkout & CMS integration',
      'Clean technical architecture & speed tuning',
    ],
    image: '/src/assets/images/service_web_engineering_1797231018838.jpg',
    imageAlt: 'Laptop and ultrawide monitor displaying structured website engineering wireframes',
    featured: true,
  },
  {
    id: 'seo',
    number: '02',
    title: 'Search Engine Optimization',
    category: 'web-seo',
    categoryLabel: 'Search & Organic Growth',
    summary:
      'Technical site audits, structured schema markup, local Model Town and national search positioning, and high-intent content planning that earns qualified traffic.',
    deliverables: [
      'Technical crawlability & Core Web Vitals fixes',
      'Local Google Business & regional keyword targeting',
      'On-page architecture & Schema.org markup',
      'Monthly ranking & lead attribution reporting',
    ],
    image: '/src/assets/images/service_seo_growth_1797231020717.jpg',
    imageAlt: 'Tablet showing upward search visibility and organic click growth charts',
  },
  {
    id: 'graphic-design',
    number: '03',
    title: 'Graphic Design',
    category: 'design-social',
    categoryLabel: 'Brand Systems & Visuals',
    summary:
      'Distinctive logos, cohesive visual identity guidelines, packaging, and digital ad creatives engineered to make your brand immediately recognizable.',
    deliverables: [
      'Custom logo marks & full brand guidelines',
      'Typography, color systems & stationery suites',
      'UI/UX interfaces & interactive prototypes',
      'High-conversion social & print ad collateral',
    ],
    image: '/src/assets/images/service_graphic_branding_1797231020255.jpg',
    imageAlt: 'Minimalist brand identity stationery, grid layouts, and blue slate color swatches',
  },
  {
    id: 'social-media-marketing',
    number: '04',
    title: 'Social Media Marketing',
    category: 'design-social',
    categoryLabel: 'Campaigns & Audience Growth',
    summary:
      'Targeted Meta, Instagram, and LinkedIn campaign management combining consistent creative production, audience segmentation, and measurable cost-per-lead control.',
    deliverables: [
      'Monthly content calendars & short-form creatives',
      'Meta Ads & LinkedIn lead-generation funnels',
      'Audience retargeting & A/B creative testing',
      'Transparent weekly spend and ROI tracking',
    ],
    image: '/src/assets/images/service_social_campaigns_1797231022303.jpg',
    imageAlt: 'Smartphone displaying structured social media campaign grid next to camera lens',
    featured: true,
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    client: 'Al-Noor Diagnostics & Clinics',
    sector: 'Healthcare · Lahore',
    serviceLine: 'Website Development & Local SEO',
    metric: '+185% Patient Bookings',
    timeframe: 'in 5 Months',
    summary:
      'Replaced a slow legacy site with a streamlined appointment portal and local search architecture, bringing online bookings from 140 to 400+ monthly.',
  },
  {
    id: 'case-2',
    client: 'Khaas Loom Apparel',
    sector: 'Retail E-Commerce',
    serviceLine: 'Graphic Design & Social Media Marketing',
    metric: '3.9x Ad Spend Return',
    timeframe: 'Q3 Seasonal Launch',
    summary:
      'Crafted a refreshed visual identity, seasonal lookbook creatives, and segmented Meta retargeting campaigns that lifted repeat checkout rate by 42%.',
  },
  {
    id: 'case-3',
    client: 'Crescent Logistics Group',
    sector: 'B2B Supply Chain',
    serviceLine: 'Web Platform & Technical SEO',
    metric: '0.9s First Contentful Paint',
    timeframe: 'Post-Launch Audit',
    summary:
      'Rebuilt the corporate quote engine with structured service pages and schema, securing top-3 organic rankings across 18 regional freight keywords.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Audit',
    description:
      'We inspect your current website, search visibility, visual assets, and competitor landscape to isolate high-leverage bottlenecks.',
  },
  {
    number: '02',
    title: 'Architecture & Identity',
    description:
      'Our designers and engineers map page flows, brand typography, and campaign messaging before writing a single line of production code.',
  },
  {
    number: '03',
    title: 'Engineering & Creative Launch',
    description:
      'Clean, responsive builds, crisp visual collateral, and structured analytics tracking go live together on a predictable schedule.',
  },
  {
    number: '04',
    title: 'Search & Campaign Scaling',
    description:
      'Continuous SEO refinement, creative testing, and conversion reporting keep cost-per-acquisition trending down month after month.',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      'DataMizaaj Technologies rebuilt our web storefront and restructured our SEO from scratch. Within four months our qualified inbound inquiries doubled without increasing ad spend.',
    author: 'Tariq Mahmood',
    role: 'Managing Director',
    company: 'Crescent Logistics Group',
  },
  {
    quote:
      'Their Model Town team delivered our complete brand identity and social launch creatives ahead of schedule. Every campaign asset looked cohesive and drove measurable store visits.',
    author: 'Ayesha Siddiqui',
    role: 'Founder',
    company: 'Khaas Loom Studio',
  },
];
