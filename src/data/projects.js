import hutomateHomeDesktopWebp from '../assets/projects/hutomate/home-hero-desktop.webp';
import hutomateHomeDesktopJpg from '../assets/projects/hutomate/home-hero-desktop.jpg';
import hutomateHomeMobileWebp from '../assets/projects/hutomate/home-hero-mobile.webp';
import hutomateHomeMobileJpg from '../assets/projects/hutomate/home-hero-mobile.jpg';
import hutomateServicesDesktopWebp from '../assets/projects/hutomate/services-explorer-desktop.webp';
import hutomateServicesDesktopJpg from '../assets/projects/hutomate/services-explorer-desktop.jpg';
import hutomateServicesMobileWebp from '../assets/projects/hutomate/services-explorer-mobile.webp';
import hutomateServicesMobileJpg from '../assets/projects/hutomate/services-explorer-mobile.jpg';
import hutomateCustomSolutionsDesktopWebp from '../assets/projects/hutomate/custom-solutions-desktop.webp';
import hutomateCustomSolutionsDesktopJpg from '../assets/projects/hutomate/custom-solutions-desktop.jpg';
import hutomateWhoWeHelpDesktopWebp from '../assets/projects/hutomate/who-we-help-desktop.webp';
import hutomateWhoWeHelpDesktopJpg from '../assets/projects/hutomate/who-we-help-desktop.jpg';
import hutomateProcessDesktopWebp from '../assets/projects/hutomate/process-steps-desktop.webp';
import hutomateProcessDesktopJpg from '../assets/projects/hutomate/process-steps-desktop.jpg';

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
    title: 'Work — Websites & Projects | SCALAROW',
    description:
      'Websites designed and built by SCALAROW, including Hutomate, Bexley LifeScience, and D-Wings.',
  },
  hero: {
    eyebrow: 'Our work',
    title: 'Recent projects',
    description: "Websites we've designed and built, ready to explore live.",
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
    alt: 'Hutomate redesigned desktop homepage showing the Make everyday business work simpler. headline alongside an interactive automation architecture diagram on a warm cream grid.',
    caption: 'Homepage hero pairing editorial typography with the interactive Universal automation architecture diagram on a #FFFFF0 canvas.',
  },
  homeHeroMobile: {
    webp: hutomateHomeMobileWebp,
    src: hutomateHomeMobileJpg,
    width: 780,
    height: 1688,
    pageLabel: 'Mobile Homepage',
    alt: 'Hutomate mobile homepage at 390px displaying the headline, Talk to our team button, and stacked automation diagram.',
  },
  servicesExplorerDesktop: {
    webp: hutomateServicesDesktopWebp,
    src: hutomateServicesDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/#services',
    pageLabel: 'Services Explorer',
    alt: 'Hutomate interactive Services Explorer featuring Conversations, Sales, Operations, and AI tabs with the AI Voice Agents workflow card in warm terracotta orange.',
    caption: 'Interactive Services Explorer pairing category and service tabs with a three-step workflow card.',
  },
  servicesExplorerMobile: {
    webp: hutomateServicesMobileWebp,
    src: hutomateServicesMobileJpg,
    width: 780,
    height: 1688,
    pageLabel: 'Mobile Services',
    alt: 'Hutomate mobile Services Explorer showing responsive category tabs and the AI Voice Agents detail card.',
  },
  customSolutionsDesktop: {
    webp: hutomateCustomSolutionsDesktopWebp,
    src: hutomateCustomSolutionsDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/services/custom-business-solutions',
    pageLabel: 'Custom Solutions',
    alt: 'Hutomate Custom Business Solutions page presenting Software and automation built around how you operate alongside a Tailored Operations Platform workspace preview.',
    caption: 'Dedicated Custom Business Solutions route (/services/custom-business-solutions) featuring an interactive operations workspace demo.',
  },
  whoWeHelpDesktop: {
    webp: hutomateWhoWeHelpDesktopWebp,
    src: hutomateWhoWeHelpDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/who-we-help',
    pageLabel: 'Industries Grid',
    alt: 'Hutomate Who We Help page presenting an architectural 4-column grid of industries including Healthcare, Real Estate, E-commerce, and Education.',
    caption: 'Dedicated Who We Help page organizing 16 industry applications in a clean editorial grid.',
  },
  processStepsDesktop: {
    webp: hutomateProcessDesktopWebp,
    src: hutomateProcessDesktopJpg,
    width: 1920,
    height: 1200,
    urlLabel: 'hutomate.com/#how-we-work',
    pageLabel: 'Delivery Process',
    alt: 'Hutomate 5-step How We Work section displaying Understand, Plan, Build and integrate, Test and launch, and Support and improve.',
    caption: 'Five-step delivery process strip detailing how each project moves from brief to live system.',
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
    cardTitle: 'Hutomate',
    tagline: 'Hutomate — AI Systems & Automation Experience',
    classification: 'Independent Brand & Digital Experience',
    shortDescription:
      'Multi-page website for an AI automation business. Covers AI agents, workflow orchestration, Voice AI, and industry-specific setups with interactive diagrams explaining how each system connects.',
    cardDescription:
      'Multi-page website for an AI automation business. Covers AI agents, workflow orchestration, Voice AI, and industry-specific setups with interactive diagrams explaining how each system connects.',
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
      heading: 'A warm editorial digital experience for applied AI and automation',
      paragraphs: [
        'Hutomate is designed as a clear, structured digital platform showing how everyday business automation, AI assistants, voice agents, and custom software connect across tools teams already run.',
        'Across 13 focused service routes (/services/*), a dedicated Who We Help directory (/who-we-help) spanning 16 industries, and a 5-step delivery process (/#how-we-work), the redesigned site replaces vague hype with concrete workflow demonstrations.',
      ],
      metadata: [
        {
          label: 'Classification',
          value: 'Independent Brand & Digital Experience',
        },
        {
          label: 'Domain Focus',
          value: 'AI Assistants, Automation & Custom Software',
        },
        {
          label: 'Site Architecture',
          value: 'Homepage, 13 Service Routes & 16-Industry Directory',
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
      heading: 'Making everyday business automation clear, calm, and inspectable.',
      description:
        'Automation and AI websites often hide operational mechanics behind abstract dark visuals and vague claims. Hutomate set out to explain real workflows—message handling, voice calls, invoice extraction, CRM follow-ups, and grounded knowledge answers—in plain language with interactive UI demos.',
      painPoints: [
        'Organizing 13 focused service offerings cleanly across Conversations, Sales, Operations, AI, and Custom Solutions',
        'Visualizing input-to-outcome automation paths across n8n, Make, Zapier, Retell AI, Vapi, Twilio, OpenAI, Google Workspace, and Microsoft 365',
        'Presenting 16 distinct industry setups on /who-we-help without overwhelming the main navigation',
        'Explaining the 5-step delivery process and realistic handoffs upfront before a project inquiry',
      ],
      visual: hutomateMedia.servicesExplorerDesktop,
      secondaryVisual: hutomateMedia.customSolutionsDesktop,
    },
    approach: {
      eyebrow: '03 / Design approach',
      heading: 'Warm cream editorial canvas paired with terracotta accents and concrete UI previews.',
      description:
        'The redesigned site trades heavy dark gradients for a warm ivory-cream canvas (#FFFFF0) over subtle architectural grid lines, grounded by near-black Bricolage Grotesque typography (#211A18) and burnt-orange terracotta accents (#C2410C). Dark accents appear selectively inside high-contrast preview frames and the closing banner.',
      pillars: [
        'Warm ivory and stone surfaces separating editorial copy from interactive workflow frames',
        'Interactive scenario diagram and tabbed Conversations / Sales / Operations / AI explorer',
        'Dedicated service routes with live example UI previews for voice calls, invoices, and custom apps',
        '4-column industry directory adapting seamlessly to single-column mobile views',
      ],
      visual: {
        mode: 'browser-single',
        primary: hutomateMedia.servicesExplorerDesktop,
      },
    },
    experienceShowcase: {
      eyebrow: '04 / Experience showcase',
      heading: 'Homepage diagram, services explorer, custom solutions & industry grid',
      subheading:
        'Selected visual compositions across the redesigned desktop and mobile experience, maintaining Hutomate’s warm cream, charcoal, and terracotta palette.',
      anchorStory: {
        title: 'Custom Business Solutions & Interactive Service Explorer',
        description:
          'Dedicated service pages like /services/custom-business-solutions pair plain-language scope summaries with animated workspace previews, while the homepage Services Explorer lets visitors compare Conversations, Sales, Operations, and AI workflows step by step.',
        mode: 'browser-layered',
        screens: [
          hutomateMedia.customSolutionsDesktop,
          hutomateMedia.servicesExplorerDesktop,
        ],
      },
      highlights: [
        {
          id: 'hutomate-industries',
          title: '16-Industry Directory & Responsive Service Explorer',
          description:
            'The /who-we-help page presents 16 industry applications—from Healthcare & Clinics and Real Estate to E-commerce and Education—in a numbered editorial grid, paired with the mobile Services Explorer experience.',
          align: 'left',
          composition: 'browser-with-mobile',
          screens: [
            hutomateMedia.whoWeHelpDesktop,
            hutomateMedia.servicesExplorerMobile,
          ],
        },
        {
          id: 'hutomate-process',
          title: 'Clear 5-Step Delivery Process',
          description:
            'Five structured columns—Understand, Plan, Build and integrate, Test and launch, and Support and improve—walk prospective clients through how each workflow moves from brief to live system.',
          align: 'right',
          composition: 'browser-single',
          screens: [hutomateMedia.processStepsDesktop],
        },
      ],
      gallery: {
        title: 'Key Interface Views',
        subtitle:
          'Step through the primary desktop compositions across the homepage, services explorer, custom business solutions, industry directory, and delivery process.',
        kind: 'browser',
        screens: [
          hutomateMedia.homeHeroDesktop,
          hutomateMedia.servicesExplorerDesktop,
          hutomateMedia.customSolutionsDesktop,
          hutomateMedia.whoWeHelpDesktop,
          hutomateMedia.processStepsDesktop,
        ],
      },
    },
    features: {
      eyebrow: '05 / Implemented architecture',
      heading: 'Interactive structure built across every route',
      intro:
        'Each page pairs warm editorial hierarchy with focused UI components built to clarify practical scope.',
      items: [
        {
          number: '01',
          title: 'Interactive Input-to-Outcome Hero Diagram',
          tag: 'Homepage',
          description:
            'Five clickable scenario tabs—Lead management, Document processing, Sales follow-ups, Internal operations, and Customer communication—highlight live routing paths from input sources to outcomes.',
        },
        {
          number: '02',
          title: 'Tabbed Services Explorer & 13 Service Routes',
          tag: 'Services',
          description:
            'Nested category and service tabs switch a warm terracotta workflow panel covering Conversations, Sales, Operations, and AI, linking directly to 13 dedicated /services/* pages.',
        },
        {
          number: '03',
          title: '16-Industry Who We Help Directory',
          tag: 'Industries',
          description:
            'Clean hairline-divided 4-column grid on /who-we-help organizing sector workflows alongside business-stage guidance for startups through enterprise teams.',
        },
        {
          number: '04',
          title: '5-Step Delivery Process & Direct Intake Form',
          tag: 'Process',
          description:
            'Clear stage-by-stage rollout overview leading directly into a focused consultation form at /#contact without distracting popups or unnecessary steps.',
        },
      ],
    },
    designSystem: {
      eyebrow: '06 / Visual direction',
      heading: 'Hutomate interface palette & typography tokens',
      description:
        'Extracted directly from the redesigned live stylesheet: warm ivory-cream grounds paired with soft stone surfaces, deep charcoal ink, and burnt-orange terracotta accents.',
      colors: [
        { name: 'Warm Ivory', hex: '#FFFFF0', role: 'Primary Page Canvas' },
        { name: 'Warm Stone', hex: '#F6F4E7', role: 'Alternate Surface' },
        { name: 'Terracotta', hex: '#C2410C', role: 'Primary CTAs & Accents' },
        { name: 'Deep Charcoal', hex: '#211A18', role: 'Display Headings & Ink' },
        { name: 'Muted Umber', hex: '#5A524E', role: 'Body Copy' },
        { name: 'Sandstone Rule', hex: '#E0DACB', role: 'Hairline Borders' },
      ],
      typography: [
        {
          role: 'Display Headlines',
          family: 'Bricolage Grotesque (400–700)',
          sample: 'Make everyday business work simpler.',
          notes: 'Geometric editorial display face with tight, approachable character.',
        },
        {
          role: 'Body & UI Copy',
          family: 'Inter (400–700)',
          sample: 'Conversations · Sales · Operations · AI',
          notes: 'Used across navigation, body copy, interactive tabs, and UI workflow previews.',
        },
      ],
      principles: [
        'Warm ivory canvas with restrained hairline grid structure',
        'Concrete product UI mockups instead of abstract stock imagery',
        'Selective terracotta accents guiding attention to key actions and step numbers',
      ],
    },
    techStack: {
      eyebrow: '07 / Technical foundation',
      heading: 'Frontend architecture observed in production',
      description:
        'Built as a responsive single-page React application with Vite, scroll-triggered GSAP motion, and modular CSS tokens.',
      groups: [
        {
          category: 'Frontend & Motion',
          items: ['React', 'GSAP', 'CSS Custom Properties', 'Inline SVG Diagrams', 'Google Fonts'],
        },
        {
          category: 'Build & Delivery',
          items: ['Vite', 'Route Code Splitting', 'Cloudflare Edge Delivery'],
        },
      ],
    },
    outcome: {
      eyebrow: '08 / Conclusion',
      heading: 'A grounded, approachable digital home for business automation.',
      summary:
        'The redesigned Hutomate brings together interactive workflow diagrams, 13 focused service routes, a 16-industry directory, and a transparent 5-step delivery process inside a calm editorial experience built around real everyday work.',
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
      'Company website for a Chennai-based pharmaceutical distributor supplying hospitals and pharmacies across Tamil Nadu. Organises nine formulations with individual spec pages, licensing details, and a direct WhatsApp enquiry form.',
    cardTitle: 'Bexley LifeScience',
    cardDescription:
      'Company website for a Chennai-based pharmaceutical distributor supplying hospitals and pharmacies across Tamil Nadu. Organises nine formulations with individual spec pages, licensing details, and a direct WhatsApp enquiry form.',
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
    shortDescription:
      'Fashion and couture storefront designed around campaign photography and lookbook pacing. Gives garments room to stand out across collections, keeping navigation minimal and browsing straightforward on desktop and mobile.',
    cardTitle: 'D-Wings',
    cardDescription:
      'Fashion and couture storefront designed around campaign photography and lookbook pacing. Gives garments room to stand out across collections, keeping navigation minimal and browsing straightforward on desktop and mobile.',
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
