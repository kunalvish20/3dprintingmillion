import { DEVICE_PRODUCTS_IMAGE } from './assets';
export interface SubpageCard {
  tag: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface SubpageHighlight {
  label: string;
  value: string;
}

export interface SubpageConfig {
  slug: string;
  href: string;
  category: 'Programs' | 'Resources';
  eyebrow: string;
  titleLight: string;
  titleBold: string;
  subtitle: string;
  heroImage: string;
  heroImageAlt: string;
  highlights: SubpageHighlight[];
  cardsHeading: string;
  cardsSubheading: string;
  cards: SubpageCard[];
  splitEyebrow: string;
  splitTitleLight: string;
  splitTitleBold: string;
  splitDescription: string;
  splitPoints: string[];
  callout: {
    title: string;
    body: string;
  };
  splitImage: string;
  splitImageAlt: string;
  relatedHrefs: string[];
}

export const SUBPAGES: Record<string, SubpageConfig> = {
  'programs/learning-journey': {
    slug: 'programs/learning-journey',
    href: '/programs/learning-journey',
    category: 'Programs',
    eyebrow: 'PROGRAM ROADMAP',
    titleLight: 'A Structured Path From',
    titleBold: 'Idea to Physical Product.',
    subtitle:
      'Follow a clear, step-by-step progression covering 3D design, print preparation, and practical product creation in one cohesive 6-session curriculum.',
    heroImage: '/images/hero-course.webp',
    heroImageAlt: '3D Printing Millionaire learning studio overview',
    highlights: [
      { label: 'Duration', value: '6-session Intensive' },
      { label: 'Structure', value: '3 Progressive Stages' },
      { label: 'Outcome', value: 'Repeatable Workflow' },
    ],
    cardsHeading: 'Three Core Stages',
    cardsSubheading:
      'Every module builds directly on the previous one so beginners and makers move forward without guesswork.',
    cards: [
      {
        tag: 'Stage 01',
        title: 'Plan & Design',
        description:
          'Define functional product ideas, sketch dimensions, and translate concepts into printable 3D models.',
        deliverable: 'Ready-to-slice 3D model',
      },
      {
        tag: 'Stage 02',
        title: 'Prepare & Print',
        description:
          'Configure slicer profiles, layer heights, infill, and orientation for reliable, repeatable prints.',
        deliverable: 'Calibrated print profile',
      },
      {
        tag: 'Stage 03',
        title: 'Build & Scale',
        description:
          'Evaluate print quality, finish parts cleanly, and explore practical ways to turn creations into products.',
        deliverable: 'Finished physical part',
      },
    ],
    splitEyebrow: 'CURRICULUM STRUCTURE',
    splitTitleLight: 'Built for',
    splitTitleBold: 'Practical Execution.',
    splitDescription:
      'Rather than scattered tutorials, the Learning Journey connects CAD fundamentals, slicing decisions, and real-world manufacturing into one repeatable workflow.',
    splitPoints: [
      'Understand how design geometry affects print strength and speed',
      'Avoid common first-layer, warping, and tolerance failures',
      'Leave with a repeatable checklist for every new 3D print project',
    ],
    callout: {
      title: 'Designed for momentum',
      body: 'Each stage ends with a concrete checkpoint so you always know what to do next.',
    },
    splitImage: '/images/device-plan.webp',
    splitImageAlt: 'Structured 3D printing planning workflow',
    relatedHrefs: ['/programs/design-cad', '/programs/print-create', '/resources/learning-studio'],
  },

  'programs/design-cad': {
    slug: 'programs/design-cad',
    href: '/programs/design-cad',
    category: 'Programs',
    eyebrow: 'DESIGN & CAD',
    titleLight: 'Turn Rough Sketches Into',
    titleBold: 'Printable 3D Models.',
    subtitle:
      'Learn the essential CAD workflows, dimensional tolerances, and geometry rules that make parts print cleanly on the first attempt.',
    heroImage: '/images/learning-cad.webp',
    heroImageAlt: '3D CAD modelling and digital design environment',
    highlights: [
      { label: 'Focus', value: 'Functional Geometry' },
      { label: 'Precision', value: 'Tolerance Rules' },
      { label: 'Export', value: 'Clean STL / 3MF' },
    ],
    cardsHeading: 'CAD Fundamentals',
    cardsSubheading:
      'Master the practical modelling habits that matter most for desktop additive manufacturing.',
    cards: [
      {
        tag: '01 • Geometry',
        title: 'Design for Printability',
        description:
          'Apply overhang rules, chamfers, and wall thickness standards so parts need minimal support material.',
        deliverable: 'Support-minimal geometry',
      },
      {
        tag: '02 • Precision',
        title: 'Tolerances & Fit',
        description:
          'Account for nozzle width and material shrinkage when designing snap-fits, enclosures, and moving joints.',
        deliverable: 'Accurate mating clearances',
      },
      {
        tag: '03 • Iteration',
        title: 'Parametric Thinking',
        description:
          'Structure dimensions cleanly so you can resize and refine prototypes in seconds instead of rebuilding.',
        deliverable: 'Reusable parametric files',
      },
    ],
    splitEyebrow: 'DIGITAL MODELLING',
    splitTitleLight: 'Model With',
    splitTitleBold: 'Manufacturing in Mind.',
    splitDescription:
      'Good 3D printing starts before you ever heat the nozzle. Learn how to inspect meshes, orient stress lines, and export clean STL/3MF files.',
    splitPoints: [
      'Design functional brackets, organizers, and custom enclosures',
      'Choose fillets over sharp corners to reduce stress concentrations',
      'Verify wall thickness and clearance before slicing',
    ],
    callout: {
      title: 'Tolerance rule of thumb',
      body: 'Leaving 0.2mm–0.3mm clearance on interlocking parts prevents tight-fit sanding.',
    },
    splitImage: '/images/device-prepare.webp',
    splitImageAlt: 'CAD and print preparation screen',
    relatedHrefs: ['/programs/print-create', '/resources/tools-technology', '/programs/learning-journey'],
  },

  'programs/print-create': {
    slug: 'programs/print-create',
    href: '/programs/print-create',
    category: 'Programs',
    eyebrow: 'PRINT & CREATE',
    titleLight: 'Consistent, High-Quality',
    titleBold: 'Prints Every Time.',
    subtitle:
      'Take control of slicing settings, bed calibration, support placement, and post-processing to produce clean, durable parts.',
    heroImage: '/images/learning-print.webp',
    heroImageAlt: '3D printer creating a precision physical part',
    highlights: [
      { label: 'Slicing', value: 'Speed vs. Strength' },
      { label: 'Calibration', value: 'First-Layer Lock' },
      { label: 'Output', value: 'Consistent Batches' },
    ],
    cardsHeading: 'Production Workflow',
    cardsSubheading:
      'Understand the exact levers that control surface finish, mechanical strength, and print time.',
    cards: [
      {
        tag: '01 • Slicing',
        title: 'Smart Slicer Profiles',
        description:
          'Balance wall loops, infill patterns, and layer height for strength without wasting filament or hours.',
        deliverable: 'Optimized slicer preset',
      },
      {
        tag: '02 • Reliability',
        title: 'First-Layer Mastery',
        description:
          'Dial in bed leveling, Z-offset, and thermal settings to eliminate warping and mid-print failures.',
        deliverable: 'Zero-warp bed adhesion',
      },
      {
        tag: '03 • Finishing',
        title: 'Clean Post-Processing',
        description:
          'Remove supports cleanly, assemble multi-part prints, and achieve a shelf-ready finish.',
        deliverable: 'Clean, durable finish',
      },
    ],
    splitEyebrow: 'HANDS-ON FABRICATION',
    splitTitleLight: 'From Digital File to',
    splitTitleBold: 'Finished Object.',
    splitDescription:
      'See how small adjustments in orientation, cooling, and extrusion temperature transform rough prototypes into polished functional products.',
    splitPoints: [
      'Troubleshoot stringing, layer shifts, and under-extrusion quickly',
      'Select optimal part orientation for strength along load paths',
      'Build repeatable batch-printing habits for multiple units',
    ],
    callout: {
      title: 'Strength comes from walls',
      body: 'Adding perimeter wall loops increases part strength far more effectively than 100% infill.',
    },
    splitImage: DEVICE_PRODUCTS_IMAGE,
    splitImageAlt: 'Finished 3D printed product prototypes',
    relatedHrefs: ['/resources/material-guide', '/programs/design-cad', '/programs/who-its-for'],
  },

  'programs/who-its-for': {
    slug: 'programs/who-its-for',
    href: '/programs/who-its-for',
    category: 'Programs',
    eyebrow: 'WHO IT’S FOR',
    titleLight: 'Built for Makers, Builders',
    titleBold: 'and Curious Beginners.',
    subtitle:
      'Whether you are buying your first printer or looking to turn desktop fabrication into real products, this workshop meets you where you are.',
    heroImage: '/images/audience-workshop.webp',
    heroImageAlt: 'Creators collaborating in a 3D printing workshop',
    highlights: [
      { label: 'Prerequisites', value: 'None Required' },
      { label: 'Audience', value: 'Makers & Builders' },
      { label: 'Format', value: 'Plain-Language Guide' },
    ],
    cardsHeading: 'Who Benefits Most',
    cardsSubheading:
      'Three distinct profiles that get immediate clarity from a structured 6-session 3D printing curriculum.',
    cards: [
      {
        tag: 'Beginners',
        title: 'First-Time Printer Owners',
        description:
          'Skip months of trial-and-error with a clear foundation in setup, safety, slicing, and materials.',
        deliverable: 'Confident first prints',
      },
      {
        tag: 'Designers',
        title: 'Product & Industrial Creators',
        description:
          'Prototype physical ideas rapidly at your desk before committing to expensive tooling.',
        deliverable: 'Faster design iterations',
      },
      {
        tag: 'Entrepreneurs',
        title: 'Small-Batch Builders',
        description:
          'Identify practical niche problems and produce functional parts or accessories on demand.',
        deliverable: 'Repeatable product runs',
      },
    ],
    splitEyebrow: 'ACCESSIBLE ENTRY',
    splitTitleLight: 'No Prior Engineering',
    splitTitleBold: 'Degree Required.',
    splitDescription:
      'Every concept is taught in plain language with visual examples, focusing on practical decisions rather than academic jargon.',
    splitPoints: [
      'Clear starting point even if you have never used CAD software',
      'Actionable frameworks for experienced hobbyists seeking consistency',
      'Focused 6-session format designed to fit around work or study',
    ],
    callout: {
      title: 'Start where you are',
      body: 'You do not need an expensive workshop—one reliable desktop printer is enough to begin.',
    },
    splitImage: '/images/story-learners.webp',
    splitImageAlt: 'Learners developing 3D printing skills',
    relatedHrefs: ['/programs/learning-journey', '/resources/creator-stories', '/resources/learning-studio'],
  },

  'resources/tools-technology': {
    slug: 'resources/tools-technology',
    href: '/resources/tools-technology',
    category: 'Resources',
    eyebrow: 'TOOLS & TECHNOLOGY',
    titleLight: 'The Modern Desktop',
    titleBold: 'Manufacturing Stack.',
    subtitle:
      'Navigate 3D printers, CAD software, slicers, and essential workshop tools without overspending on equipment you do not need.',
    heroImage: '/images/device-prepare.webp',
    heroImageAlt: 'Digital slicing and 3D printing technology stack',
    highlights: [
      { label: 'CAD Stack', value: 'Beginner to Parametric' },
      { label: 'Slicers', value: 'Toolpath Control' },
      { label: 'Hardware', value: 'Practical Selection' },
    ],
    cardsHeading: 'Core Ecosystem',
    cardsSubheading:
      'Understand how hardware and software layers work together from concept to completed part.',
    cards: [
      {
        tag: 'Software',
        title: 'CAD & Mesh Tools',
        description:
          'Compare beginner-friendly and parametric CAD platforms for functional parts and custom designs.',
        deliverable: 'Right-sized software choice',
      },
      {
        tag: 'Slicers',
        title: 'Toolpath & Print Prep',
        description:
          'Learn what modern slicers control—speeds, supports, seam placement, and multi-plate workflows.',
        deliverable: 'Predictable print times',
      },
      {
        tag: 'Hardware',
        title: 'Printers & Workbench Gear',
        description:
          'Know which printer features actually matter: bed leveling, enclosure, direct drive, and nozzles.',
        deliverable: 'No wasted upgrades',
      },
    ],
    splitEyebrow: 'SMART SETUP',
    splitTitleLight: 'Choose the Right',
    splitTitleBold: 'Tools for Your Goals.',
    splitDescription:
      'Instead of chasing specs, learn how to match your printer, nozzle size, and software stack to the exact types of parts you plan to make.',
    splitPoints: [
      'Understand FDM vs. resin trade-offs for strength and detail',
      'Essential low-cost hand tools for bed care and finishing',
      'Dry-box and filament storage habits that preserve print quality',
    ],
    callout: {
      title: 'Keep your setup lean',
      body: 'Auto bed leveling, a textured PEI sheet, and dry filament solve 90% of beginner friction.',
    },
    splitImage: '/images/learning-print.webp',
    splitImageAlt: 'Desktop 3D printer hardware in action',
    relatedHrefs: ['/resources/material-guide', '/programs/print-create', '/programs/design-cad'],
  },

  'resources/material-guide': {
    slug: 'resources/material-guide',
    href: '/resources/material-guide',
    category: 'Resources',
    eyebrow: 'MATERIAL GUIDE',
    titleLight: 'Select the Right Filament',
    titleBold: 'for Every Application.',
    subtitle:
      'Compare strength, heat resistance, flexibility, and printability across everyday and engineering-grade 3D printing materials.',
    heroImage: DEVICE_PRODUCTS_IMAGE,
    heroImageAlt: '3D printed parts across different materials and finishes',
    highlights: [
      { label: 'Everyday', value: 'PLA & Matte PLA' },
      { label: 'Functional', value: 'PETG & ASA' },
      { label: 'Flexible', value: 'TPU Elastomers' },
    ],
    cardsHeading: 'Essential Materials',
    cardsSubheading:
      'Match material properties to real-world environments so parts perform reliably.',
    cards: [
      {
        tag: 'Everyday',
        title: 'PLA & Matte PLA',
        description:
          'Easy to print, crisp surface detail, and ideal for prototypes, organizers, and indoor displays.',
        deliverable: 'Fast, crisp prototyping',
      },
      {
        tag: 'Functional',
        title: 'PETG & ASA',
        description:
          'Higher toughness, moisture resistance, and UV stability for brackets, mounts, and outdoor use.',
        deliverable: 'Heat & UV durability',
      },
      {
        tag: 'Flexible',
        title: 'TPU & Specialty Blends',
        description:
          'Impact-absorbing gaskets, grips, and protective sleeves when rigid plastics would crack.',
        deliverable: 'Impact & flex resilience',
      },
    ],
    splitEyebrow: 'MATERIAL SELECTION',
    splitTitleLight: 'Printability Meets',
    splitTitleBold: 'Real-World Durability.',
    splitDescription:
      'Knowing when to switch from PLA to PETG or TPU prevents brittle failures, heat deformation, and wasted spools.',
    splitPoints: [
      'Temperature, bed surface, and cooling profiles by filament type',
      'How moisture absorption affects stringing and layer adhesion',
      'Simple strength-vs-ease decision matrix for new projects',
    ],
    callout: {
      title: 'Match heat to environment',
      body: 'Use PETG or ASA instead of PLA for car interiors, sunlit windows, or warm enclosures.',
    },
    splitImage: '/images/story-manufacturers.webp',
    splitImageAlt: 'Small-batch manufacturing with functional materials',
    relatedHrefs: ['/programs/print-create', '/resources/tools-technology', '/programs/learning-journey'],
  },

  'resources/learning-studio': {
    slug: 'resources/learning-studio',
    href: '/resources/learning-studio',
    category: 'Resources',
    eyebrow: 'LEARNING STUDIO',
    titleLight: 'A Focused 6-session',
    titleBold: 'Workshop Experience.',
    subtitle:
      'Designed for clarity and momentum across desktop, tablet, and mobile—follow structured lessons, visual breakdowns, and guided exercises.',
    heroImage: '/images/hero-course.webp',
    heroImageAlt: '3D Printing Millionaire interactive learning studio',
    highlights: [
      { label: 'Pacing', value: '4 Focused Hours' },
      { label: 'Access', value: 'Desktop & Mobile' },
      { label: 'Method', value: 'Visual + Checklists' },
    ],
    cardsHeading: 'Inside the Studio',
    cardsSubheading:
      'Every element of the learning environment is built to help you apply concepts immediately.',
    cards: [
      {
        tag: '01 • Clarity',
        title: 'Visual Demonstrations',
        description:
          'Watch real CAD edits, slicer previews, and print outcomes side by side without fluff.',
        deliverable: 'Clear visual benchmarks',
      },
      {
        tag: '02 • Structure',
        title: 'Actionable Checklists',
        description:
          'Follow repeatable pre-flight checks for design tolerances, slicing, and first-layer calibration.',
        deliverable: 'Pre-print verification',
      },
      {
        tag: '03 • Access',
        title: 'Learn Anywhere',
        description:
          'Review modules cleanly across laptop, tablet, or phone right beside your 3D printer.',
        deliverable: 'Workbench-ready UI',
      },
    ],
    splitEyebrow: 'GUIDED FORMAT',
    splitTitleLight: 'Structured to Keep',
    splitTitleBold: 'You Building.',
    splitDescription:
      'No bloated multi-week theory. In 4 focused hours, you walk through the complete pipeline from blank canvas to finished physical part.',
    splitPoints: [
      'Step-by-step pacing suitable for focused weekend or evening study',
      'Clear visual references for common print defects and fixes',
      'Direct bridge from learning exercises to your own product ideas',
    ],
    callout: {
      title: 'Built for the workbench',
      body: 'Every lesson is structured so you can keep it open on a phone or tablet next to your printer.',
    },
    splitImage: '/images/device-plan.webp',
    splitImageAlt: 'Cross-device learning studio preview',
    relatedHrefs: ['/programs/learning-journey', '/programs/who-its-for', '/resources/creator-stories'],
  },

  'resources/creator-stories': {
    slug: 'resources/creator-stories',
    href: '/resources/creator-stories',
    category: 'Resources',
    eyebrow: 'CREATOR STORIES',
    titleLight: 'How Makers Use 3D',
    titleBold: 'Printing in Practice.',
    subtitle:
      'Explore how independent designers, engineers, educators, and small studios apply additive manufacturing to solve real problems.',
    heroImage: '/images/story-creators.webp',
    heroImageAlt: 'Makers and creators working with 3D printed prototypes',
    highlights: [
      { label: 'Use Cases', value: 'Prototypes & Parts' },
      { label: 'Speed', value: 'Hours Not Weeks' },
      { label: 'Scale', value: 'On-Demand Runs' },
    ],
    cardsHeading: 'Real-World Applications',
    cardsSubheading:
      'From rapid desk prototypes to custom small-batch parts, see where desktop 3D printing shines.',
    cards: [
      {
        tag: 'Makers',
        title: 'Custom Functional Parts',
        description:
          'Replace broken brackets, build workshop jigs, and tailor hardware to exact measurements.',
        deliverable: 'Exact-fit custom hardware',
      },
      {
        tag: 'Designers',
        title: 'Rapid Product Validation',
        description:
          'Hold physical iterations in your hand within hours instead of waiting weeks for external quotes.',
        deliverable: 'Same-day test iterations',
      },
      {
        tag: 'Studios',
        title: 'On-Demand Small Runs',
        description:
          'Produce short-run accessories and enclosures without holding large upfront inventory.',
        deliverable: 'Zero-inventory production',
      },
    ],
    splitEyebrow: 'PRACTICAL MINDSET',
    splitTitleLight: 'Start Small, Iterate',
    splitTitleBold: 'Fast, Build Confidence.',
    splitDescription:
      'Every capable maker starts with one reliable print. Mastering the fundamentals opens the door to custom tools, gifts, and niche products.',
    splitPoints: [
      'Focus on solving specific everyday or niche workflow problems',
      'Validate physical ergonomics early through fast test prints',
      'Build repeatable quality before scaling print volume',
    ],
    callout: {
      title: 'Iterate in hours',
      body: 'Desktop 3D printing turns physical product iteration into a same-day feedback loop.',
    },
    splitImage: '/images/story-designers.webp',
    splitImageAlt: 'Product designer reviewing 3D printed models',
    relatedHrefs: ['/programs/who-its-for', '/programs/learning-journey', '/resources/material-guide'],
  },
};

export const ALL_SUBPAGE_LIST = Object.values(SUBPAGES);
