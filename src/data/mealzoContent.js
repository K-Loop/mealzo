export const BRAND = {
  name: 'Mealzo Foods & Beverages',
  registeredName: 'Mealzo Food and Beverages',
  tagline: 'GOOD FOOD. CONNECTED BETTER.',
  closingStatement: 'GOOD FOOD. BRIGHTER TOMORROWS.',
  location: 'Chennai',
  serviceArea: 'Pan India',
  phone: '9840500715',
  phoneHref: 'tel:+919840500715',
  email: 'info@mealzofnb.com',
  website: 'mealzofnb.com',
  websiteUrl: 'https://mealzofnb.com',
  instagramHandle: '/mealzo',
  instagramUrl: 'https://www.instagram.com/mealzo',
  // Configurable via environment variables; left empty rather than invented
  linkedInUrl: import.meta.env.VITE_LINKEDIN_URL || '',
  youtubeUrl: import.meta.env.VITE_YOUTUBE_URL || '',
  enquiryEndpoint: import.meta.env.VITE_ENQUIRY_ENDPOINT || '/api/enquiries',
};

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'Industries', href: '#industries' },
  { label: 'Partners', href: '#partners' },
  { label: 'Contact', href: '#contact' },
];

export const SEQUENCE_CHAPTERS = [
  {
    id: 'scene-1',
    range: [0, 0.25],
    eyebrow: '01 / THE FOUNDATION',
    headline: 'ONE POINT OF ACCESS.',
    caption: 'Every corporate kitchen, dining table, and culinary brief unified under a single dedicated desk.',
  },
  {
    id: 'scene-2',
    range: [0.25, 0.5],
    eyebrow: '02 / CURATED VARIETY',
    headline: 'INFINITE DINING POSSIBILITIES.',
    caption: 'From artisanal daily lunch boxes to multi-cuisine executive buffets crafted to order.',
  },
  {
    id: 'scene-3',
    range: [0.5, 0.75],
    eyebrow: '03 / THE ECOSYSTEM',
    headline: 'ONE CONNECTED FOOD NETWORK.',
    caption: 'Vetted restaurants, cloud kitchens, caterers, and specialty beverage houses working in concert.',
  },
  {
    id: 'scene-4',
    range: [0.75, 1.01],
    eyebrow: '04 / WORKPLACE HOSPITALITY',
    headline: 'BUILT FOR BETTER WORKPLACES.',
    caption: 'Consistent quality, disciplined hygiene, and punctual delivery at institutional scale.',
  },
];

export const ECOSYSTEM_NODES = {
  clients: {
    title: 'Clients',
    subtitle: 'Demand & Dining Brief',
    description: 'Share headcount, budget, dietary preferences, and delivery cadence.',
    items: ['Workplaces', 'Events', 'Institutions'],
  },
  partners: {
    title: 'Partner Network',
    subtitle: 'Curated Culinary Supply',
    description: 'Prepares and packages fresh, high-grade meals to Mealzo standards.',
    items: [
      'Restaurants',
      'Cloud Kitchens',
      'Caterers',
      'Bakeries',
      'Specialty Beverage Vendors',
    ],
  },
};

export const SERVICES = [
  {
    number: '01',
    slug: 'daily-corporate-meals',
    label: 'DAILY CORPORATE MEALS',
    headline: 'Better Meals. Better Workdays.',
    description:
      'Recurring lunch programs and cafeteria solutions for modern workplaces.',
    features: [
      'Nutritious and balanced menus',
      'Customizable meal plans',
      'Hassle-free daily delivery',
    ],
    tone: 'dark',
  },
  {
    number: '02',
    slug: 'corporate-catering',
    label: 'CORPORATE CATERING',
    headline: 'Make Every Gathering Memorable.',
    description:
      'Professional food and catering experiences for conferences, board meetings, team celebrations and corporate events.',
    features: [
      'Tailored menus and themes',
      'Professional setup and service',
      'Seamless coordination',
    ],
    tone: 'emerald',
  },
  {
    number: '03',
    slug: 'snacks-beverages',
    label: 'SNACKS & BEVERAGE HUB',
    headline: 'Small Breaks. Better Experiences.',
    description:
      'Artisanal tea, coffee, bakery boxes and reception snacks for everyday workplace needs and meetings.',
    features: [
      'Tea, coffee and premium beverages',
      'Fresh bakery and snack boxes',
      'Perfect for meetings and events',
    ],
    tone: 'ivory',
  },
  {
    number: '04',
    slug: 'bulk-institutional',
    label: 'BULK & INSTITUTIONAL ORDERS',
    headline: 'Scale Your Food Operations.',
    description:
      'High-capacity catering and multi-department orders with consistent quality and reliable fulfilment.',
    features: [
      'Large-volume capabilities',
      'Standardized quality and packaging',
      'On-time, multi-location delivery',
    ],
    tone: 'dark',
  },
  {
    number: '05',
    slug: 'multi-vendor-sourcing',
    label: 'BESPOKE MULTI-VENDOR SOURCING',
    headline: 'Many Kitchens. One Seamless Experience.',
    description:
      'Combining specialized cuisines from multiple trusted partners under one coordinated food solution.',
    features: [
      'South Indian, North Indian, Continental and Asian cuisines',
      'Vetted food partners',
      'One coordinated order and point of contact',
    ],
    tone: 'emerald',
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'UNDERSTAND',
    description:
      'Understand your requirements, budget, headcount, dietary preferences and schedule.',
  },
  {
    step: '02',
    title: 'MATCH',
    description:
      'Select the ideal food partner from our curated network.',
  },
  {
    step: '03',
    title: 'COORDINATE',
    description:
      'Centralize quotations, scheduling, communication and order coordination.',
  },
  {
    step: '04',
    title: 'FULFIL',
    description:
      'Ensure reliable preparation, safe packaging and punctual delivery.',
  },
  {
    step: '05',
    title: 'FOLLOW-UP',
    description:
      'Quality checks, direct feedback and continuous service optimization.',
  },
];

export const INDUSTRIES = [
  {
    id: 'it-parks',
    title: 'IT & Business Parks',
    summary: 'Daily meals for large teams',
    detail: 'Structured rotating menus and multi-shift cafeteria coordination built for high-density corporate campuses.',
  },
  {
    id: 'tech-campuses',
    title: 'Tech Campuses',
    summary: 'Healthy and varied dining options',
    detail: 'Balanced nutrition programs, regional culinary diversity, and artisanal break counters for fast-moving teams.',
  },
  {
    id: 'coworking',
    title: 'Coworking Spaces',
    summary: 'Flexible meal solutions',
    detail: 'Modular snack boxes, coffee programs, and pop-up lunch desks tailored to dynamic member communities.',
  },
  {
    id: 'hospitals',
    title: 'Hospitals',
    summary: 'Nutritious meals for staff and visitors',
    detail: 'Hygienic, standardized, round-the-clock culinary supply engineered for clinical staff and visitor lounges.',
  },
  {
    id: 'events',
    title: 'Event Organizers',
    summary: 'Catering for conferences, celebrations and events',
    detail: 'End-to-end buffet architecture, VIP hospitality plating, and synchronized multi-vendor event execution.',
  },
];

export const ADVANTAGES = [
  {
    id: 'single-contact',
    title: 'SINGLE POINT OF CONTACT',
    description:
      'One dedicated manager for quotations, delivery coordination and payments.',
  },
  {
    id: 'culinary-variety',
    title: 'UNMATCHED CULINARY VARIETY',
    description:
      'Diverse cuisines and price tiers from a curated network.',
  },
  {
    id: 'food-safety',
    title: 'VETTED FOOD SAFETY',
    description:
      'Strict onboarding criteria for licences, hygiene and kitchen consistency.',
  },
  {
    id: 'reliable-service',
    title: 'RELIABLE SERVICE',
    description:
      'Consistent quality and on-time delivery.',
  },
  {
    id: 'transparent-partnership',
    title: 'TRANSPARENT PARTNERSHIP',
    description:
      'Clear pricing, communication and long-term collaboration.',
  },
];

export const ORGANIZATION_SERVICES = [
  'Daily Corporate Meals',
  'Corporate Catering',
  'Snacks & Beverages',
  'Bulk Orders',
  'Multi-Vendor Sourcing',
  'Other',
];

export const PARTNER_CATEGORIES = [
  'Restaurant',
  'Cloud Kitchen',
  'Caterer',
  'Bakery',
  'Beverage Vendor',
  'Other',
];
