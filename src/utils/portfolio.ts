export type ProjectCategory = 'all' | 'business' | 'wellness';

export type ProjectServiceType =
  | 'Architecture & Brand Showcase'
  | 'Business Lead Website'
  | 'Health & Wellness Booking Site'
  | 'AI / Startup Launch Page'
  | 'Direct Inquiry & Booking Setup';

export interface PortfolioProject {
  id: string;
  indexLabel: string;
  client: string;
  title: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  year: string;
  location: string;
  role: string;
  liveUrl: string;
  summary: string;
  highlights: string[];
  recommendedService: ProjectServiceType;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
  /** Used when a project renders as a bespoke typographic/SVG monograph plate */
  monographTag?: string;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverable: string;
  serviceValue: ProjectServiceType;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface GuaranteeItem {
  number: string;
  title: string;
  description: string;
  footnote: string;
}

export interface FaqItem {
  number: string;
  question: string;
  answer: string;
}

export interface InquiryFormValues {
  name: string;
  phone: string;
  email: string;
  service: ProjectServiceType;
  timeline: string;
  message: string;
  honey: string;
}

export interface InquiryValidationErrors {
  name?: string;
  phone?: string;
  email?: string;
}

export const BRAND = {
  name: 'Flameweave Digital',
  founder: 'Fortune Allwell',
  tagline: 'Weave the web. Ignite the brand.',
  whatsappNumber: '+2349059529299',
  whatsappUrl: 'https://wa.me/2349059529299',
  formSubmitEndpoint: 'https://formsubmit.co/ajax/fortuneallwell2020@gmail.com',
  region: 'Remote Worldwide',
};

export const HERO_METRICS = [
  { value: '2+', label: 'Years Designing', note: 'Editorial, business & wellness sites' },
  { value: '10+', label: 'Sites Built', note: 'Custom client websites shipped' },
  { value: '3–7', label: 'Day Delivery', note: 'Focused sprint without bloat' },
  { value: '<1h', label: 'Reply Window', note: 'Direct founder responses' },
];

export const PROJECTS: PortfolioProject[] = [
  {
    id: 'killingsworth-homes',
    indexLabel: '01',
    client: 'Killingsworth Homes',
    title: 'Architectural Property Showcase',
    category: 'business',
    categoryLabel: 'Architecture & Real Estate',
    year: '2026',
    location: 'Sarasota, Winter Park, Longboat Key & Naples, FL',
    role: 'Web Design & Frontend Build',
    liveUrl: 'https://killingsworthhomes.vercel.app',
    summary:
      'An editorial architectural homes and waterfront showcase for Shaunda Killingsworth, tailored to discerning buyers and sellers across Florida’s Gulf Coast.',
    highlights: [
      'Full-bleed property framing designed to let architectural photography breathe',
      'Clear inquiry and private viewing flow with zero checkout friction',
      'Mobile-first speed tuned for buyers browsing from social and email links',
    ],
    recommendedService: 'Architecture & Brand Showcase',
    image: '/src/assets/images/fw_killingsworth_arch_1798221094997.jpg',
    imageAlt:
      'Coastal Florida architectural residence with board-formed concrete, travertine terrace, and glowing infinity pool at twilight',
    featured: true,
  },
  {
    id: 'samanate-construction',
    indexLabel: '02',
    client: 'Samanate Construction Limited',
    title: 'Master Building & Civil Engineering',
    category: 'business',
    categoryLabel: 'Architecture & Engineering',
    year: '2026',
    location: 'Lagos, Nigeria',
    role: 'Web Design & Frontend Build',
    liveUrl: 'https://samanateconstruction.vercel.app',
    summary:
      'An editorial master building and civil engineering website spotlighting structural steel, coastal foundations, and turnkey construction for architects and developers.',
    highlights: [
      'High-authority visual identity built for institutional and developer trust',
      'Structured capability showcase for commercial and coastal builds',
      'Direct consultation and tender inquiry routing',
    ],
    recommendedService: 'Architecture & Brand Showcase',
    image: '/src/assets/images/fw_samanate_monolith_1798221095326.jpg',
    imageAlt:
      'Monumental cantilevered concrete and steel building facade illuminated with warm architectural lighting at dusk',
    featured: true,
  },
  {
    id: 'teoaris-consulting',
    indexLabel: '03',
    client: 'Teoaris Consulting',
    title: 'Executive Strategy & Advisory',
    category: 'business',
    categoryLabel: 'Consulting & B2B',
    year: '2026',
    location: 'Lagos, Nigeria · Africa',
    role: 'Web Design & Frontend Build',
    liveUrl: 'https://teoarisconsult.vercel.app',
    summary:
      'An authoritative editorial presence for Teoaris Consulting, partnering with enterprises, startups, and institutions across Nigeria and Africa on strategy execution and leadership.',
    highlights: [
      'Boardroom-grade typography and calm negative space',
      'Executive advisory positioning aimed at senior decision-makers',
      'Streamlined strategy call inquiry workflow',
    ],
    recommendedService: 'Business Lead Website',
    image: '/src/assets/images/fw_teoaris_boardroom_1798221094785.jpg',
    imageAlt:
      'Dark oak executive boardroom with warm sculptural lighting overlooking a modern city skyline at dusk',
  },
  {
    id: 'dr-spa-wellness',
    indexLabel: '04',
    client: 'Dr Spa Beauty & Wellness',
    title: 'Sanctuary & Treatment Booking',
    category: 'wellness',
    categoryLabel: 'Health & Wellness',
    year: '2026',
    location: '32 First Avenue, Ibara, Abeokuta',
    role: 'Web Design & Frontend Build',
    liveUrl: 'https://drspa.vercel.app',
    summary:
      'A serene luxury wellness website presenting therapeutic massages, facials, and restorative rituals with calm visual pacing and direct appointment inquiries.',
    highlights: [
      'Atmospheric dark-travertine visual tone that evokes quiet calm',
      'Effortless treatment browsing tailored for mobile visitors',
      'One-tap WhatsApp and consultation booking path',
    ],
    recommendedService: 'Health & Wellness Booking Site',
    image: '/src/assets/images/fw_drspa_sanctuary_1798221096249.jpg',
    imageAlt:
      'Serene travertine stone spa arches with candlelit reflecting pool and dark linen towels',
  },
  {
    id: 'orchid-dental',
    indexLabel: '05',
    client: 'Orchid Dental Care',
    title: 'Calm, Transparent Dentistry',
    category: 'wellness',
    categoryLabel: 'Health & Wellness',
    year: '2026',
    location: 'Victoria Island & Lekki Phase 1, Lagos',
    role: 'Web Design & Frontend Build',
    liveUrl: 'https://orchid-dental.vercel.app',
    summary:
      'A gentle, high-trust website serving patients across Victoria Island and Lekki Phase 1, covering cosmetic, restorative, orthodontic, and family dentistry.',
    highlights: [
      'Reassuring alabaster aesthetic crafted to lower patient anxiety',
      'Clear service pathways for cosmetic and restorative care',
      'Immediate mobile appointment and clinic contact setup',
    ],
    recommendedService: 'Health & Wellness Booking Site',
    image: '/src/assets/images/fw_orchid_clinic_1798221095558.jpg',
    imageAlt:
      'Minimalist alabaster plaster dental clinic reception with curved travertine desk and soft morning light',
  },
  {
    id: 'darian-home-services',
    indexLabel: '06',
    client: 'Darian Home Services',
    title: 'CSRA Estate Landscaping',
    category: 'business',
    categoryLabel: 'Home & Estate Services',
    year: '2026',
    location: 'CSRA, United States',
    role: 'Web Design & Full-Stack Build',
    liveUrl: 'https://darianlandscaping.vercel.app',
    summary:
      'A mobile-first lead-generation website for Darian Brown’s landscaping business, showcasing tree pruning, hedge sculpting, planting, and seasonal estate cleanups.',
    highlights: [
      'Before-the-call trust built through crisp twilight garden imagery',
      'Fast, thumb-friendly navigation designed for local searches',
      'Instant quote request form and direct call actions',
    ],
    recommendedService: 'Business Lead Website',
    image: '/src/assets/images/fw_darian_estate_1798221097864.jpg',
    imageAlt:
      'Evening estate walkway bordered by sculpted boxwood hedges and warm recessed amber lighting',
  },
  {
    id: 'iron-oak-tree-service',
    indexLabel: '07',
    client: 'Iron Oak Tree Service',
    title: 'Residential & Commercial Tree Care',
    category: 'business',
    categoryLabel: 'Commercial & Grounds',
    year: '2026',
    location: 'Central Florida, United States',
    role: 'Web Design & Frontend Build',
    liveUrl: 'https://ironoak-treeservice.ai.studio',
    summary:
      'A refined, high-trust website for Iron Oak Tree Service LLC in Central Florida, presenting precision custom trimming, controlled removal, stump grinding, and storm cleanup.',
    highlights: [
      'Confident editorial structure distinguishing an established crew from generic local flyers',
      'Clear breakdown of residential, commercial, and emergency storm response services',
      'Frictionless estimate request flow for property owners',
    ],
    recommendedService: 'Business Lead Website',
    image: '/src/assets/images/ironoak_tree_service_hero.webp',
    imageAlt:
      'Sunlit Central Florida residential lawn framed by a freshly pruned mature live oak tree for Iron Oak Tree Service',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Architecture & Brand Showcases',
    description:
      'Magazine-grade editorial sites for architects, developers, luxury interiors, and creative brands whose work deserves gallery presentation.',
    deliverable: 'Interactive showcase, case study viewer & inquiry routing',
    serviceValue: 'Architecture & Brand Showcase',
  },
  {
    number: '02',
    title: 'Business & Startup Lead Websites',
    description:
      'Sharp, high-authority websites for consulting firms, startups, and growing service companies built to turn attention into qualified inquiries.',
    deliverable: 'Mobile-first conversion layout, quote form & direct contact',
    serviceValue: 'Business Lead Website',
  },
  {
    number: '03',
    title: 'Health & Wellness Booking Sites',
    description:
      'Calm, high-trust websites for clinics, dental practices, and luxury spas engineered around effortless consultation requests and WhatsApp booking.',
    deliverable: 'Service menus, booking link setup & one-tap mobile contact',
    serviceValue: 'Health & Wellness Booking Site',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Scope & Structure',
    description:
      'Map your offer, ideal client, visual direction, and the single booking or inquiry action every page leads toward.',
  },
  {
    number: '02',
    title: 'Editorial & Mobile Design',
    description:
      'Craft calm, high-contrast typography, fluid transitions, and responsive layouts built around how real buyers browse on their phones.',
  },
  {
    number: '03',
    title: 'Launch & Lead Setup',
    description:
      'Ship a fast site wired directly with working quote forms, Calendly or booking links, one-tap WhatsApp, phone, and email.',
  },
];

export const GUARANTEES: GuaranteeItem[] = [
  {
    number: '01',
    title: 'Fast Turnaround',
    description:
      'Clear milestones from structure to launch without agency bloat, so your brand starts converting inquiries sooner.',
    footnote: 'Streamlined 3–7 day workflow',
  },
  {
    number: '02',
    title: 'Mobile-First Speed',
    description:
      'Most first visits happen from Instagram, WhatsApp, or email on a phone. Every effect stays smooth and readable on small screens.',
    footnote: 'Engineered for phone screens first',
  },
  {
    number: '03',
    title: 'Direct One-Tap Contact',
    description:
      'Zero friction when a buyer is ready. Clean forms, WhatsApp, phone call, and booking links sit exactly where decisions happen.',
    footnote: 'Forms, WhatsApp, Call & Booking ready',
  },
];

export const FAQS: FaqItem[] = [
  {
    number: '01',
    question:
      'I already get clients through Instagram, Google Maps, or word of mouth. Will a website actually bring more inquiries?',
    answer:
      'Yes. High-ticket clients almost always check your website before sending a message or booking. An editorial site turns casual referrals into instant trust so fewer people hesitate, ghost, or ask for discounts.',
  },
  {
    number: '02',
    question: 'Most of my clients browse on their phones. How will my site look and feel on mobile?',
    answer:
      'Every Flameweave site is engineered for phone screens first. Typography scales cleanly, touch targets are generous, and subtle motion is tuned so pages feel fast and fluid rather than heavy.',
  },
  {
    number: '03',
    question: 'Can you connect my existing booking link, WhatsApp, or contact forms?',
    answer:
      'Yes. I specialize in direct lead and booking workflows, connecting Calendly, Cal.com, WhatsApp chat links, click-to-call buttons, and direct quote forms straight to your inbox.',
  },
  {
    number: '04',
    question: 'How long does it take to launch, and will I have to pay a monthly agency retainer?',
    answer:
      'Most portfolio, brand, and business sites launch within 3 to 7 days once your copy and photos are ready. There is no forced monthly retainer, and ongoing care is strictly optional.',
  },
  {
    number: '05',
    question: 'How do we get started without risking money upfront?',
    answer:
      'Send over your business name, what you offer, and any links or photos you already have. I can put together a live preview so you can test the look, speed, and mobile feel on your own phone before committing to launch.',
  },
];

export const SERVICE_OPTIONS: ProjectServiceType[] = [
  'Architecture & Brand Showcase',
  'Business Lead Website',
  'Health & Wellness Booking Site',
  'AI / Startup Launch Page',
  'Direct Inquiry & Booking Setup',
];

export const TIMELINE_OPTIONS = [
  'ASAP (3–7 days)',
  'Within 2 weeks',
  'This month',
  'Just exploring options',
];

export function filterProjects(
  projects: PortfolioProject[],
  category: ProjectCategory,
): PortfolioProject[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}

export function getCategoryCounts(projects: PortfolioProject[]): Record<ProjectCategory, number> {
  return {
    all: projects.length,
    business: projects.filter((p) => p.category === 'business').length,
    wellness: projects.filter((p) => p.category === 'wellness').length,
  };
}

export function validateInquiry(values: InquiryFormValues): InquiryValidationErrors {
  const errors: InquiryValidationErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  const cleanedPhone = values.phone.replace(/[^\d+]/g, '');
  if (!values.phone.trim()) {
    errors.phone = 'Please enter your phone or WhatsApp number.';
  } else if (cleanedPhone.replace(/\D/g, '').length < 7) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }

  const email = values.email.trim();
  if (email.length > 0) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailPattern.test(email)) {
      errors.email = 'Please enter a valid email address or leave this blank.';
    }
  }

  return errors;
}

export function hasValidationErrors(errors: InquiryValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function formatInquiryBrief(values: InquiryFormValues): string {
  const lines = [
    `New Website Inquiry: Flameweave Digital`,
    `Name: ${values.name.trim()}`,
    `Phone / WhatsApp: ${values.phone.trim()}`,
    values.email.trim() ? `Email: ${values.email.trim()}` : null,
    `Service: ${values.service}`,
    `Timeline: ${values.timeline}`,
    values.message.trim() ? `Details: ${values.message.trim()}` : null,
  ].filter(Boolean);
  return lines.join('\n');
}

export function buildWhatsAppInquiryUrl(values: InquiryFormValues): string {
  const brief = formatInquiryBrief(values);
  return `${BRAND.whatsappUrl}?text=${encodeURIComponent(brief)}`;
}

export function formatProjectCounter(index: number, total: number): string {
  const current = String(index + 1).padStart(2, '0');
  const max = String(total).padStart(2, '0');
  return `${current} / ${max}`;
}

export const CINEMA_ASSETS = {
  heroSculpture: '/src/assets/images/fw_v2_hero_sculpture_1798222055744.jpg',
  handsOrb: '/src/assets/images/fw_v2_hands_orb_1798222056794.jpg',
  galleryHall: '/src/assets/images/fw_v2_gallery_hall_1798222055832.jpg',
  monolithWireframe: '/src/assets/images/fw_v2_monolith_wireframe_1798222056980.jpg',
  founderPortrait: '/src/assets/images/founder_portrait_hd_1798241923501.jpg',
};

export interface CinemaChapter {
  number: string;
  eyebrow: string;
  headline: string;
  body: string;
}

export const CINEMA_CHAPTERS: CinemaChapter[] = [
  {
    number: '01',
    eyebrow: 'First Impression',
    headline: 'Buyers decide your worth in three seconds.',
    body: 'Before they read a single sentence, your atmosphere tells them whether you belong in the luxury tier or the discount pile.',
  },
  {
    number: '02',
    eyebrow: 'Craft Over Clutter',
    headline: 'Templates blend in. Presence commands trust.',
    body: 'Every frame uses disciplined design, luminous photography, and weighted motion so your work feels like an exhibition, never a flyer.',
  },
  {
    number: '03',
    eyebrow: 'Zero Friction',
    headline: 'One unmistakable path: inquiry & booking.',
    body: 'No bloated checkout walls. Every screen leads cleanly toward a private quote form, booking link, or direct one-tap conversation.',
  },
];

export function wrapIndex(index: number, length: number): number {
  if (length <= 0) return 0;
  return ((index % length) + length) % length;
}

/**
 * Shortest signed distance around a circular carousel so side cards smoothly
 * fan out left (-1, -2) and right (+1, +2) around the centered active slide.
 */
export function getRelativeCarouselOffset(
  index: number,
  activeIndex: number,
  length: number,
): number {
  if (length <= 0) return 0;
  let delta = index - activeIndex;
  const half = length / 2;
  if (delta > half) delta -= length;
  if (delta < -half) delta += length;
  return delta;
}

export function getScrollChapter(progress: number, totalChapters: number): number {
  if (totalChapters <= 0) return 0;
  const clamped = Math.max(0, Math.min(0.9999, progress));
  return Math.floor(clamped * totalChapters);
}
