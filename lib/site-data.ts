export type ServiceIconName =
  | 'architectural'
  | 'construction'
  | 'interior'
  | 'planning'
  | 'structural'
  | 'renovation'
  | 'development';

export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  description: string;
  deliverables: string[];
  icon: ServiceIconName;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface GoogleReviewItem {
  quote: string;
  author: string;
  context: string;
  rating: number;
  source: string;
}

const WHATSAPP_NUMBER = '9779847475983';
const WHATSAPP_DEFAULT_MESSAGE =
  'Hello Siddhartha Architect & Consultant, I would like to discuss a project with your team.';

export const SITE_INFO = {
  name: 'Siddhartha Architect & Consultant',
  shortName: 'Siddhartha',
  phone: '+977 984-7475983',
  phoneHref: 'tel:+9779847475983',
  email: 'siddharthaconsultant@gmail.com',
  emailHref: 'mailto:siddharthaconsultant@gmail.com',
  whatsappHref: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`,
  locations: 'Butwal, Lumbini, Nepal',
  primaryOffice: 'Haat Bazaar Line, Butwal-05, Lumbini',
  mapsHref:
    'https://www.google.com/maps/place/?q=place_id:ChIJUTNnpe6HljkRyhS7-0LOnuk',
  serviceArea: 'Butwal, Lumbini & Across Nepal',
  registrationNumber: '609210194',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const message = customMessage ?? WHATSAPP_DEFAULT_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'architectural-design',
    number: '01',
    title: 'Architectural Design & Consultancy',
    shortTitle: 'Architectural Design',
    shortDescription:
      'House plans, 3D views, and municipality drawings.',
    description:
      'We craft enduring architectural designs tailored to site topography, natural light, climate, and client aspirations—from conceptual massing and 3D visualization to complete municipal and construction documentation.',
    deliverables: [
      'Concept & Master Planning',
      '3D Architectural Visualization',
      'Municipal & Working Drawings',
    ],
    icon: 'architectural',
  },
  {
    id: 'construction-execution',
    number: '02',
    title: 'Construction & Project Execution',
    shortTitle: 'Construction & Execution',
    shortDescription:
      'Full construction and daily site supervision.',
    description:
      'From excavation to final handover, our engineers and site supervisors manage contractors, material quality, and workmanship standards so every detail on the blueprint is faithfully built.',
    deliverables: [
      'Turnkey Construction Delivery',
      'On-Site Quality Supervision',
      'Contractor & Vendor Coordination',
    ],
    icon: 'construction',
  },
  {
    id: 'interior-design',
    number: '03',
    title: 'Interior Design & Space Planning',
    shortTitle: 'Interior & Space Planning',
    shortDescription:
      'Comfortable, practical room layouts and lighting.',
    description:
      'We design cohesive residential and commercial interiors with thoughtful circulation, bespoke millwork detailing, lighting layouts, and curated material palettes built for longevity.',
    deliverables: [
      'Spatial & Furniture Layouts',
      'Material, Lighting & Finish Schedules',
      'Bespoke Joinery & Millwork Details',
    ],
    icon: 'interior',
  },
  {
    id: 'project-planning',
    number: '04',
    title: 'Project Planning & Management',
    shortTitle: 'Project Planning',
    shortDescription:
      'Clear cost estimates, schedules, and budget tracking.',
    description:
      'Clear planning prevents costly delays. We prepare detailed Bills of Quantities (BOQ), realistic construction timelines, and milestone tracking to keep your investment predictable and on schedule.',
    deliverables: [
      'Feasibility & Cost Estimation (BOQ)',
      'Milestone Scheduling & Tracking',
      'Tender & Contract Administration',
    ],
    icon: 'planning',
  },
  {
    id: 'structural-design',
    number: '05',
    title: 'Structural Design & Consultancy',
    shortTitle: 'Structural Consultancy',
    shortDescription:
      'Strong, earthquake-safe building engineering.',
    description:
      'Engineered for safety in Nepal’s seismic zone, our structural team delivers optimized foundation, frame, and reinforcement designs that balance structural integrity with material efficiency.',
    deliverables: [
      'Seismic Analysis & NBC Compliance',
      'Foundation & RCC/Steel Detailing',
      'Structural Peer Review & Audits',
    ],
    icon: 'structural',
  },
  {
    id: 'renovation-repairs',
    number: '06',
    title: 'Renovation, Maintenance & Structural Repairs',
    shortTitle: 'Renovation & Repairs',
    shortDescription:
      'Building repairs, strengthening, and modern upgrades.',
    description:
      'We evaluate aging or damaged structures, diagnose structural or waterproofing issues, and execute targeted retrofitting and architectural upgrades that extend building life and value.',
    deliverables: [
      'Structural Health Assessment',
      'Seismic Retrofitting & Strengthening',
      'Facade & Interior Modernization',
    ],
    icon: 'renovation',
  },
  {
    id: 'residential-commercial',
    number: '07',
    title: 'Residential & Commercial Development',
    shortTitle: 'Residential & Commercial',
    shortDescription:
      'Complete support for homes, offices, and shops.',
    description:
      'Whether developing a private family residence or a multi-story commercial complex, we align architectural appeal, structural reliability, and commercial viability into one unified delivery model.',
    deliverables: [
      'Custom Private Residences',
      'Commercial & Office Complexes',
      'Mixed-Use & Institutional Projects',
    ],
    icon: 'development',
  },
];

export const WHY_CHOOSE_US = [
  {
    metric: 'Safe & Strong',
    title: 'Earthquake-Safe Design',
    description:
      'Built to follow Nepal’s building safety rules for lasting peace of mind.',
  },
  {
    metric: 'One Team',
    title: 'Design & Build Together',
    description:
      'Architects, engineers, and site supervisors working as one team.',
  },
  {
    metric: 'Clear Costs',
    title: 'Honest Pricing',
    description:
      'Clear cost estimates and material details before work begins.',
  },
  {
    metric: 'Always Here',
    title: 'Direct WhatsApp Support',
    description:
      'Message or call our team directly anytime—no forms or delays.',
  },
];

export const WORKFLOW_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'WhatsApp or Call',
    description:
      'Message or call us directly to share your plot location and plans.',
  },
  {
    step: '02',
    title: 'Plans & Engineering',
    description:
      'We prepare clear floor plans, 3D views, and strong structural drawings.',
  },
  {
    step: '03',
    title: 'Approvals & Budget',
    description:
      'Municipality drawings, clear cost estimates, and a simple timeline.',
  },
  {
    step: '04',
    title: 'Construction & Handover',
    description:
      'Careful site supervision and quality checks until your keys are handed over.',
  },
];

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    quote:
      'Excellent service and fine finishing. Reliable, transparent, and reasonably priced—truly grateful for your support.',
    author: 'Subash Poudel',
    context: 'Google Review',
    rating: 5,
    source: 'Google',
  },
  {
    quote:
      'Best architecture and engineering consultant in Butwal. Very dependable team—keep up the great work.',
    author: 'Dwarika Gyawali',
    context: 'Local Guide · Google Review',
    rating: 5,
    source: 'Google',
  },
  {
    quote:
      'Impressive architectural design and attention to detail. Truly outstanding work—one of the best consultancies in Butwal.',
    author: 'Deepak Gaire',
    context: 'Google Review',
    rating: 5,
    source: 'Google',
  },
  {
    quote:
      'One of the finest and most trustworthy architecture and construction consultants in Butwal. Highly recommended.',
    author: 'Rojan Sapkota',
    context: 'Google Review',
    rating: 5,
    source: 'Google',
  },
];
