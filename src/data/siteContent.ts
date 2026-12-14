export interface NavItem {
  label: string;
  href: string;
}

export interface TransformationStage {
  id: number;
  label: string;
  startFrame: number;
  endFrame: number;
}

export interface TransformationOverlay {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  startProgress: number;
  endProgress: number;
  isBrandReveal?: boolean;
}

export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  deliverables: string[];
  visualTheme: 'residential' | 'commercial' | 'civil' | 'ceiling' | 'carpentry' | 'finishing';
  materialTag: string;
}

export type ProjectCategory =
  | 'All'
  | 'Residential'
  | 'Commercial'
  | 'Living Rooms'
  | 'Bedrooms'
  | 'Kitchens'
  | 'Custom Carpentry';

export interface PortfolioProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  locationLabel: string;
  scopeSummary: string;
  executionHighlights: string[];
  materialsNote: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
  aspectRatio: string;
  placeholderCode: string;
}

export interface ProcessStage {
  number: string;
  title: string;
  description: string;
  phaseNote: string;
}

export interface WhyHighlight {
  number: string;
  title: string;
  description: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Process', href: '#process' },
  { label: 'Contact', href: '#contact' }
];

export const TRANSFORMATION_STAGES: TransformationStage[] = [
  { id: 1, label: 'Civil & Surface Prep', startFrame: 0, endFrame: 29 },
  { id: 2, label: 'Flooring Execution', startFrame: 30, endFrame: 62 },
  { id: 3, label: 'False Ceiling Installation', startFrame: 63, endFrame: 96 },
  { id: 4, label: 'Electrical & Lighting', startFrame: 97, endFrame: 120 },
  { id: 5, label: 'Wall Panelling & Carpentry', startFrame: 121, endFrame: 148 },
  { id: 6, label: 'Final Interior Styling', startFrame: 149, endFrame: 169 },
  { id: 7, label: 'Luxury Interior Reveal', startFrame: 170, endFrame: 179 }
];

export const TRANSFORMATION_OVERLAYS: TransformationOverlay[] = [
  {
    id: 'opening',
    eyebrow: 'Stage 01 — Raw Structure',
    title: 'EVERY SPACE HAS A BEGINNING.',
    startProgress: 0.0,
    endProgress: 0.16
  },
  {
    id: 'construction',
    eyebrow: 'Stage 02–03 — Civil, Flooring & Ceiling',
    title: 'BUILT WITH PRECISION.',
    startProgress: 0.19,
    endProgress: 0.48
  },
  {
    id: 'finishing',
    eyebrow: 'Stage 04–05 — Lighting & Carpentry',
    title: 'PERFECTED IN EVERY DETAIL.',
    startProgress: 0.51,
    endProgress: 0.76
  },
  {
    id: 'reveal',
    eyebrow: 'Stage 06 — Completed Execution',
    title: 'TRANSFORMED INTO SOMETHING EXTRAORDINARY.',
    startProgress: 0.78,
    endProgress: 0.90
  },
  {
    id: 'brand',
    eyebrow: 'Interior Execution Firm',
    title: 'KARISMA DECORATORS',
    subtitle: 'SINCE 1990',
    startProgress: 0.91,
    endProgress: 1.0,
    isBrandReveal: true
  }
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Residential Interior Execution',
    description:
      'Complete turnkey interior execution for private residences, crafted with material integrity and refined spatial detailing.',
    deliverables: ['Apartments', 'Villas', 'Penthouses', 'Independent homes'],
    visualTheme: 'residential',
    materialTag: 'Turnkey Living Spaces'
  },
  {
    number: '02',
    title: 'Commercial Interior Execution',
    description:
      'Disciplined, schedule-aligned interior execution for professional workplaces, flagship retail environments, and hospitality spaces.',
    deliverables: ['Offices', 'Retail spaces', 'Showrooms', 'Restaurants'],
    visualTheme: 'commercial',
    materialTag: 'Commercial Environments'
  },
  {
    number: '03',
    title: 'Civil & Structural Finishing',
    description:
      'Foundational civil precision that ensures true lines, level surfaces, and enduring stone and tile installations.',
    deliverables: [
      'Interior civil modifications',
      'Wall preparation',
      'Flooring',
      'Surface finishing'
    ],
    visualTheme: 'civil',
    materialTag: 'Foundational Masonry & Stone'
  },
  {
    number: '04',
    title: 'Ceiling & Lighting Execution',
    description:
      'Architectural gypsum planes, concealed lighting coves, and integrated electrical distribution calibrated for atmosphere.',
    deliverables: [
      'False ceilings',
      'Cove lighting',
      'Recessed lighting',
      'Electrical finishing'
    ],
    visualTheme: 'ceiling',
    materialTag: 'Architectural Illumination'
  },
  {
    number: '05',
    title: 'Custom Carpentry & Woodwork',
    description:
      'Bespoke millwork fabricated and finished on-site or in workshop with tight joinery tolerances and curated veneers.',
    deliverables: [
      'Wardrobes',
      'TV units',
      'Wooden panelling',
      'Custom furniture and storage'
    ],
    visualTheme: 'carpentry',
    materialTag: 'Bespoke Joinery & Millwork'
  },
  {
    number: '06',
    title: 'Complete Interior Finishing',
    description:
      'Meticulous final layers—from textured wall treatments and architectural coatings to hardware and handover detailing.',
    deliverables: [
      'Wall treatments',
      'Painting',
      'Material installation',
      'Final detailing'
    ],
    visualTheme: 'finishing',
    materialTag: 'Surface & Final Detailing'
  }
];

export const PORTFOLIO_CATEGORIES: ProjectCategory[] = [
  'All',
  'Residential',
  'Commercial',
  'Living Rooms',
  'Bedrooms',
  'Kitchens',
  'Custom Carpentry'
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'res-living-suite',
    title: 'Private Residence — Living & Lounge Execution',
    category: 'Living Rooms',
    locationLabel: 'Project Location — Client Portfolio Slot 01',
    scopeSummary:
      'Full-floor marble laying, multi-tier cove ceiling execution, fluted timber feature wall, and integrated ambient lighting.',
    executionHighlights: [
      'Civil leveling & large-format stone flooring',
      'Multi-layer gypsum ceiling with recessed linear LED coves',
      'Custom fluted timber & stone TV console wall'
    ],
    materialsNote: 'Warm travertine-toned marble, walnut veneer panelling, brushed brass accents.',
    layoutSpan: 'wide',
    aspectRatio: '16 / 10',
    placeholderCode: 'KD-PORTFOLIO-01'
  },
  {
    id: 'res-penthouse',
    title: 'Turnkey Penthouse Interior Execution',
    category: 'Residential',
    locationLabel: 'Project Location — Client Portfolio Slot 02',
    scopeSummary:
      'End-to-end structural modifications, acoustic wall preparation, custom joinery, and complete surface finishing.',
    executionHighlights: [
      'Partition modifications & concealed services routing',
      'Bespoke wall mouldings and matte architectural coatings',
      'Coordinated lighting & fixture commissioning'
    ],
    materialsNote: 'Lime-wash plaster tones, natural oak millwork, architectural bronze hardware.',
    layoutSpan: 'tall',
    aspectRatio: '4 / 5',
    placeholderCode: 'KD-PORTFOLIO-02'
  },
  {
    id: 'comm-showroom',
    title: 'Executive Office & Client Experience Suite',
    category: 'Commercial',
    locationLabel: 'Project Location — Client Portfolio Slot 03',
    scopeSummary:
      'Precision commercial build-out featuring reception panelling, glass-partitioned meeting rooms, and architectural ceiling baffles.',
    executionHighlights: [
      'High-traffic stone & engineered timber flooring',
      'Concealed HVAC & recessed architectural lighting grid',
      'Custom reception desk & acoustic wall panelling'
    ],
    materialsNote: 'Honed limestone, smoked oak slats, anodized champagne aluminium profiles.',
    layoutSpan: 'standard',
    aspectRatio: '4 / 3',
    placeholderCode: 'KD-PORTFOLIO-03'
  },
  {
    id: 'bed-master-suite',
    title: 'Master Bedroom & Walk-In Wardrobe Suite',
    category: 'Bedrooms',
    locationLabel: 'Project Location — Client Portfolio Slot 04',
    scopeSummary:
      'Serene bedroom execution with upholstered headboard panelling, concealed cove lighting, and floor-to-ceiling wardrobes.',
    executionHighlights: [
      'Custom panelled bed-back with integrated reading sconces',
      'Full-height wardrobe joinery with soft-close hardware',
      'Warm ambient ceiling coves & blackout drapery pelmets'
    ],
    materialsNote: 'Textured linen panelling, warm ash veneer, champagne metal inlays.',
    layoutSpan: 'standard',
    aspectRatio: '4 / 3',
    placeholderCode: 'KD-PORTFOLIO-04'
  },
  {
    id: 'kitchen-culinary',
    title: 'Architectural Modular & Custom Kitchen Execution',
    category: 'Kitchens',
    locationLabel: 'Project Location — Client Portfolio Slot 05',
    scopeSummary:
      'Civil plumbing alignment, stone countertop fabrication, moisture-resistant cabinetry, and under-cabinet task lighting.',
    executionHighlights: [
      'Precision wall tiling & seamless stone island installation',
      'Custom tall pantry units & integrated appliance housing',
      'Dedicated electrical circuits & warm task illumination'
    ],
    materialsNote: 'Quartzite stone slabs, matte lacquer cabinetry, fluted glass uppers.',
    layoutSpan: 'wide',
    aspectRatio: '16 / 10',
    placeholderCode: 'KD-PORTFOLIO-05'
  },
  {
    id: 'carpentry-millwork',
    title: 'Bespoke Library Wall & Timber Joinery',
    category: 'Custom Carpentry',
    locationLabel: 'Project Location — Client Portfolio Slot 06',
    scopeSummary:
      'Floor-to-ceiling custom woodworking, concealed storage doors, and integrated shelf illumination executed with fine joinery.',
    executionHighlights: [
      'Laser-aligned vertical timber fluting & shadow-gap skirting',
      'Concealed push-to-open storage & integrated LED channels',
      'Hand-finished satin natural wood sealants'
    ],
    materialsNote: 'Quarter-sawn walnut veneer, solid hardwood trims, matte brass profiles.',
    layoutSpan: 'standard',
    aspectRatio: '4 / 3',
    placeholderCode: 'KD-PORTFOLIO-06'
  }
];

export const PROCESS_STAGES: ProcessStage[] = [
  {
    number: '01',
    title: 'UNDERSTANDING THE SPACE',
    description:
      'Understanding client requirements, site conditions and project scope.',
    phaseNote: 'Site Assessment & Brief'
  },
  {
    number: '02',
    title: 'PLANNING & COORDINATION',
    description:
      'Planning the execution stages, materials and work sequence.',
    phaseNote: 'Scheduling & Material Alignment'
  },
  {
    number: '03',
    title: 'CIVIL & CORE EXECUTION',
    description:
      'Carrying out necessary civil, electrical and foundational interior work.',
    phaseNote: 'Structural & MEP Foundation'
  },
  {
    number: '04',
    title: 'INTERIOR INSTALLATION',
    description:
      'Flooring, ceilings, carpentry, wall treatments and installations.',
    phaseNote: 'Primary Craft & Assembly'
  },
  {
    number: '05',
    title: 'FINISHING & DETAILING',
    description:
      'Final surface finishing, lighting, fixtures and detailing.',
    phaseNote: 'Surface Refinement & Lighting'
  },
  {
    number: '06',
    title: 'FINAL HANDOVER',
    description:
      'Final inspection and delivery of the completed space.',
    phaseNote: 'Quality Inspection & Delivery'
  }
];

export const WHY_HIGHLIGHTS: WhyHighlight[] = [
  {
    number: '01',
    title: 'Established Legacy Since 1990',
    description:
      'Registered since 1990, bringing decades of grounded site leadership and enduring execution discipline to every commission.'
  },
  {
    number: '02',
    title: 'Focus on Interior Execution',
    description:
      'Dedicated specifically to translating bare structures and architectural intent into cohesive, built reality.'
  },
  {
    number: '03',
    title: 'Attention to Material and Finish Quality',
    description:
      'Careful material selection, calibrated tolerances, and disciplined supervision across stone, timber, ceiling, and paint.'
  },
  {
    number: '04',
    title: 'Residential and Commercial Expertise',
    description:
      'Proven execution capabilities across private apartments, villas, penthouses, offices, showrooms, and restaurants.'
  },
  {
    number: '05',
    title: 'Detailed Execution Approach',
    description:
      'Structured coordination from civil core work and concealed services through bespoke joinery and final lighting.'
  },
  {
    number: '06',
    title: 'Commitment to Craftsmanship',
    description:
      'Respect for every surface, corner, and joint—delivering spaces crafted with experience and executed with precision.'
  }
];

export const CONTACT_PLACEHOLDERS = {
  phoneLabel: '+91 [Phone Number Placeholder]',
  whatsappLabel: '+91 [WhatsApp Enquiry Placeholder]',
  whatsappHref: '#contact',
  emailLabel: '[email@karismadecorators-placeholder.com]',
  addressLabel: '[Business Studio / Office Address Placeholder — Update with Official Address]',
  socialLinks: [
    { label: 'Instagram', href: '#contact', note: 'Placeholder' },
    { label: 'LinkedIn', href: '#contact', note: 'Placeholder' },
    { label: 'Pinterest', href: '#contact', note: 'Placeholder' }
  ]
};
