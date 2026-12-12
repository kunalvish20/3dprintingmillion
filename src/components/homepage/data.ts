import { DEVICE_PRODUCTS_IMAGE } from '@/config/assets';
export interface StageItem {
  id: string;
  tabLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  bullets: string[];
  tag: string;
  image: string;
  imageAlt: string;
}

export const STAGES: StageItem[] = [
  {
    id: 'fundamentals',
    tabLabel: 'Learn the Fundamentals',
    eyebrow: '01 · FOUNDATIONS & HARDWARE',
    title: 'Understand printers, materials and the workflow behind every reliable print.',
    description:
      'Build a clear mental model of how desktop FDM printers work, how filaments behave and how calibration turns guesswork into repeatable results.',
    bullets: [
      'FDM printer anatomy & motion systems',
      'PLA, PETG & functional material properties',
      'Bed levelling, first-layer adhesion & setup',
      'Troubleshooting common print artefacts',
    ],
    tag: 'Machines & materials',
    image: '/images/hero-course.webp',
    imageAlt: 'Learner working with a desktop 3D printer and CAD software',
  },
  {
    id: 'design',
    tabLabel: 'Design and Model',
    eyebrow: '02 · CAD & PRODUCT DESIGN',
    title: 'Design and Model: Turn digital ideas into printable products.',
    description:
      'Learn the design constraints that matter in additive manufacturing—wall thickness, tolerances, overhangs and assemblies built for real use.',
    bullets: [
      'Parametric sketching & 3D solid modelling',
      'Designing for printability without excess supports',
      'Fit tolerances for enclosures & moving parts',
      'Rapid prototyping & iterative refinement',
    ],
    tag: 'Digital modelling',
    image: '/images/learning-cad.webp',
    imageAlt: 'CAD product modelling workflow on screen',
  },
  {
    id: 'print',
    tabLabel: 'Print and Create',
    eyebrow: '03 · SLICING & MANUFACTURING',
    title: 'Prepare files, tune print profiles and evaluate finished physical objects.',
    description:
      'Master slicing parameters—layer height, infill geometry, cooling and speed—so every part comes off the build plate strong and clean.',
    bullets: [
      'Slicing profiles, layer height & infill patterns',
      'Support placement & surface finish control',
      'Post-processing & dimensional inspection',
      'Batch layout for consistent output',
    ],
    tag: 'Practical manufacturing',
    image: '/images/learning-print.webp',
    imageAlt: 'Close-up of a desktop 3D printer creating a functional part',
  },
  {
    id: 'business',
    tabLabel: 'Explore Business Opportunities',
    eyebrow: '04 · PRODUCTS & BUSINESS',
    title: 'Learn how products, pricing and customer needs shape a viable business.',
    description:
      'Discover how small-batch 3D printing enables custom products, local prototyping services and niche consumer brands without heavy tooling costs.',
    bullets: [
      'Identifying practical, high-utility product niches',
      'Calculating material, print time & unit economics',
      'Small-batch production & quality consistency',
      'Positioning and presenting finished products',
    ],
    tag: 'Business fundamentals',
    image: '/images/manufacturing-studio.webp',
    imageAlt: 'Small additive manufacturing studio with desktop 3D printers',
  },
];

export interface AudienceItem {
  label: string;
  accentTitle: string;
  titleRest: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
}

export const AUDIENCES: AudienceItem[] = [
  {
    label: 'Beginners & Students',
    accentTitle: 'Build Your Foundation',
    titleRest: 'With Practical Making',
    description:
      'Start from zero with clear, step-by-step guidance—understand how printers work, create your first models and gain confidence through real hands-on prints.',
    highlights: ['Zero prior experience needed', 'Guided first-print workflow', 'Clear visual explanations'],
    image: '/images/audience-workshop.webp',
    imageAlt: 'Beginners and students learning 3D printing together in a workshop',
  },
  {
    label: 'Working Professionals',
    accentTitle: 'Create Real Products',
    titleRest: 'Alongside Your Career',
    description:
      'Use structured, practical lessons designed for busy schedules to learn product design, prototyping and how additive manufacturing opens new side-venture paths.',
    highlights: ['Structured weekend-friendly pace', 'Practical product focus', 'End-to-end workflow clarity'],
    image: '/images/audience-professionals.webp',
    imageAlt: 'Working professional examining a 3D printed prototype at a desk',
  },
  {
    label: 'Designers & Creators',
    accentTitle: 'Turn Digital Concepts',
    titleRest: 'Into Tangible Objects',
    description:
      'Bridge the gap between screen and studio. Learn how wall thickness, tolerances and material choices transform 3D models into functional, holdable products.',
    highlights: ['Design-for-manufacturing rules', 'Material & finish selection', 'Rapid physical iteration'],
    image: '/images/audience-designers.webp',
    imageAlt: 'Product designer reviewing 3D printed prototypes and sketches',
  },
  {
    label: 'Entrepreneurs & Business Owners',
    accentTitle: 'Launch Small-Batch',
    titleRest: 'Product Operations',
    description:
      'Understand how desktop 3D printing removes traditional tooling barriers—allowing you to test product demand, control unit economics and produce on demand.',
    highlights: ['Low-overhead product testing', 'Unit cost & pricing clarity', 'Repeatable batch workflows'],
    image: '/images/audience-entrepreneurs.webp',
    imageAlt: 'Entrepreneur in an additive manufacturing workspace with 3D printers',
  },
];

export const TECH_AREAS = [
  { name: '3D Modelling', icon: '◇' },
  { name: 'Slicing Software', icon: '◫' },
  { name: 'FDM Printing', icon: '⬡' },
  { name: 'PLA & PETG Materials', icon: '◉' },
  { name: 'Product Prototyping', icon: '⌁' },
  { name: 'CAD Tolerances', icon: '⊞' },
  { name: 'Digital Manufacturing', icon: '✣' },
  { name: 'Print Calibration', icon: '◎' },
];

export const SKILLS = [
  {
    icon: '◇',
    title: 'Product Design',
    description: 'Shape practical ideas into printable, well-proportioned product concepts.',
  },
  {
    icon: '◫',
    title: 'Print Preparation',
    description: 'Configure slicing settings, supports, infill and material profiles with clarity.',
  },
  {
    icon: '⬡',
    title: 'Practical Manufacturing',
    description: 'Run reliable prints, inspect tolerances and finish real-world objects.',
  },
  {
    icon: '↗',
    title: 'Business Fundamentals',
    description: 'Understand unit economics, pricing and customer-driven product creation.',
  },
];

export const DEVICE_SCREENS = [
  {
    step: '01 · PLAN',
    title: 'Define a useful product',
    subtitle: 'Problem, dimensions & target use',
    image: '/images/device-plan.webp',
    badge: 'Concept Brief',
  },
  {
    step: '02 · DESIGN',
    title: 'Model your prototype',
    subtitle: 'Parametric CAD & fit tolerances',
    image: '/images/learning-cad.webp',
    badge: 'CAD Model',
  },
  {
    step: '03 · PREPARE',
    title: 'Check the print setup',
    subtitle: 'Layer height, infill & orientation',
    image: '/images/device-prepare.webp',
    badge: 'Slicer Ready',
  },
  {
    step: '04 · PRINT',
    title: 'Work through the process',
    subtitle: 'First layer, extrusion & monitoring',
    image: '/images/learning-print.webp',
    badge: 'Active Print',
  },
  {
    step: '05 · REVIEW',
    title: 'Inspect the finished print',
    subtitle: 'Surface finish & functional test',
    image: DEVICE_PRODUCTS_IMAGE,
    badge: 'Final Product',
  },
];

export const EDITORIAL_STORIES = [
  {
    tag: 'EDITORIAL SHOWCASE',
    title: 'Product creators',
    quote: 'Turning digital concepts into tangible, functional prototypes without waiting on external tooling.',
    role: 'Prototyping & Product Design',
    image: '/images/story-creators.webp',
  },
  {
    tag: 'EDITORIAL SHOWCASE',
    title: 'Workshop learners',
    quote: 'Practical confidence begins the moment you watch your first calibrated layer take shape on the bed.',
    role: 'Hands-On Skill Building',
    image: '/images/story-learners.webp',
  },
  {
    tag: 'EDITORIAL SHOWCASE',
    title: 'Small manufacturers',
    quote: 'Organised desktop production lets small studios fulfil custom batches with repeatable quality.',
    role: 'Small-Batch Production',
    image: '/images/story-manufacturers.webp',
  },
  {
    tag: 'EDITORIAL SHOWCASE',
    title: 'Independent designers',
    quote: 'Every physical iteration reveals ergonomics and fit details that a flat screen can never show.',
    role: 'Iterative Craft & Utility',
    image: '/images/story-designers.webp',
  },
];
