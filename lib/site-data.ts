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
  locations: 'Butwal & Kathmandu, Nepal',
  primaryOffice: 'Butwal, Rupandehi, Nepal',
  serviceArea: 'Kathmandu, Butwal & Across Nepal',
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
    shortDescription:
      'Context-responsive architectural concepts, spatial planning, and municipal-ready working drawings.',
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
    shortDescription:
      'Turnkey construction delivery and rigorous site supervision ensuring quality, safety, and precision.',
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
    shortDescription:
      'Refined, functional interiors that balance material warmth, acoustics, lighting, and daily usability.',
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
    shortDescription:
      'Feasibility studies, BOQ estimation, scheduling, and transparent cost control from day one.',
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
    shortDescription:
      'Seismic-resilient RCC and steel structural engineering compliant with Nepal National Building Code.',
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
    shortDescription:
      'Condition assessments, seismic retrofitting, and adaptive modernization of existing buildings.',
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
    shortDescription:
      'End-to-end advisory and execution for custom residences, apartments, offices, and mixed-use buildings.',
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
    metric: 'NBC Compliant',
    title: 'Seismic-First Engineering',
    description:
      'Every structure is engineered to meet or exceed Nepal National Building Code standards for long-term safety and resilience.',
  },
  {
    metric: 'Single-Point',
    title: 'Integrated Design & Build',
    description:
      'Seamless coordination between architects, structural engineers, and site supervisors eliminates costly gaps between drawing and construction.',
  },
  {
    metric: '100% Transparent',
    title: 'Disciplined Cost & Timeline Control',
    description:
      'Detailed BOQs, clear material specifications, and milestone reporting ensure financial clarity before and during execution.',
  },
  {
    metric: 'Direct Access',
    title: 'Personal Guidance on WhatsApp',
    description:
      'No complicated portals or forms—speak directly with our senior engineers and architects whenever you need clarity or updates.',
  },
];

export const WORKFLOW_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Direct WhatsApp or Phone Consultation',
    description:
      'Message us on WhatsApp or call directly to share your site location, requirements, and timeline with our senior team.',
  },
  {
    step: '02',
    title: 'Architectural & Structural Design',
    description:
      'Our studio develops practical spatial layouts, 3D concepts, and seismic-resilient structural systems tailored to your plot.',
  },
  {
    step: '03',
    title: 'Approvals, BOQ & Scheduling',
    description:
      'We finalize municipal drawings, detailed Bills of Quantities, material specifications, and a clear execution schedule.',
  },
  {
    step: '04',
    title: 'Execution, Supervision & Handover',
    description:
      'Dedicated site engineering oversight, quality checks at every stage, and a documented, ready-to-occupy handover.',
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
