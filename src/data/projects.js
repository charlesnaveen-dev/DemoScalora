import hutomateHomeDesktopWebp from '../assets/projects/hutomate/home-hero-desktop.webp';
import hutomateHomeDesktopJpg from '../assets/projects/hutomate/home-hero-desktop.jpg';
import hutomateHomeMobileWebp from '../assets/projects/hutomate/home-hero-mobile.webp';
import hutomateHomeMobileJpg from '../assets/projects/hutomate/home-hero-mobile.jpg';
import hutomateCapabilitiesDesktopWebp from '../assets/projects/hutomate/capabilities-hero-desktop.webp';
import hutomateCapabilitiesDesktopJpg from '../assets/projects/hutomate/capabilities-hero-desktop.jpg';
import hutomateCapabilitiesMobileWebp from '../assets/projects/hutomate/capabilities-mobile.webp';
import hutomateCapabilitiesMobileJpg from '../assets/projects/hutomate/capabilities-mobile.jpg';
import hutomateExecutionDesktopWebp from '../assets/projects/hutomate/integrated-execution-desktop.webp';
import hutomateExecutionDesktopJpg from '../assets/projects/hutomate/integrated-execution-desktop.jpg';
import hutomateIndustriesDesktopWebp from '../assets/projects/hutomate/industries-orbital-desktop.webp';
import hutomateIndustriesDesktopJpg from '../assets/projects/hutomate/industries-orbital-desktop.jpg';
import hutomateProcessDesktopWebp from '../assets/projects/hutomate/process-cards-desktop.webp';
import hutomateProcessDesktopJpg from '../assets/projects/hutomate/process-cards-desktop.jpg';

import bexleyHomeDesktopWebp from '../assets/projects/bexley-lifescience/home-hero-desktop.webp';
import bexleyHomeDesktopJpg from '../assets/projects/bexley-lifescience/home-hero-desktop.jpg';
import bexleyHomeMobileWebp from '../assets/projects/bexley-lifescience/home-hero-mobile.webp';
import bexleyHomeMobileJpg from '../assets/projects/bexley-lifescience/home-hero-mobile.jpg';
import bexleyCatalogDesktopWebp from '../assets/projects/bexley-lifescience/products-catalog-desktop.webp';
import bexleyCatalogDesktopJpg from '../assets/projects/bexley-lifescience/products-catalog-desktop.jpg';
import bexleyDetailDesktopWebp from '../assets/projects/bexley-lifescience/product-detail-desktop.webp';
import bexleyDetailDesktopJpg from '../assets/projects/bexley-lifescience/product-detail-desktop.jpg';
import bexleyDetailMobileWebp from '../assets/projects/bexley-lifescience/product-detail-mobile.webp';
import bexleyDetailMobileJpg from '../assets/projects/bexley-lifescience/product-detail-mobile.jpg';
import bexleyDistributionDesktopWebp from '../assets/projects/bexley-lifescience/distribution-desktop.webp';
import bexleyDistributionDesktopJpg from '../assets/projects/bexley-lifescience/distribution-desktop.jpg';
import bexleyContactDesktopWebp from '../assets/projects/bexley-lifescience/contact-enquiry-desktop.webp';
import bexleyContactDesktopJpg from '../assets/projects/bexley-lifescience/contact-enquiry-desktop.jpg';

import dwingsHomeDesktopWebp from '../assets/projects/dwings-live/hero-desktop.webp';
import dwingsHomeDesktopJpg from '../assets/projects/dwings-live/hero-desktop.jpg';

/**
 * Centralised portfolio project & case study registry for SCALAROW.
 * Assets are stored in `src/assets/projects/<project-slug>/` with explicit
 * Retina 2x DPR dimensions (1920x1200 desktop, 780x1688 mobile).
 */
export const workPageContent = {
  seo: {
    title: 'Work — Digital Craft & Case Studies | SCALAROW',
    description:
      'Explore SCALAROW work across independent brand experiences, client platforms, and concept demonstrations, including Hutomate, Bexley LifeScience, and D-Wings.',
  },
  hero: {
    eyebrow: 'Our work',
    title: 'Recent projects',
    description: "Websites we've designed and built, from first idea to launch.",
  },
  closing: {
    eyebrow: null,
    title: 'Have a project in mind?',
    description: "Let's build something that moves your business forward.",
    primaryCta: { label: 'Start a project', href: '/contact' },
    secondaryCta: { label: 'Book a call', href: '/contact' },
    secondaryVariant: 'link',
  },
};

const hutomateMedia = {
  homeHeroDesktop: {
    webp: hutomateHomeDesktopWebp,
    src: hutomateHomeDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com',
    pageLabel: 'Homepage Hero',
    alt: 'Hutomate desktop homepage showing the AI-Powered. Business-Engineered. headline over a dark 3D wave backdrop and integration bar.',
    caption: 'Homepage hero and platform integration bar on a #071923 dark canvas.',
  },
  homeHeroMobile: {
    webp: hutomateHomeMobileWebp,
    src: hutomateHomeMobileJpg,
    width: 780,
    height: 1688,
    pageLabel: 'Mobile Homepage',
    alt: 'Hutomate mobile homepage at 390px showing stacked action pills and the platform integration bar.',
  },
  capabilitiesDesktop: {
    webp: hutomateCapabilitiesDesktopWebp,
    src: hutomateCapabilitiesDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/capabilities',
    pageLabel: 'Capabilities Hero',
    alt: 'Hutomate Capabilities overview hero featuring the tilted glassmorphic Intelligence Matrix architectural card.',
    caption: 'Capabilities overview pairing editorial typography with the glassmorphic Intelligence Matrix panel.',
  },
  capabilitiesMobile: {
    webp: hutomateCapabilitiesMobileWebp,
    src: hutomateCapabilitiesMobileJpg,
    width: 780,
    height: 1688,
    pageLabel: 'Mobile Capabilities',
    alt: 'Hutomate mobile Capabilities page showing responsive typography and the Intelligence Matrix visual.',
  },
  integratedExecutionDesktop: {
    webp: hutomateExecutionDesktopWebp,
    src: hutomateExecutionDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/capabilities',
    pageLabel: 'Integrated Execution',
    alt: 'Hutomate interactive How It All Works Together section synchronizing four stage selectors with a connected Capture, Automate, Execute, and Grow workflow diagram.',
    caption: 'Interactive Capture -> Automate -> Execute -> Grow loop linking selector controls to node state.',
  },
  industriesOrbitalDesktop: {
    webp: hutomateIndustriesDesktopWebp,
    src: hutomateIndustriesDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/#industries',
    pageLabel: 'Industries Hub',
    alt: 'Hutomate Industries We Serve section displaying a central hub connected radially to 12 industry routes.',
    caption: 'Radial 12-sector orbital diagram routing directly to dedicated industry workflows.',
  },
  processCardsDesktop: {
    webp: hutomateProcessDesktopWebp,
    src: hutomateProcessDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/#process',
    pageLabel: 'Delivery Framework',
    alt: 'Hutomate 5-phase methodology cards showing Discover, Architect (active), Build, Deploy, and Optimize stages.',
    caption: 'Interactive 5-phase delivery strip highlighting stage artifacts and architecture milestones.',
  },
};

const bexleyMedia = {
  homeHeroDesktop: {
    webp: bexleyHomeDesktopWebp,
    src: bexleyHomeDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'bexleylifescience.com',
    pageLabel: 'Homepage Hero',
    alt: 'Bexley LifeScience desktop homepage featuring capsule photography, floating pill navigation, and the Reliable Pharmaceutical Distribution headline.',
    caption: 'Homepage hero with floating pill header and regional healthcare trust strip.',
  },
  homeHeroMobile: {
    webp: bexleyHomeMobileWebp,
    src: bexleyHomeMobileJpg,
    width: 780,
    height: 1688,
    pageLabel: 'Mobile Hero',
    alt: 'Bexley LifeScience mobile homepage at 390px displaying stacked CTA buttons over capsule photography.',
  },
  productsCatalogDesktop: {
    webp: bexleyCatalogDesktopWebp,
    src: bexleyCatalogDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'bexleylifescience.com/products',
    pageLabel: 'Product Catalog',
    alt: 'Bexley LifeScience Products page displaying cardiology formulation packshots for ATORLOW 10, ATORLOW 20, and ATORLOW CV 10.',
    caption: 'Structured 9-formulation portfolio grid spanning Cardiology, Diabetology, Respiratory Care, and Nutraceuticals.',
  },
  productDetailDesktop: {
    webp: bexleyDetailDesktopWebp,
    src: bexleyDetailDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'bexleylifescience.com/products/atorlow-10',
    pageLabel: 'Formulation Detail',
    alt: 'Bexley LifeScience ATORLOW 10 product detail page displaying packshot artwork alongside generic composition, packaging size, and therapeutic category cards.',
    caption: 'Dedicated formulation route (/products/atorlow-10) organizing clinical specifications cleanly.',
  },
  productDetailMobile: {
    webp: bexleyDetailMobileWebp,
    src: bexleyDetailMobileJpg,
    width: 780,
    height: 1688,
    pageLabel: 'Mobile Detail',
    alt: 'Bexley LifeScience mobile ATORLOW 10 product detail page displaying category badge and packshot card.',
  },
  distributionDesktop: {
    webp: bexleyDistributionDesktopWebp,
    src: bexleyDistributionDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'bexleylifescience.com/distribution',
    pageLabel: 'Distribution Logistics',
    alt: 'Bexley LifeScience Statewide Distribution section pairing Chennai network copy with the dark Centralized Supply Logistics architecture card.',
    caption: 'Chennai-to-Tamil Nadu B2B supply overview paired with the Centralized Supply Logistics panel.',
  },
  contactEnquiryDesktop: {
    webp: bexleyContactDesktopWebp,
    src: bexleyContactDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'bexleylifescience.com/contact',
    pageLabel: 'B2B Enquiry',
    alt: 'Bexley LifeScience Contact page displaying Chennai contact metadata, statutory Drug License and GSTIN credentials, and the WhatsApp enquiry builder.',
    caption: 'Direct contact hub pairing visible regulatory credentials with a WhatsApp B2B enquiry builder.',
  },
};

const dwingsMedia = {
  homeHeroDesktop: {
    webp: dwingsHomeDesktopWebp,
    src: dwingsHomeDesktopJpg,
    width: 1024,
    height: 640,
    urlLabel: 'd-wings.vercel.app',
    pageLabel: 'Homepage Hero',
    alt: 'D-Wings concept website homepage presenting The Poetry of Couture and bespoke craftsmanship over an editorial fashion campaign.',
    caption: 'Editorial couture hero pairing campaign photography with restrained luxury typography.',
  },
};

/**
 * Published portfolio entries (ordered intentionally: Hutomate first, Bexley second).
 *
 * @type {import('./projects').CaseStudyProject[]}
 */
export const projects = [
  {
    slug: 'hutomate',
    number: '01',
    title: 'Hutomate',
    tagline: 'Hutomate — AI Systems & Automation Experience',
    classification: 'Independent Brand & Digital Experience',
    shortDescription:
      'An independent brand and multi-route digital experience presenting AI agents, workflow automation, Voice AI, 12 sector architectures, and a 5-phase delivery framework.',
    cardDescription:
      'An independent brand experience presenting AI agents, workflow automation, Voice AI and intelligent business solutions.',
    cardTags: ['Website', 'AI Solutions', 'Automation'],
    type: 'website',
    layout: 'featured',
    aspectRatio: '16 / 10',
    accent: 'orange',
    industry: 'AI Systems & Intelligent Automation',
    services: [
      'Brand Direction',
      'UI/UX Architecture',
      'Interactive Workflow Diagrams',
      'Frontend Engineering',
    ],
    liveUrl: 'https://www.hutomate.com',
    domain: 'hutomate.com',
    thumbnail: hutomateMedia.homeHeroDesktop,
    heroVisual: {
      mode: 'browser-with-mobile',
      primary: hutomateMedia.homeHeroDesktop,
      mobile: hutomateMedia.homeHeroMobile,
    },
    overview: {
      heading: 'A multi-layered digital experience for applied AI systems',
      paragraphs: [
        'Hutomate was created as an independent brand and digital architecture demonstration exploring how an AI systems studio can communicate autonomous agents, workflow orchestration, Voice AI, and bespoke integrations without relying on generic templates.',
        'Across dedicated routes for Capabilities (/capabilities/*), 12 specialized Industries (/industries/*), a 5-stage Delivery Process (/process), and consultation intake (/start-project, /contact), the site translates technical operational workflows into interactive visual systems.',
      ],
      metadata: [
        {
          label: 'Classification',
          value: 'Independent Brand & Digital Experience',
        },
        {
          label: 'Domain Focus',
          value: 'AI Agents, Automation & Voice AI',
        },
        {
          label: 'Site Architecture',
          value: 'Homepage, 4 Capability Pillars, 12 Sector Pages & Process',
        },
        {
          label: 'Disciplines',
          value: 'Brand Direction, UI/UX Architecture, Frontend Engineering',
        },
        {
          label: 'Live Reference',
          value: 'hutomate.com',
        },
      ],
    },
    challenge: {
      eyebrow: '02 / Design objectives',
      heading: 'Making multi-tool AI workflows concrete and inspectable.',
      description:
        'Automation and AI websites often hide operational mechanics behind vague claims. Hutomate set out to express concrete engineering patterns—multichannel ingestion, API routing, human-in-the-loop governance, and staged cutovers—through calm visual hierarchy and interactive state diagrams.',
      painPoints: [
        'Separating four technical disciplines—AI Agents, Workflow Automation, Voice AI, and Custom Systems—into clear navigable paths',
        'Visualizing real cross-tool orchestration across Slack, Gmail, WhatsApp, HubSpot, Zapier, Google Sheets, Salesforce, and Notion',
        'Mapping distinct workflow applications across 12 industries without cluttering top-level navigation',
        'Surfacing delivery stages, human approval checkpoints, and non-training data boundaries clearly upfront',
      ],
      visual: hutomateMedia.capabilitiesDesktop,
      secondaryVisual: hutomateMedia.integratedExecutionDesktop,
    },
    approach: {
      eyebrow: '03 / Design approach',
      heading: 'Atmospheric dark framing balanced with architectural system diagrams.',
      description:
        'The experience opens on a deep midnight navy canvas (#071923) with electric cyan accents (#83DDE2) before transitioning into crisp light surfaces (#F4F7F7) anchored by deep teal (#167C80) interactive diagrams, radial sector maps, and stage-gate process cards.',
      pillars: [
        'Dark-to-light chapter transitions separating brand narrative from system blueprints',
        'Interactive Capture -> Automate -> Execute -> Grow execution loop',
        '12-node radial sector diagram adapting cleanly to mobile grids',
        'Morphing top navigation transitioning from dark header to floating white pill',
      ],
      visual: {
        mode: 'browser-single',
        primary: hutomateMedia.capabilitiesDesktop,
      },
    },
    experienceShowcase: {
      eyebrow: '04 / Experience showcase',
      heading: 'Homepage, capability flows, sector mapping & process architecture',
      subheading:
        'Selected visual compositions across the desktop and mobile experience, maintaining Hutomate’s native dark-navy and teal interface palette.',
      anchorStory: {
        title: 'Integrated Execution Workflow',
        description:
          'On the Capabilities hub, four selectable execution stages synchronize on the left with a connected four-node workflow diagram on the right—illustrating how signals move from multichannel capture through validation, agent execution, and continuous optimization.',
        mode: 'browser-layered',
        screens: [
          hutomateMedia.integratedExecutionDesktop,
          hutomateMedia.capabilitiesDesktop,
        ],
      },
      highlights: [
        {
          id: 'hutomate-industries',
          title: '12-Sector Orbital Architecture',
          description:
            'An interactive radial hub links a central Hutomate node to 12 industry routes—from Legal Practices and Healthcare to Financial Services and E-Commerce—paired with dedicated mobile capability views.',
          align: 'left',
          composition: 'browser-with-mobile',
          screens: [
            hutomateMedia.industriesOrbitalDesktop,
            hutomateMedia.capabilitiesMobile,
          ],
        },
        {
          id: 'hutomate-process',
          title: 'Interactive 5-Phase Delivery Framework',
          description:
            'Five clickable methodology cards (Discover, Architect, Build, Deploy, Optimize) expose phase deliverables, progress indicators, and engineering checkpoints directly on the homepage and dedicated /process route.',
          align: 'right',
          composition: 'browser-single',
          screens: [hutomateMedia.processCardsDesktop],
        },
      ],
      gallery: {
        title: 'Key Interface Views',
        subtitle:
          'Step through the primary desktop compositions across homepage, capabilities, industry mapping, and methodology.',
        kind: 'browser',
        screens: [
          hutomateMedia.homeHeroDesktop,
          hutomateMedia.capabilitiesDesktop,
          hutomateMedia.integratedExecutionDesktop,
          hutomateMedia.industriesOrbitalDesktop,
          hutomateMedia.processCardsDesktop,
        ],
      },
    },
    features: {
      eyebrow: '05 / Implemented architecture',
      heading: 'Interactive structure built across every route',
      intro:
        'Each page pairs clean editorial hierarchy with interactive UI components built to clarify technical scope.',
      items: [
        {
          number: '01',
          title: 'Scroll-Morphing Navigation & Capabilities Dropdown',
          tag: 'Navigation',
          description:
            'Transitions from a flush dark header at scroll top into a centered floating white pill bar with an accessible Capabilities submenu linking directly to all four technical pillars.',
        },
        {
          number: '02',
          title: 'Synchronized 4-Stage Execution Diagram',
          tag: 'Capabilities',
          description:
            'Interactive tab controls (01 Capture through 04 Grow) visually highlight stage relationships across multichannel intake, API orchestration, autonomous agents, and telemetry.',
        },
        {
          number: '03',
          title: 'Radial 12-Sector Hub with Mobile Grid Adaptation',
          tag: 'Industries',
          description:
            'Connects 12 clickable sector cards around a central hub on desktop while reorganizing into a scannable 2-column grid with uppercase category labels on mobile.',
        },
        {
          number: '04',
          title: 'Interactive 5-Phase Methodology & Stage-Gate Spec',
          tag: 'Process',
          description:
            'Highlights active phase selection alongside dedicated /process roadmap cards detailing deliverables, client time commitment, and staged cutover governance.',
        },
      ],
    },
    designSystem: {
      eyebrow: '06 / Visual direction',
      heading: 'Hutomate interface palette & typography tokens',
      description:
        'Extracted directly from the live stylesheet: deep midnight navy grounds paired with clinical cloud-white surfaces, deep teal controls, and electric cyan dark-mode accents.',
      colors: [
        { name: 'Midnight Navy', hex: '#071923', role: 'Dark Hero & Canvas' },
        { name: 'Deep Ocean', hex: '#0B3038', role: 'Elevated Dark Surface' },
        { name: 'Deep Teal', hex: '#167C80', role: 'Light CTAs & Active State' },
        { name: 'Electric Cyan', hex: '#83DDE2', role: 'Dark Highlights & Rules' },
        { name: 'Cloud White', hex: '#F4F7F7', role: 'Light Section Canvas' },
        { name: 'Charcoal', hex: '#17252B', role: 'Primary Ink' },
      ],
      typography: [
        {
          role: 'Display & Body UI',
          family: 'Inter (300–800)',
          sample: 'AI-Powered. Business-Engineered.',
          notes: 'Tight negative tracking on display headlines paired with clean 1rem body prose.',
        },
        {
          role: 'Technical Telemetry',
          family: 'JetBrains Mono (400–600)',
          sample: 'PHASE 02 // ARCHITECT · SYS // ARCH',
          notes: 'Used for stage tags, eyebrows, and architectural diagram badges.',
        },
      ],
      principles: [
        'High-contrast dark and light chapter alternation',
        'Interactive node diagrams instead of static stock illustrations',
        'Consistent numbered eyebrows across capabilities and process stages',
      ],
    },
    techStack: {
      eyebrow: '07 / Technical foundation',
      heading: 'Frontend architecture observed in production',
      description:
        'Built as a responsive single-page React application with scroll-triggered GSAP motion and modular CSS tokens.',
      groups: [
        {
          category: 'Frontend & Motion',
          items: ['React', 'GSAP', 'CSS Custom Properties', 'Fluid clamp() Type', 'Vector Icons'],
        },
        {
          category: 'Build & Delivery',
          items: ['Vite / Rolldown', 'Route Code Splitting', 'Vercel Hosting'],
        },
      ],
    },
    outcome: {
      eyebrow: '08 / Conclusion',
      heading: 'A cohesive digital blueprint for applied AI systems.',
      summary:
        'Hutomate brings together interactive capability flows, 12 industry routes, and a transparent 5-phase delivery framework into a single, inspectable web experience—clarifying complex automation engineering without generic hype.',
      visual: {
        mode: 'mobile-bleed',
        primary: hutomateMedia.homeHeroMobile,
      },
    },
  },
  {
    slug: 'bexley-lifescience',
    number: '02',
    title: 'Bexley LifeScience',
    tagline: 'Bexley LifeScience — Pharmaceutical Distribution Showcase',
    classification: 'Client Project',
    shortDescription:
      'A concept website demonstrating B2B pharmaceutical distribution clarity, a 9-formulation catalog architecture, statutory license visibility, and WhatsApp-based trade enquiry routing.',
    cardTitle: 'Bexley LifeScience',
    cardDescriptor: 'Pharmaceutical Distribution',
    cardDescription:
      'A professional digital experience designed to present pharmaceutical products, distribution capabilities and business enquiries clearly.',
    cardServices: ['Website Design', 'Information Architecture', 'Frontend Engineering'],
    type: 'website',
    layout: 'asymmetric-left',
    aspectRatio: '16 / 10',
    accent: 'teal',
    industry: 'Healthcare & Pharmaceutical Distribution',
    services: [
      'Website Design',
      'Information Architecture',
      'Frontend Engineering',
      'B2B Enquiry UX',
    ],
    liveUrl: 'https://bexleylifescience.com',
    domain: 'bexleylifescience.com',
    thumbnail: bexleyMedia.homeHeroDesktop,
    secondaryThumbnail: bexleyMedia.productDetailDesktop,
    heroVisual: {
      mode: 'browser-with-mobile',
      primary: bexleyMedia.homeHeroDesktop,
      mobile: bexleyMedia.homeHeroMobile,
    },
    overview: {
      heading: 'Demonstrating clear B2B pharmaceutical procurement online',
      paragraphs: [
        'Bexley LifeScience is a concept website demonstration modeling the digital presence of a Chennai-based B2B pharmaceutical distributor serving hospitals, retail pharmacies, and clinical stockists across Tamil Nadu.',
        'The site spans five core routes (/, /about, /products, /distribution, /contact) plus nine individual formulation specification pages (/products/:slug) across Cardiology, Diabetology, Respiratory Care, and Nutraceuticals.',
      ],
      metadata: [
        {
          label: 'Classification',
          value: 'Concept Project / Website Demonstration',
        },
        {
          label: 'Domain Focus',
          value: 'B2B Pharmaceutical Distribution',
        },
        {
          label: 'Region Modeled',
          value: 'Chennai & Tamil Nadu',
        },
        {
          label: 'Scope Demonstrated',
          value: '5 Core Pages & 9 Formulation Routes',
        },
        {
          label: 'Live Reference',
          value: 'bexleylifescience.com',
        },
      ],
    },
    challenge: {
      eyebrow: '02 / Concept objectives',
      heading: 'Organizing formulation data, statutory trust, and fast B2B enquiries.',
      description:
        'Regional pharmaceutical distribution websites frequently rely on static brochure layouts or unformatted PDF lists. This concept demonstrates how structured product pages, visible licensing details, and mobile-first trade enquiries can create immediate clarity for clinical buyers.',
      painPoints: [
        'Surfacing statutory Drug License (TN/TNJ/00217/20B & 21B) and GSTIN details transparently across About, Contact, and Footer',
        'Structuring 9 therapeutic formulations with clear generic compositions, pack sizes, and packshot visuals',
        'Explaining centralized Chennai dispatch logistics and daily order hours without dense prose',
        'Streamlining mobile product lookup and direct WhatsApp B2B enquiry initiation',
      ],
      visual: bexleyMedia.productsCatalogDesktop,
      secondaryVisual: bexleyMedia.productDetailDesktop,
    },
    approach: {
      eyebrow: '03 / Architectural approach',
      heading: 'Clinical typography, structured product specs, and direct trade contact.',
      description:
        'Built around deep clinical navy (#0A2540) and medical emerald (#00A65A) over crisp off-white grounds, the layout guides procurement teams cleanly from formulation discovery to regional logistics verification and WhatsApp enquiry.',
      pillars: [
        'Dedicated /products/:slug specification route per formulation',
        'Translucent floating pill navigation compacting cleanly on scroll',
        'Centralized Supply Logistics card highlighting dispatch hours',
        'Client-side B2B enquiry builder with custom product toggle',
      ],
      visual: {
        mode: 'browser-single',
        primary: bexleyMedia.distributionDesktop,
      },
    },
    experienceShowcase: {
      eyebrow: '04 / Experience showcase',
      heading: 'Product catalog architecture, logistics clarity & mobile procurement',
      subheading:
        'Key desktop and mobile interfaces captured directly from the live demonstration site, preserving Bexley LifeScience’s navy-and-emerald identity.',
      anchorStory: {
        title: 'Portfolio Grid to Formulation Specification',
        description:
          'Procurement teams move from the 9-product therapeutic catalog (/products) directly into individual specification routes (/products/atorlow-10) detailing generic composition, packaging format, therapeutic category, and direct WhatsApp enquiry links.',
        mode: 'browser-layered',
        screens: [
          bexleyMedia.productsCatalogDesktop,
          bexleyMedia.productDetailDesktop,
        ],
      },
      highlights: [
        {
          id: 'bexley-mobile',
          title: 'Mobile Discovery & Formulation Lookup',
          description:
            'Responsive breakpoints adapt the homepage hero, numbered navigation drawer (01–05), and product specification views cleanly to 390px viewports without horizontal overflow.',
          align: 'left',
          composition: 'mobile-dual',
          screens: [
            bexleyMedia.homeHeroMobile,
            bexleyMedia.productDetailMobile,
          ],
        },
        {
          id: 'bexley-enquiry',
          title: 'Regulatory Transparency & WhatsApp Enquiry Builder',
          description:
            'The /contact route pairs Chennai hub hours and statutory license records with an interactive B2B form featuring a product selector, custom product toggle, and formatted WhatsApp handoff.',
          align: 'right',
          composition: 'browser-single',
          screens: [bexleyMedia.contactEnquiryDesktop],
        },
      ],
      gallery: {
        title: 'Key Interface Views',
        subtitle:
          'Browse the primary desktop screens demonstrating distribution messaging, portfolio specs, and B2B contact workflows.',
        kind: 'browser',
        screens: [
          bexleyMedia.homeHeroDesktop,
          bexleyMedia.productsCatalogDesktop,
          bexleyMedia.productDetailDesktop,
          bexleyMedia.distributionDesktop,
          bexleyMedia.contactEnquiryDesktop,
        ],
      },
    },
    features: {
      eyebrow: '05 / Demonstrated functionality',
      heading: 'Structured features built into the demonstration',
      intro:
        'Designed around practical B2B browsing and enquiry flows, while keeping scope transparent without backend CRM claims.',
      items: [
        {
          number: '01',
          title: '9 Indexable Formulation Detail Pages',
          tag: 'Catalog',
          description:
            'Each product (/products/atorlow-10 through rosport-gold-10) renders dedicated packshot media, generic composition, packaging size, category badge, and related formulations backed by a 14-URL sitemap.',
        },
        {
          number: '02',
          title: 'Interactive B2B WhatsApp Enquiry Builder',
          tag: 'Contact UX',
          description:
            'Client-side validated form capturing organization name, phone, email, formulation selection (with an inline custom-product input toggle), and order notes before opening a pre-formatted WhatsApp message.',
        },
        {
          number: '03',
          title: 'Statewide Distribution & Logistics Panel',
          tag: 'Operations',
          description:
            'Contrasting dark navy operational summary highlighting the Chennai operations hub, statewide Tamil Nadu coverage, and daily trade hours (8:00 AM – 10:00 PM).',
        },
        {
          number: '04',
          title: 'Visible Statutory Credentials Across Pages',
          tag: 'Compliance',
          description:
            'Drug License (TN/TNJ/00217/20B & 21B) and GSTIN registration details presented cleanly on About, Contact, and Footer landmarks.',
        },
      ],
    },
    designSystem: {
      eyebrow: '06 / Visual direction',
      heading: 'Clinical palette & typographic structure',
      description:
        'Extracted from the live CSS system: high-contrast navy anchors paired with emerald medical accents and crisp white product cards.',
      colors: [
        { name: 'Primary Navy', hex: '#0A2540', role: 'Headings & Dark Bands' },
        { name: 'Brand Green', hex: '#00A65A', role: 'Primary CTAs & Eyebrows' },
        { name: 'Mint Tint', hex: '#E6F7ED', role: 'Soft Accent Surfaces' },
        { name: 'Clinical Canvas', hex: '#F8FAFC', role: 'Page Background' },
        { name: 'Pure Surface', hex: '#FFFFFF', role: 'Product & Spec Cards' },
        { name: 'Primary Ink', hex: '#0F172A', role: 'Body Copy' },
      ],
      typography: [
        {
          role: 'Display & Headings',
          family: 'Manrope (600, 700, 800)',
          sample: 'Reliable Pharmaceutical Distribution.',
          notes: 'Fluid clamp() sizing across hero and section headlines.',
        },
        {
          role: 'Specification & Body Copy',
          family: 'Inter (400, 600, 700)',
          sample: 'Atorvastatin 10 mg · 10 x 10 Strip',
          notes: 'Used for formulation compositions, statutory details, and enquiry forms.',
        },
      ],
      principles: [
        'Generous clinical whitespace around pharmaceutical packshots',
        'Distinct left-border accent coding on specification rows',
        'Alternating white, subtle slate, and dark navy contrast bands',
      ],
    },
    techStack: {
      eyebrow: '07 / Technical foundation',
      heading: 'Frontend implementation details',
      description:
        'Delivered as a lightweight React + Vite application utilizing optimized WebP media and client-side enquiry formatting.',
      groups: [
        {
          category: 'Frontend & Styling',
          items: ['React', 'Vite', 'CSS Custom Properties', 'Fluid clamp() Typography', 'Lucide Icons'],
        },
        {
          category: 'Assets & Routing',
          items: ['WebP Product Packshots', 'XML Sitemap & Robots', 'WhatsApp Deep-Link Routing', 'Vercel Hosting'],
        },
      ],
    },
    outcome: {
      eyebrow: '08 / Conclusion',
      heading: 'Structured pharmaceutical discovery built for clinical buyers.',
      summary:
        'By pairing transparent statutory credentials, dedicated formulation specification routes, and a direct WhatsApp enquiry builder, Bexley LifeScience demonstrates how regional healthcare distribution can feel clear, trustworthy, and fast on any device.',
      visual: {
        mode: 'mobile-bleed',
        primary: bexleyMedia.productDetailMobile,
      },
    },
  },
  {
    slug: 'd-wings',
    number: '03',
    title: 'D-Wings',
    tagline: 'D-Wings — Editorial Couture & Fashion Experience',
    classification: 'Concept Project / Website Demonstration',
    projectType: 'Concept Project',
    shortDescription:
      'An editorial-inspired e-commerce concept experience designed for a contemporary fashion brand, pairing couture campaign imagery with calm collection browsing.',
    cardTitle: 'D-Wings',
    cardDescriptor: 'Fashion & Couture',
    cardDescription:
      'An editorial-inspired e-commerce concept combining couture campaign imagery with an elegant fashion browsing experience.',
    cardServices: ['Creative Direction', 'Editorial UI/UX', 'Frontend Engineering'],
    type: 'website',
    layout: 'grid',
    aspectRatio: '16 / 10',
    accent: 'orange',
    industry: 'Fashion & Couture',
    services: [
      'Creative Direction',
      'Editorial UI/UX',
      'E-Commerce Concept',
      'Frontend Engineering',
    ],
    liveUrl: 'https://d-wings.vercel.app',
    domain: 'd-wings.vercel.app',
    thumbnail: dwingsMedia.homeHeroDesktop,
    heroVisual: {
      mode: 'browser-single',
      primary: dwingsMedia.homeHeroDesktop,
    },
    overview: {
      heading: 'An editorial digital storefront concept for contemporary couture',
      paragraphs: [
        'D-Wings is a concept website demonstration exploring how an independent fashion and couture label can present seasonal lookbooks, bespoke craftsmanship, and curated collections online without generic e-commerce clutter.',
        'Built as an editorial-first storefront prototype, the experience balances full-bleed campaign photography, restrained serif and sans-serif typographic hierarchy, and distraction-free product discovery.',
      ],
      metadata: [
        {
          label: 'Classification',
          value: 'Concept Project / Website Demonstration',
        },
        {
          label: 'Domain Focus',
          value: 'Editorial Fashion & Couture E-Commerce',
        },
        {
          label: 'Disciplines',
          value: 'Creative Direction, Editorial UI/UX, Frontend Engineering',
        },
        {
          label: 'Live Reference',
          value: 'd-wings.vercel.app',
        },
      ],
    },
    challenge: {
      eyebrow: '02 / Concept objectives',
      heading: 'Balancing editorial storytelling with effortless collection browsing.',
      description:
        'Fashion storefronts often force a trade-off between atmospheric brand campaigns and usable shopping flows. This concept demonstrates how editorial pacing and clean product presentation can coexist.',
      painPoints: [
        'Keeping full-bleed couture campaign photography legible alongside clear navigation and CTAs',
        'Structuring collection discovery so garments feel curated rather than crowded in dense grids',
        'Maintaining responsive visual rhythm across desktop widescreen and mobile viewports',
        'Presenting bespoke craftsmanship and brand story without slowing down product browsing',
      ],
      visual: dwingsMedia.homeHeroDesktop,
    },
    approach: {
      eyebrow: '03 / Design approach',
      heading: 'Warm editorial tones, disciplined whitespace, and tactile visual framing.',
      description:
        'The concept pairs high-contrast editorial typography with generous breathing room, allowing garment textures, silhouettes, and bespoke details to lead the visual hierarchy.',
      pillars: [
        'Editorial hero framing with clear focal hierarchy over campaign imagery',
        'Curated collection storytelling paired with clean product cards',
        'Responsive layout structure tuned for both desktop lookbooks and mobile browsing',
      ],
      visual: {
        mode: 'browser-single',
        primary: dwingsMedia.homeHeroDesktop,
      },
    },
    experienceShowcase: {
      eyebrow: '04 / Experience showcase',
      heading: 'Editorial couture framing & restrained storefront pacing',
      subheading:
        'Captured from the live D-Wings concept demonstration at d-wings.vercel.app.',
      anchorStory: {
        title: 'The Poetry of Couture — Editorial Hero',
        description:
          'The opening viewport pairs full-bleed campaign photography with restrained serif display typography and clear primary navigation, setting a calm, luxury-led rhythm from the first screen.',
        mode: 'browser-single',
        screens: [dwingsMedia.homeHeroDesktop],
      },
    },
    features: {
      eyebrow: '05 / Demonstrated structure',
      heading: 'Focused editorial storefront foundations',
      intro:
        'Every element in the concept is structured around visual restraint, typography, and clear browsing.',
      items: [
        {
          number: '01',
          title: 'Full-Bleed Campaign Hero',
          tag: 'Editorial UI',
          description:
            'High-contrast serif display headline and minimal overlay controls preserve the impact of seasonal couture photography.',
        },
        {
          number: '02',
          title: 'Curated Collection Pacing',
          tag: 'Discovery',
          description:
            'Generous whitespace and balanced proportions let individual pieces breathe instead of crowding the viewport.',
        },
      ],
    },
    techStack: {
      eyebrow: '06 / Technical foundation',
      heading: 'Frontend implementation details',
      description:
        'Delivered as a lightweight, responsive React web demonstration with optimized WebP campaign media.',
      groups: [
        {
          category: 'Design & UI',
          items: ['Editorial Art Direction', 'Serif + Sans Hierarchy', 'Responsive Breakpoints'],
        },
        {
          category: 'Frontend & Delivery',
          items: ['React', 'Responsive CSS Architecture', 'WebP Media Optimization', 'Vercel Hosting'],
        },
      ],
    },
    outcome: {
      eyebrow: '07 / Conclusion',
      heading: 'A calm, editorial-first fashion storefront concept.',
      summary:
        'D-Wings demonstrates how contemporary fashion brands can unite atmospheric lookbook storytelling with clean, accessible digital storefront structure.',
      visual: {
        mode: 'browser-single',
        primary: dwingsMedia.homeHeroDesktop,
      },
    },
  },
];

/**
 * Finds a published case study by URL slug.
 *
 * @param {string | undefined} slug
 * @returns {CaseStudyProject | null}
 */
export function getProjectBySlug(slug) {
  if (!slug) return null;
  return projects.find((project) => project.slug === slug) || null;
}

/**
 * Resolves the next case study for sequential navigation.
 * Returns null when fewer than two projects are published.
 *
 * @param {string} currentSlug
 * @returns {CaseStudyProject | null}
 */
export function getNextProject(currentSlug) {
  if (projects.length < 2) return null;
  const idx = projects.findIndex((project) => project.slug === currentSlug);
  if (idx < 0) return projects[0];
  return projects[(idx + 1) % projects.length];
}
