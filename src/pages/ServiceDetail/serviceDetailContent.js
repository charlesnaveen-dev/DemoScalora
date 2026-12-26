/**
 * Standardized content for all six individual SCALAROW service pages.
 *
 * Follows the finalized section sequence on every service page:
 *   Hero -> 01 What We Offer -> 02 What You Get -> 03 How We Deliver
 *   -> 04 Our Work -> 05 Frequently Asked Questions (6 items)
 *   -> Final Call to Action
 *
 * Written for business owners and decision-makers: plain language, realistic
 * timelines, honest project labels, zero technical jargon, and no unsupported
 * promises or fabricated metrics.
 */

export const SERVICE_DETAIL_CONTENT = {
  'web-development': {
    pillarSlug: 'build',
    pillarLabel: 'Build',
    seo: {
      title: 'Web Development — Websites Built for Your Business | SCALAROW',
      description:
        'Custom business websites, landing pages, and online stores designed to look clear, load quickly, work on every device, and turn visits into enquiries.',
    },
    hero: {
      headline: 'Websites designed around your business, not the other way around.',
      accentWord: 'business',
      description:
        'We take the time to understand your business, your customers, and what you need from your website. From business websites and landing pages to online stores, we build clear, dependable sites that make it easy for people to trust you and get in touch.',
      cards: [
        {
          label: 'Design',
          statement: 'Look credible',
          description: 'Make a strong first impression',
          tone: 'white',
        },
        {
          label: 'Speed',
          statement: 'Loads fast',
          description: 'Keep visitors from leaving',
          tone: 'orange',
        },
        {
          label: 'SEO',
          statement: 'Get found',
          description: 'Built for search',
          tone: 'black',
        },
        {
          label: 'Leads',
          statement: 'Turn visits into enquiries',
          description: 'Clear calls to action',
          tone: 'teal',
        },
      ],
    },
    whatWeOffer: {
      introduction:
        'Every website has a different job to do. Here are the main types of web projects we plan, design, and build for businesses.',
      items: [
        {
          id: 'business-websites',
          title: 'Business Websites',
          description:
            'Multi-page websites that introduce your company, clearly explain your services, and give prospective clients confidence to reach out.',
        },
        {
          id: 'landing-pages',
          title: 'Landing Pages',
          description:
            'Focused pages built around a single service, campaign, or offer so visitors understand the value quickly and know the next step.',
        },
        {
          id: 'ecommerce-websites',
          title: 'Online Stores',
          description:
            'E-commerce websites designed for clear product browsing, straightforward checkout, and easier order management for your team.',
        },
        {
          id: 'product-catalogs',
          title: 'Service & Product Catalogs',
          description:
            'Structured websites for distributors, clinics, and B2B suppliers who need organised product listings paired with direct enquiry options.',
        },
        {
          id: 'website-redesigns',
          title: 'Website Redesigns',
          description:
            'Refreshing outdated or hard-to-use websites with clearer messaging, simpler navigation, and a layout that works smoothly on phones.',
        },
        {
          id: 'ongoing-updates',
          title: 'Website Care & Updates',
          description:
            'Practical ongoing improvements, content changes, and technical upkeep to keep your site reliable as your business evolves.',
        },
      ],
    },
    whatYouGet: {
      heading: 'What you get',
      intro:
        'Every website project includes the practical essentials needed to launch with confidence and manage your site comfortably.',
      items: [
        {
          title: 'A website built around your goals',
          description:
            'Custom page layouts and clear messaging shaped around what your customers look for, rather than a generic template.',
        },
        {
          title: 'Smooth experience on every device',
          description:
            'Pages are designed and checked carefully for mobile phones, tablets, and desktop screens so nothing feels cramped or broken.',
        },
        {
          title: 'Fast loading and easy navigation',
          description:
            'Images, layout, and menus are trimmed down and checked before launch so visitors can move through your site without frustration.',
        },
        {
          title: 'Easy content updates',
          description:
            'Where your team needs to edit text, images, or new pages regularly, we set up a straightforward way to update them safely.',
        },
        {
          title: 'Search-engine-ready foundations',
          description:
            'Clean page titles, descriptions, clear headings, and basic site setup so search engines can understand and list your business properly.',
        },
        {
          title: 'Testing, launch support, and handover',
          description:
            'We check forms, links, and browser display before launch, help take the site live, and hand over full ownership and guidance.',
        },
      ],
    },
    deliveryProcess: {
      heading: 'How we deliver',
      intro:
        'A straightforward five-step process so you always know what is happening next and what we need from you.',
      steps: [
        {
          step: '01',
          timeline: '1–2 days',
          title: 'Discovery & Planning',
          description:
            'We learn about your business, audience, goals, and pages needed, then agree on a clear sitemap and scope.',
        },
        {
          step: '02',
          timeline: '3–5 days',
          title: 'Design & Direction',
          description:
            'We shape the visual style, page layouts, and key sections so you can review how the website will look and read.',
        },
        {
          step: '03',
          timeline: '1–2 weeks',
          title: 'Development',
          description:
            'We build the responsive pages, enquiry forms, navigation, and any editing tools or integrations included in scope.',
        },
        {
          step: '04',
          timeline: '2–3 days',
          title: 'Testing & Refinement',
          description:
            'We check mobile and desktop display, loading performance, links, and forms, then polish details based on your feedback.',
        },
        {
          step: '05',
          timeline: '1–2 days',
          title: 'Launch & Handover',
          description:
            'We publish the website on your domain, verify everything works live, and walk you through managing it going forward.',
        },
      ],
      note: 'Timelines are typical estimates and vary depending on page count, custom features, and how quickly content and feedback are ready.',
    },
    ourWork: {
      heading: 'Recent web projects & concepts',
      intro:
        'Real websites and concept demonstrations showing how we organise messaging, product discovery, and enquiries.',
      items: [
        {
          source: 'project',
          slug: 'bexley-lifescience',
          label: 'Client Project',
          highlights: ['Business Website', 'Product Catalog', 'WhatsApp Enquiries'],
        },
        {
          source: 'project',
          slug: 'hutomate',
          label: 'Independent Brand & Digital Experience',
          highlights: ['Multi-Page Site', 'Brand Direction', 'Interactive Flows'],
        },
        {
          source: 'project',
          slug: 'd-wings',
          label: 'Concept Project',
          highlights: ['Online Storefront Concept', 'Editorial Layout', 'Visual Framing'],
        },
      ],
    },
    faqs: [
      {
        question: 'What is included in a website project?',
        answer:
          'Page planning, visual design, responsive development for mobile and desktop, contact forms, basic search setup, testing and launch. You get full ownership of the finished website and guidance on managing it.',
      },
      {
        question: 'How much does a website cost?',
        answer:
          'It depends on the number of pages, the level of design, and whether you need online selling, content editing tools or integrations. After a short discovery call, we give you a fixed quote before any work begins.',
      },
      {
        question: 'How long does it take to build a website?',
        answer:
          'A focused business website or landing page usually takes about 3 to 5 weeks from kickoff to launch. Larger sites and online stores take longer. Having your text and images ready early helps avoid delays.',
      },
      {
        question: 'Can I ask for changes while the website is being built?',
        answer:
          'Yes. You review the structure, design and working website, and can request revisions before launch. If a request goes beyond the agreed scope, we explain the effect on cost and timing before adding it.',
      },
      {
        question: 'Will you help after the website goes live?',
        answer:
          'Yes. We help with immediate fixes and adjustments after launch, and can also handle content updates, new pages and improvements as your business grows.',
      },
      {
        question: 'What do you need from me to get started?',
        answer:
          'A short description of your business, the products or services you want to highlight, and what you want the website to achieve. Share any logo, photos or text you already have. We can help organise and refine the rest.',
      },
    ],
    cta: {
      headline: 'Ready to build a website that works for your business?',
      description:
        'Tell us about what you need to launch or improve. We will reply with practical next steps, a realistic timeline, and a clear estimate.',
      primaryLabel: 'Discuss your website',
    },
  },

  'application-development': {
    pillarSlug: 'build',
    pillarLabel: 'Build',
    seo: {
      title: 'Application Development — Web & Mobile Apps | SCALAROW',
      description:
        'Customer portals, web platforms, and mobile apps designed around real everyday tasks for your customers and team.',
    },
    hero: {
      headline: 'Applications built around how your customers and teams actually work.',
      accentWord: 'actually',
      description:
        'Whether you need a customer portal, a web platform, or a mobile app, we design around the way you deliver your services. The result is an intuitive product that makes everyday tasks easier for people to access, complete, and manage.',
      cards: [
        {
          label: 'Platforms',
          statement: 'iOS and Android',
          description: 'Reach customers on both',
          tone: 'white',
        },
        {
          label: 'Engage',
          statement: 'Stay in their pocket',
          description: 'Timely notifications',
          tone: 'orange',
        },
        {
          label: 'Easy',
          statement: 'Simple to use',
          description: 'Less friction, more action',
          tone: 'black',
        },
        {
          label: 'Growth',
          statement: 'Ready to scale',
          description: 'Add features as you grow',
          tone: 'teal',
        },
      ],
    },
    whatWeOffer: {
      introduction:
        'Different teams and customers need different tools. We design and build web and mobile applications suited to how people actually use them day to day.',
      items: [
        {
          id: 'customer-portals',
          title: 'Customer & Client Portals',
          description:
            'Dedicated spaces where clients can log in, check order or project status, share files, and manage their requests without waiting on emails.',
        },
        {
          id: 'web-applications',
          title: 'Web Applications',
          description:
            'Browser-based platforms for bookings, team coordination, memberships, or service delivery that work smoothly from any computer or phone.',
        },
        {
          id: 'mobile-apps',
          title: 'Mobile Apps (iOS & Android)',
          description:
            'Purpose-built phone and tablet apps for customers or field teams who need quick access and reliable everyday actions on the move.',
        },
        {
          id: 'mvp-builds',
          title: 'New Product & MVP Builds',
          description:
            'Turning a validated business or startup idea into a focused first version so you can test with real users before expanding further.',
        },
        {
          id: 'booking-ordering-apps',
          title: 'Booking & Service Apps',
          description:
            'Interactive scheduling, request submission, and tracking apps that simplify repeat customer interactions.',
        },
        {
          id: 'app-improvements',
          title: 'App Redesigns & Ongoing Care',
          description:
            'Improving usability in existing apps, keeping them up to date with new phone releases, and adding features as needs grow.',
        },
      ],
    },
    whatYouGet: {
      heading: 'What you get',
      intro:
        'Everything needed to move from an idea or frustrating workflow to a reliable application people genuinely find easy to use.',
      items: [
        {
          title: 'A product shaped around real daily tasks',
          description:
            'Screens and journeys planned around the fewest clear steps so customers and staff spend less time figuring things out.',
        },
        {
          title: 'Consistent experience across devices',
          description:
            'Whether someone opens the app on a phone or a desktop browser, information stays aligned and straightforward to read.',
        },
        {
          title: 'Secure sign-in and user access',
          description:
            'Practical account access controls so customers, staff, and managers only see the information meant for them.',
        },
        {
          title: 'Reliable saving and clear feedback',
          description:
            'Clear loading, confirmation, and error messages so users know their actions went through without losing entered details.',
        },
        {
          title: 'Tested core journeys before launch',
          description:
            'We walk through key customer and staff actions across real devices and screen sizes before releasing to users.',
        },
        {
          title: 'Rollout support and clear ownership',
          description:
            'We help deploy your application, guide your team through using it, and hand over full ownership of the finished product.',
        },
      ],
    },
    deliveryProcess: {
      heading: 'How we deliver',
      intro:
        'Building an application works best in visible stages, so you can click through designs and working builds early.',
      steps: [
        {
          step: '01',
          timeline: '3–5 days',
          title: 'Scoping & Planning',
          description:
            'We map user roles, must-have features for the first release, and any connected services or tools required.',
        },
        {
          step: '02',
          timeline: '1–2 weeks',
          title: 'Screen & Flow Design',
          description:
            'We design the key screens and clickable flows so you can experience the journey before full build begins.',
        },
        {
          step: '03',
          timeline: '3–6 weeks',
          title: 'App Development',
          description:
            'We build the app in regular milestones, sharing working progress so you can test real flows as they come together.',
        },
        {
          step: '04',
          timeline: '1 week',
          title: 'Testing & Refinement',
          description:
            'We test everyday scenarios, permissions, and device layouts, fixing issues and tightening rough edges before launch.',
        },
        {
          step: '05',
          timeline: '3–5 days',
          title: 'Launch & Handover',
          description:
            'We release the app for your users, check stability during initial rollout, and provide clear handover guidance.',
        },
      ],
      note: 'Timelines depend on the number of user roles, screens, mobile platforms, and third-party services involved. Larger apps are planned in clear phases.',
    },
    ourWork: {
      heading: 'Relevant application concept',
      intro:
        'We do not yet list a published client app here, so we are sharing an honestly labelled concept demonstration built to show our approach to practical web and mobile workflows.',
      items: [
        {
          source: 'concept',
          slug: 'fieldpulse-operations-app',
          title: 'FieldPulse — Field Inspection & Dispatch App',
          label: 'Concept Project',
          summary:
            'A concept mobile and web application showing how field teams can complete checklists on low signal and keep office dispatch automatically updated.',
          highlights: ['Mobile App Concept', 'Web Dispatch View', 'Offline Saving'],
        },
      ],
    },
    faqs: [
      {
        question: 'What is included in an application project?',
        answer:
          'Planning user journeys and the first release, designing the screens, building the web or mobile app, setting up user accounts and data storage, testing key actions, and launch support with full ownership handover.',
      },
      {
        question: 'How much does an app cost?',
        answer:
          'It depends on whether you need a web app, iOS, Android or a combination, and on the user roles, payments and outside connections involved. We agree the core features first, then give you a clear estimate before work starts.',
      },
      {
        question: 'How long does it take to build an app?',
        answer:
          'A focused customer portal or first-version web app usually takes about 6 to 11 weeks. Larger web and mobile apps take longer and are delivered in planned stages, so you can see progress along the way.',
      },
      {
        question: 'Can I ask for changes during development?',
        answer:
          'Yes. We share working progress at each milestone, so you can try it and suggest improvements. If a change affects the agreed scope, we discuss the extra time and cost before going ahead.',
      },
      {
        question: 'Will you support the app after launch?',
        answer:
          'Yes. We support you through the first user rollout and offer ongoing care, including bug fixes, updates for new phone and platform releases, and new features.',
      },
      {
        question: 'Do I need a detailed specification to get started?',
        answer:
          'No. Tell us the problem the app should solve, who will use it and what they need to do. Sketches or notes help, but we can shape the screens and features with you.',
      },
    ],
    cta: {
      headline: 'Planning an app or portal for your customers or team?',
      description:
        'Share what you want people to be able to do. We will help you narrow the right first release and outline realistic timelines.',
      primaryLabel: 'Discuss your app idea',
    },
  },

  'software-development': {
    pillarSlug: 'build',
    pillarLabel: 'Build',
    seo: {
      title: 'Software Development — Custom Business Systems | SCALAROW',
      description:
        'Custom internal tools, management platforms, and connected business systems tailored around how your team operates.',
    },
    hero: {
      headline: 'Custom software shaped around the way your business operates.',
      accentWord: 'operates',
      description:
        'When standard tools force your team into awkward workarounds, we build software around your specific workflows, rules, and reporting needs. Having the right system in place helps you coordinate work clearly and manage day-to-day operations more effectively.',
      cards: [
        {
          label: 'Research',
          statement: 'Know your users',
          description: 'Design around real needs',
          tone: 'white',
        },
        {
          label: 'Flow',
          statement: 'Fewer drop-offs',
          description: 'Clear, simple journeys',
          tone: 'orange',
        },
        {
          label: 'Prototype',
          statement: 'See it before you build',
          description: 'Clickable previews',
          tone: 'black',
        },
        {
          label: 'Brand',
          statement: 'Look consistent',
          description: 'One design system',
          tone: 'teal',
        },
      ],
    },
    whatWeOffer: {
      introduction:
        'When off-the-shelf software stops fitting your business, tailored systems give your team one dependable place to manage daily operations.',
      items: [
        {
          id: 'management-systems',
          title: 'Business Management Systems',
          description:
            'Central platforms that coordinate scheduling, job tracking, stock, approvals, and team handoffs under one roof.',
        },
        {
          id: 'custom-crm',
          title: 'Custom CRM & Sales Tools',
          description:
            'Client, enquiry, and quote management systems designed around your actual sales steps and follow-up process.',
        },
        {
          id: 'internal-dashboards',
          title: 'Operations Dashboards',
          description:
            'Clear live overviews showing active work, pending approvals, and department progress without manual spreadsheet reporting.',
        },
        {
          id: 'spreadsheet-replacement',
          title: 'Spreadsheet-to-System Upgrades',
          description:
            'Moving fragile shared spreadsheets into a structured, reliable business tool with proper access and cleaner records.',
        },
        {
          id: 'billing-and-records',
          title: 'Record & Workflow Platforms',
          description:
            'Organised systems for storing client files, tracking service history, preparing quotes, and keeping accurate records.',
        },
        {
          id: 'tool-connections',
          title: 'System Integrations',
          description:
            'Connecting existing accounting, inventory, messaging, or customer tools so information stays aligned instead of re-typed.',
        },
      ],
    },
    whatYouGet: {
      heading: 'What you get',
      intro:
        'Practical outcomes designed to replace scattered files and give your team clearer control over everyday operations.',
      items: [
        {
          title: 'A system built around your exact process',
          description:
            'Screens, steps, and rules reflect how your team genuinely works—without forcing people through menus you never need.',
        },
        {
          title: 'One reliable place for business records',
          description:
            'Sales, operations, and management work from the same up-to-date information instead of competing spreadsheet copies.',
        },
        {
          title: 'Appropriate access for each role',
          description:
            'Staff, managers, and administrators get the right views and controls for their responsibilities, with clear activity history.',
        },
        {
          title: 'Cleaner reporting and visibility',
          description:
            'See open tasks, delays, and key totals quickly without waiting for someone to combine exported files.',
        },
        {
          title: 'Tested with real business scenarios',
          description:
            'We verify everyday workflows, edge cases, and imported records carefully before your team switches over.',
        },
        {
          title: 'Team training and clear handover',
          description:
            'Practical walkthroughs, documentation, and rollout support so your staff feel comfortable using the new system from day one.',
        },
      ],
    },
    deliveryProcess: {
      heading: 'How we deliver',
      intro:
        'Custom software is rolled out carefully in clear stages so daily operations stay steady while your new system comes together.',
      steps: [
        {
          step: '01',
          timeline: '3–5 days',
          title: 'Workflow Review',
          description:
            'We walk through your current tools, spreadsheets, rules, and bottlenecks so nothing important gets overlooked.',
        },
        {
          step: '02',
          timeline: '1–2 weeks',
          title: 'System Planning & Design',
          description:
            'We agree on the screens, user roles, records, and connections needed before development begins.',
        },
        {
          step: '03',
          timeline: '4–8 weeks',
          title: 'Software Build',
          description:
            'We build the system in clear stages, sharing progress regularly so your team can review and test real workflows.',
        },
        {
          step: '04',
          timeline: '1–2 weeks',
          title: 'Testing & Data Checks',
          description:
            'We test day-to-day scenarios, check migrated records for accuracy, and fix edge cases before switching over.',
        },
        {
          step: '05',
          timeline: '1 week',
          title: 'Rollout & Handover',
          description:
            'We launch in a calm, planned handover, train your team, and stay close to resolve any early questions.',
        },
      ],
      note: 'Estimated timelines depend on system complexity, data migration needs, and connected tools. We often recommend replacing the biggest bottleneck first.',
    },
    ourWork: {
      heading: 'Relevant software concepts',
      intro:
        'These honestly labelled concept demonstrations illustrate how we structure custom operations platforms and connected internal pipelines.',
      items: [
        {
          source: 'concept',
          slug: 'fieldpulse-operations-app',
          title: 'FieldPulse — Operations & Dispatch Platform',
          label: 'Concept Project',
          summary:
            'A concept platform coordinating field job checklists, scheduling, and central office reporting inside one connected system.',
          highlights: ['Operations Platform', 'Scheduling & Tracking', 'Central Records'],
        },
        {
          source: 'concept',
          slug: 'ledgerflow-ops-automation',
          title: 'LedgerFlow — Client Intake & Billing Pipeline',
          label: 'Concept Project',
          summary:
            'A concept system connecting client approvals, project setup, and invoice drafting so teams stop copying records across tools.',
          highlights: ['Tool Connections', 'Onboarding Workflow', 'Billing Coordination'],
        },
      ],
    },
    faqs: [
      {
        question: 'What is included in a custom software project?',
        answer:
          'Reviewing your current process, planning screens and user roles, building the system and any connections to your other tools, moving existing data if needed, testing real tasks, and training your team at handover.',
      },
      {
        question: 'How much does custom software cost?',
        answer:
          'It depends on the size of the system, the number of user roles, the data to be moved and the tools to be connected. After reviewing your workflow, we set out phased options with clear pricing.',
      },
      {
        question: 'How long does a software project take?',
        answer:
          'A focused internal tool usually takes about 8 to 14 weeks. Larger systems used by several teams take longer. Starting with your biggest bottleneck lets you benefit from the first phase sooner.',
      },
      {
        question: 'Can I ask for changes during development?',
        answer:
          'Yes. Regular check-ins let your team try working screens and refine the details. We discuss larger additions in advance, including their effect on timeline and budget.',
      },
      {
        question: 'Will you support the software after launch?',
        answer:
          'Yes. We support your team through rollout and remain available for fixes, improvements and later phases as your processes change.',
      },
      {
        question: 'Do we have to replace all our current tools at once?',
        answer:
          'No. We can start with the part causing the most trouble and connect it to the tools you want to keep, where those tools allow it. To begin, simply show us how your team handles the work today.',
      },
    ],
    cta: {
      headline: 'Outgrowing spreadsheets and rigid software?',
      description:
        'Tell us which part of your operations feels hardest to manage. We will help map a practical first step tailored to your team.',
      primaryLabel: 'Discuss your system',
    },
  },

  'business-automation': {
    pillarSlug: 'automate',
    pillarLabel: 'Automate',
    seo: {
      title: 'Business Automation — Streamline Repetitive Work | SCALAROW',
      description:
        'Connect your enquiry forms, CRM, emails, and billing into dependable workflows that reduce manual admin and missed follow-ups.',
    },
    hero: {
      headline: 'Connected processes that take repetitive admin off your team’s plate.',
      accentWord: 'repetitive',
      description:
        'We map out your everyday tasks and connect the tools your business already relies on, from enquiries and CRM updates to billing and follow-ups. Automating routine handoffs reduces manual work, keeps details consistent, and makes operations easier to oversee.',
      cards: [
        {
          label: 'Leads',
          statement: 'Reply to leads faster',
          description: 'Instant responses',
          tone: 'white',
        },
        {
          label: 'Billing',
          statement: 'Get paid faster',
          description: 'Auto invoices and reminders',
          tone: 'orange',
        },
        {
          label: 'CRM',
          statement: 'No more copy-paste',
          description: 'Records update themselves',
          tone: 'black',
        },
        {
          label: 'Follow-ups',
          statement: 'Fewer missed follow-ups',
          description: 'Sent on time',
          tone: 'teal',
        },
      ],
    },
    whatWeOffer: {
      introduction:
        'We focus on practical, dependable workflows that connect the software your business already uses every day.',
      items: [
        {
          id: 'lead-enquiry-routing',
          title: 'Enquiry & Lead Routing',
          description:
            'Automatically logging new enquiries from forms or email, sending quick acknowledgements, and assigning them to the right person.',
        },
        {
          id: 'crm-sales-updates',
          title: 'CRM & Pipeline Automation',
          description:
            'Keeping customer records, deal stages, and follow-up reminders updated without staff copying notes by hand.',
        },
        {
          id: 'client-onboarding',
          title: 'Client Onboarding Workflows',
          description:
            'Setting up welcome messages, shared folders, checklists, and team notifications automatically when a new client says yes.',
        },
        {
          id: 'email-followups',
          title: 'Follow-Up & Notification Flows',
          description:
            'Timely reminders, internal status digests, and routine client emails triggered directly by real actions in your workflow.',
        },
        {
          id: 'billing-admin',
          title: 'Quote & Billing Admin',
          description:
            'Passing approved job details straight into draft invoices or payment reminders to cut down on repetitive accounting admin.',
        },
        {
          id: 'tool-syncing',
          title: 'Keeping Business Tools in Sync',
          description:
            'Linking spreadsheets, CRMs, chat tools, and trackers so details entered once appear accurately everywhere they are needed.',
        },
      ],
    },
    whatYouGet: {
      heading: 'What you get',
      intro:
        'Automations built to run reliably in the background—and keep your team informed instead of leaving surprises.',
      items: [
        {
          title: 'Less manual copying across tools',
          description:
            'Routine data moves between your existing apps automatically, freeing staff to focus on customers and higher-value work.',
        },
        {
          title: 'Faster, more consistent responses',
          description:
            'Enquiries and onboarding steps trigger promptly every time instead of waiting unnoticed in a shared inbox.',
        },
        {
          title: 'Cleaner, more accurate records',
          description:
            'Fewer typos, duplicate entries, and mismatched customer details across your sales, operations, and billing tools.',
        },
        {
          title: 'Built-in checks and failure alerts',
          description:
            'If a connected tool has an issue or unexpected input arrives, your team is alerted promptly rather than losing requests silently.',
        },
        {
          title: 'Thorough testing on real examples',
          description:
            'We test workflows with everyday cases and awkward exceptions before turning them on for live customer data.',
        },
        {
          title: 'Simple guide and clear handover',
          description:
            'You receive a clear plain-language map of what runs automatically, what triggers each step, and how to manage it.',
        },
      ],
    },
    deliveryProcess: {
      heading: 'How we deliver',
      intro:
        'Most business automations can be planned, built, and safely tested without disrupting how your team currently works.',
      steps: [
        {
          step: '01',
          timeline: '1–2 days',
          title: 'Process Mapping',
          description:
            'We walk through the exact repetitive tasks your team does today and spot where time or details get lost.',
        },
        {
          step: '02',
          timeline: '2–3 days',
          title: 'Workflow Planning',
          description:
            'We simplify messy steps, agree on the rules, and outline which tools will connect and what happens on exceptions.',
        },
        {
          step: '03',
          timeline: '1–2 weeks',
          title: 'Setup & Connections',
          description:
            'We connect your tools, build the automated steps, and add safeguards and clear alerts for unexpected issues.',
        },
        {
          step: '04',
          timeline: '2–4 days',
          title: 'Testing & Edge Cases',
          description:
            'We test with sample and real-world scenarios—including missing fields or failed steps—to verify dependable behaviour.',
        },
        {
          step: '05',
          timeline: '1–2 days',
          title: 'Go-Live & Handover',
          description:
            'We switch the workflows on smoothly, monitor initial runs, and hand over a clear guide for your team.',
        },
      ],
      note: 'Timelines are typical estimates based on the number of tools connected and workflow complexity. We always prioritise the biggest time-saver first.',
    },
    ourWork: {
      heading: 'Related automation work & concepts',
      intro:
        'An existing digital experience focused on automation workflows alongside an honestly labelled operational pipeline concept.',
      items: [
        {
          source: 'project',
          slug: 'hutomate',
          label: 'Independent Brand & Digital Experience',
          summary:
            'An independent digital experience presenting practical workflow automation, lead capture, and multi-tool coordination across business sectors.',
          highlights: ['Workflow Framing', 'Lead to Execution', 'Process Clarity'],
        },
        {
          source: 'concept',
          slug: 'ledgerflow-ops-automation',
          title: 'LedgerFlow — Automated Intake & Billing Pipeline',
          label: 'Concept Project',
          summary:
            'A concept workflow linking enquiry approval, workspace setup, team alerts, and draft invoicing with clear error monitoring.',
          highlights: ['Client Onboarding', 'Billing Handoff', 'Failure Alerts'],
        },
      ],
    },
    faqs: [
      {
        question: 'What can you automate for my business?',
        answer:
          'Repetitive work such as logging enquiries, sending acknowledgements and follow-ups, updating your CRM, onboarding new clients, and preparing draft invoices or payment reminders.',
      },
      {
        question: 'How much does business automation cost?',
        answer:
          'It depends on the number of workflows, the tools involved and how complex the rules are. After reviewing your current steps, we give you a clear quote, starting with the work that will save the most time.',
      },
      {
        question: 'How long does an automation project take?',
        answer:
          'A focused workflow, such as lead routing or client onboarding, usually takes about 2 to 4 weeks from review to go-live. Workflows spanning several teams or tools take longer and are launched step by step.',
      },
      {
        question: 'Will I need to replace the tools we already use?',
        answer:
          'Usually not. We aim to connect the software you already rely on. We check early whether each tool can be connected, and tell you if one is a limitation.',
      },
      {
        question: 'What happens if an automation fails?',
        answer:
          'We build checks and alerts so your team is told when a connected tool has a problem or unexpected information arrives. After launch, we check early live runs with you and can update workflows as your processes change.',
      },
      {
        question: 'What do you need from me to get started?',
        answer:
          'A list of the tools you use and a short walkthrough of the task that takes up the most time. You can adjust rules and messages as you test, and no technical documents are needed.',
      },
    ],
    cta: {
      headline: 'Ready to stop copying the same details by hand?',
      description:
        'Show us one workflow that drains your week. We will outline how it can run smoothly in the background and what it takes to set up.',
      primaryLabel: 'Discuss your workflow',
    },
  },

  'ai-solutions': {
    pillarSlug: 'automate',
    pillarLabel: 'Automate',
    seo: {
      title: 'AI Solutions — Practical AI for Everyday Business | SCALAROW',
      description:
        'Practical AI assistants, enquiry sorting, and document tools grounded in your real business information with human oversight.',
    },
    hero: {
      headline: 'Practical AI built to solve real problems across your business.',
      accentWord: 'real',
      description:
        'Instead of adding AI for show, we focus on areas where it makes a measurable difference to your team and customers. From answering routine enquiries and sorting incoming requests to surfacing information from your own records, our tools help you work faster with confidence.',
      cards: [
        {
          label: 'Support',
          statement: 'Answers any hour',
          description: 'AI chat assistant',
          tone: 'white',
        },
        {
          label: 'Documents',
          statement: 'Less manual reading',
          description: 'Key details pulled out',
          tone: 'orange',
        },
        {
          label: 'Insights',
          statement: 'Decide with clarity',
          description: 'Patterns in your data',
          tone: 'black',
        },
        {
          label: 'Team',
          statement: 'More time for real work',
          description: 'Routine tasks handled',
          tone: 'teal',
        },
      ],
    },
    whatWeOffer: {
      introduction:
        'We focus on sensible, bounded uses of AI that save time on repetitive reading, searching, and routine replies—always tailored to your business.',
      items: [
        {
          id: 'internal-knowledge-assistant',
          title: 'Internal Knowledge Assistants',
          description:
            'Private search-and-answer tools trained on your guides, policies, and manuals so staff find accurate answers quickly.',
        },
        {
          id: 'customer-support-assistants',
          title: 'Customer Enquiry Assistants',
          description:
            'Guided website or messaging assistants that answer common approved questions and pass complex enquiries smoothly to your team.',
        },
        {
          id: 'document-reading',
          title: 'Document Summaries & Extraction',
          description:
            'Tools that pull key details out of incoming PDFs, emails, and forms so staff review clean summaries instead of reading everything line by line.',
        },
        {
          id: 'request-sorting',
          title: 'Enquiry & Request Sorting',
          description:
            'Automatically categorising incoming emails or tickets and drafting suggested responses for your team to check and send.',
        },
        {
          id: 'voice-intake',
          title: 'Voice Call Summaries & Intake',
          description:
            'Practical call triage and structured summary tools that capture caller needs cleanly and log follow-up details.',
        },
        {
          id: 'custom-ai-tools',
          title: 'Tailored AI Workflows',
          description:
            'Custom combinations of your documents, rules, and review steps built around a specific operational bottleneck.',
        },
      ],
    },
    whatYouGet: {
      heading: 'What you get',
      intro:
        'Every AI tool is built to be trustworthy, practical, and firmly under your team’s control.',
      items: [
        {
          title: 'Answers grounded in your approved facts',
          description:
            'Tools work strictly from the guides, policies, and records you provide—not guesswork pulled from the open web.',
        },
        {
          title: 'Clear source references to double-check',
          description:
            'Where answers come from your documents, staff can see which file or section they came from before acting on them.',
        },
        {
          title: 'Human control where judgement matters',
          description:
            'Routine sorting and drafts save time while sensitive replies, approvals, and customer decisions stay with your team.',
        },
        {
          title: 'Thoughtful data privacy setup',
          description:
            'Access controls ensure people only see information meant for their role, using business-grade settings that keep your data private.',
        },
        {
          title: 'Tested on real questions and files',
          description:
            'We check accuracy and edge cases against genuine examples from your business before putting anything in front of staff or clients.',
        },
        {
          title: 'Simple guidance and smooth handover',
          description:
            'Clear instructions on updating source documents, reviewing results, and knowing when to adjust rules over time.',
        },
      ],
    },
    deliveryProcess: {
      heading: 'How we deliver',
      intro:
        'Practical AI succeeds when you start with one clear problem, test against real examples, and roll out carefully.',
      steps: [
        {
          step: '01',
          timeline: '2–3 days',
          title: 'Use-Case Review',
          description:
            'We look at where your team loses time and confirm honestly where AI helps—and where simpler tools are a better fit.',
        },
        {
          step: '02',
          timeline: '3–5 days',
          title: 'Content & Guardrail Setup',
          description:
            'We organise the approved documents, access rules, tone, and handoff boundaries the tool must follow.',
        },
        {
          step: '03',
          timeline: '1–3 weeks',
          title: 'Assistant & Tool Build',
          description:
            'We build the interface, connect your documents or inbox, and set up clear source links and review steps.',
        },
        {
          step: '04',
          timeline: '3–5 days',
          title: 'Accuracy & Safety Testing',
          description:
            'We test against realistic questions, tricky edge cases, and out-of-scope requests to confirm dependable behaviour.',
        },
        {
          step: '05',
          timeline: '2–3 days',
          title: 'Launch & Handover',
          description:
            'We roll out carefully with usage limits, show your team how to keep documents current, and stay close for early feedback.',
        },
      ],
      note: 'Estimated timelines depend on the volume and cleanliness of your source documents and how many existing tools the solution connects with.',
    },
    ourWork: {
      heading: 'Related AI work & concepts',
      intro:
        'An existing digital experience focused on applied AI systems alongside an honestly labelled internal assistant concept.',
      items: [
        {
          source: 'project',
          slug: 'hutomate',
          label: 'Independent Brand & Digital Experience',
          summary:
            'An independent brand and digital experience showcasing AI assistants, Voice AI intake, and governed workflow execution.',
          highlights: ['AI Assistants', 'Voice Intake', 'Human Oversight'],
        },
        {
          source: 'concept',
          slug: 'documind-knowledge-assistant',
          title: 'DocuMind — Internal Document & Q&A Assistant',
          label: 'Concept Project',
          summary:
            'A concept workspace letting operations staff ask everyday questions across company guides and vendor documents with page references.',
          highlights: ['Document Search', 'Source Citations', 'Private Access'],
        },
      ],
    },
    faqs: [
      {
        question: 'What can AI help my business with?',
        answer:
          'Common uses include answering routine questions, searching your company documents, pulling key details from PDFs and emails, sorting enquiries, and drafting replies for your team to check. If a simpler tool fits better, we will say so.',
      },
      {
        question: 'How much does an AI solution cost?',
        answer:
          'It depends on the task, the documents and systems to be connected, and how heavily the tool will be used. AI services can also carry ongoing usage charges. We agree a focused scope and share a clear quote before building.',
      },
      {
        question: 'How long does an AI project take?',
        answer:
          'A focused knowledge assistant or document-summary tool usually takes about 3 to 6 weeks. The timing depends mainly on how ready your documents are and how much testing is needed.',
      },
      {
        question: 'Can AI give wrong answers?',
        answer:
          'Yes, any AI tool can make mistakes. We reduce the risk by limiting answers to your approved information, showing sources where possible, testing with real examples and keeping people in charge of sensitive decisions.',
      },
      {
        question: 'Is my business data kept private?',
        answer:
          'We set up access controls so people see only what their role allows, and use business-grade settings designed to keep your data private. Before building, we go through which services will process your information.',
      },
      {
        question: 'What do you need from me to get started?',
        answer:
          'One clear example of a repetitive task you want to speed up, plus some sample files or guides. You do not need a large dataset. You can review sample answers and ask for changes before launch.',
      },
    ],
    cta: {
      headline: 'Curious where AI can genuinely help your team?',
      description:
        'Share one time-consuming task involving documents, enquiries, or internal answers. We will give you an honest view on whether AI is the right fit.',
      primaryLabel: 'Discuss an AI use case',
    },
  },

  'digital-growth': {
    pillarSlug: 'grow',
    pillarLabel: 'Grow',
    seo: {
      title: 'Digital Growth — Search Visibility & Better Conversions | SCALAROW',
      description:
        'Search readiness, faster page experience, clear tracking, and landing page improvements that help the right customers find and contact you.',
    },
    hero: {
      headline: 'Help the right customers find your business and take action.',
      accentWord: 'right',
      description:
        'A strong online presence depends on being easy to discover and effortless to use once visitors arrive. By combining clear search foundations, smoother website performance, and practical conversion improvements, we help you attract relevant visitors and turn more visits into enquiries.',
      cards: [
        {
          label: 'Search',
          statement: 'Show up when it counts',
          description: 'SEO and ads',
          tone: 'white',
        },
        {
          label: 'Social',
          statement: 'Stay remembered',
          description: 'Consistent content',
          tone: 'orange',
        },
        {
          label: 'Leads',
          statement: 'Better enquiries',
          description: 'Targeted campaigns',
          tone: 'black',
        },
        {
          label: 'Reports',
          statement: 'Know what works',
          description: 'Clear monthly numbers',
          tone: 'teal',
        },
      ],
    },
    whatWeOffer: {
      introduction:
        'We focus on the practical foundations beneath your website that help search engines understand you and help visitors feel ready to get in touch.',
      items: [
        {
          id: 'search-foundations',
          title: 'Search Visibility Setup',
          description:
            'Fixing page titles, descriptions, headings, and site structure so search engines can clearly match your pages to what customers search for.',
        },
        {
          id: 'service-page-structure',
          title: 'Service & Location Pages',
          description:
            'Structuring clear, helpful pages around the specific services and areas you serve so prospective buyers find relevant answers right away.',
        },
        {
          id: 'speed-usability-improvements',
          title: 'Site Speed & Usability Tuning',
          description:
            'Identifying slow images, cluttered layouts, and awkward mobile moments that cause visitors to leave before reading your offer.',
        },
        {
          id: 'conversion-improvements',
          title: 'Landing Page & Enquiry Flow Updates',
          description:
            'Sharpening headlines, calls to action, and contact forms so interested visitors feel confident taking the next step.',
        },
        {
          id: 'tracking-setup',
          title: 'Enquiry & Analytics Tracking',
          description:
            'Setting up dependable tracking for form submissions, button clicks, and key pages so you can see what actually brings leads.',
        },
        {
          id: 'ongoing-review',
          title: 'Growth Audits & Action Plans',
          description:
            'Clear, prioritized recommendations showing what to fix first on your existing site—without guesswork or bloated reports.',
        },
      ],
    },
    whatYouGet: {
      heading: 'What you get',
      intro:
        'Clear, measurable improvements to how people discover your website, experience it, and reach out to your team.',
      items: [
        {
          title: 'A website search engines can read clearly',
          description:
            'Organised page structure, clear titles, and clean links that remove avoidable barriers to showing up in search results.',
        },
        {
          title: 'Faster, smoother browsing for visitors',
          description:
            'Heavy assets and sluggish sections are cleaned up and checked before handover so mobile and desktop visits feel comfortable.',
        },
        {
          title: 'Clearer paths to get in touch',
          description:
            'Improved page hierarchy, straightforward messaging, and simpler enquiry steps that reduce friction for interested buyers.',
        },
        {
          title: 'Honest tracking you can actually use',
          description:
            'Clear visibility into which pages and sources bring real enquiries, rather than vanity click counts.',
        },
        {
          title: 'Prioritized next-step roadmap',
          description:
            'A plain-language list of completed improvements and recommended next actions ranked by practical business impact.',
        },
        {
          title: 'Before-and-after review & handover',
          description:
            'We verify tracking and live updates after publishing and walk you through what changed and what to watch over time.',
        },
      ],
    },
    deliveryProcess: {
      heading: 'How we deliver',
      intro:
        'We start with a clear picture of what is holding your site back today, fix the essentials first, and track real outcomes.',
      steps: [
        {
          step: '01',
          timeline: '2–4 days',
          title: 'Site & Search Audit',
          description:
            'We review search readiness, page speed, mobile usability, enquiry paths, and tracking on your existing website.',
        },
        {
          step: '02',
          timeline: '2–3 days',
          title: 'Priority Action Plan',
          description:
            'We share a plain-language plan showing the highest-impact fixes first and any pages that need clearer structure.',
        },
        {
          step: '03',
          timeline: '1–3 weeks',
          title: 'Improvements & Updates',
          description:
            'We carry out the agreed search, speed, landing page, and tracking improvements cleanly on your site.',
        },
        {
          step: '04',
          timeline: '3–5 days',
          title: 'Checks & Measurement',
          description:
            'We verify forms, links, loading behaviour, and live tracking events so every enquiry is recorded properly.',
        },
        {
          step: '05',
          timeline: '1–2 days',
          title: 'Review & Next Steps',
          description:
            'We walk you through what changed and outline practical options if you want ongoing improvements over time.',
        },
      ],
      note: 'Timelines depend on website size and current setup. Search visibility builds gradually over time, so we focus on lasting foundations rather than instant promises.',
    },
    ourWork: {
      heading: 'Related growth work & concepts',
      intro:
        'A real website structured around clear product discovery alongside an honestly labelled search and conversion concept.',
      items: [
        {
          source: 'concept',
          slug: 'meridian-search-conversion',
          title: 'Meridian Advisory — Search & Enquiry Overhaul',
          label: 'Concept Project',
          summary:
            'A concept rebuild showing how clearer service pages, smoother loading, and a simpler enquiry form remove friction for business buyers.',
          highlights: ['Search Structure', 'Enquiry Flow', 'Tracking Setup'],
        },
        {
          source: 'project',
          slug: 'bexley-lifescience',
          label: 'Client Project',
          summary:
            'A live distribution website organised with dedicated product pages, clear regional messaging, and direct B2B enquiry access.',
          highlights: ['Dedicated Product Pages', 'Mobile Clarity', 'Direct Enquiries'],
        },
      ],
    },
    faqs: [
      {
        question: 'What is included in digital growth?',
        answer:
          'Improving search foundations, page speed, mobile usability, landing pages and enquiry forms, and setting up tracking so you can see which pages and sources bring enquiries.',
      },
      {
        question: 'How much does it cost?',
        answer:
          'It depends on your website\'s size and condition, and whether you want a one-time audit and fixes or ongoing monthly work. We review your site first, then propose a clear scope and price.',
      },
      {
        question: 'How soon will I see results?',
        answer:
          'The initial work usually takes about 3 to 6 weeks. Speed, usability and tracking changes take effect once published. Search visibility builds gradually over weeks and months.',
      },
      {
        question: 'Can you guarantee a top ranking on Google?',
        answer:
          'No. Search engines decide rankings and no agency can honestly guarantee a position. We focus on clear pages, sound technical setup and easier enquiries, then track what changes.',
      },
      {
        question: 'Do I need a new website?',
        answer:
          'Often not. Many improvements can be made on your existing site. If your current platform is holding you back, we will explain why before suggesting a rebuild.',
      },
      {
        question: 'What do you need from me to get started?',
        answer:
          'Your website address, the services and customers you most want to attract, and access to any analytics or search tools you use. You will review our action plan before we make changes.',
      },
    ],
    cta: {
      headline: 'Want more of the right visitors to get in touch?',
      description:
        'Send us your website link and tell us what you want to improve. We will point out practical next steps clearly and honestly.',
      primaryLabel: 'Discuss your website',
    },
  },
};
