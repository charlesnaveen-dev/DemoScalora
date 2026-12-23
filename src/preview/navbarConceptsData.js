import { pillars, servicesData } from '../data/siteData';

export const PREVIEW_ROUTES = [
  { key: 'home', label: 'Home', path: '/' },
  {
    key: 'services',
    label: 'Services',
    path: '/services/web-development',
    displayPath: '/services/web-development',
  },
  { key: 'work', label: 'Work', path: '/work' },
  { key: 'contact', label: 'Contact', path: '/contact' },
];

export const SERVICE_SUMMARY_MAP = Object.fromEntries(
  servicesData.map((item) => [
    `/services/${item.slug}`,
    {
      number: item.number,
      title: item.title,
      shortSummary: item.shortSummary,
    },
  ])
);

export const ENRICHED_PILLARS = pillars.map((pillar) => ({
  ...pillar,
  services: pillar.services.map((service) => {
    const meta = SERVICE_SUMMARY_MAP[service.href] || {};
    return {
      ...service,
      number: meta.number || '',
      shortSummary: meta.shortSummary || '',
    };
  }),
}));

export const CONCEPT_META = [
  {
    id: 'architectural-split',
    index: '01',
    name: 'Architectural Split',
    tagline: 'Symmetric three-zone editorial header with full-width ledger dropdown.',
    composition: '3-column grid (1fr · auto · 1fr)',
    activeIndicator: 'Offset teal square marker + bold obsidian ink',
    ctaTreatment: 'Obsidian capsule with expanding orange arrow aperture',
    dropdownPattern: 'Borderless full-width ledger via subtle surface shift & soft shadow',
    mobilePattern: 'Right-side architectural slide-over with indexed rows',
    whyItFits:
      'Echoes the hero strip’s square teal dot marker and the editorial hairlines used across Process and Why Scalarow. Quiet, balanced, and unmistakably agency-grade.',
  },
  {
    id: 'index-bar',
    index: '02',
    name: 'Index Bar',
    tagline: 'Swiss hairline-partitioned strip with a flush full-height action cell.',
    composition: 'Partitioned cells · slash-separated links · edge-to-edge CTA',
    activeIndicator: 'Top-edge teal datum rule + subtle column tint',
    ctaTreatment: 'Flush right architectural cell with obsidian hover flood',
    dropdownPattern: 'Asymmetric interactive pillar tabs with live detail pane',
    mobilePattern: 'Top-drop hairline index menu with split bottom actions',
    whyItFits:
      'Directly extends the slash-separated taxonomy in the hero’s “What we build” bar and the rigid grid craft of the Work showcase into the global navigation frame.',
  },
  {
    id: 'segmented-instrument',
    index: '03',
    name: 'Segmented Instrument',
    tagline: 'Decoupled wordmark paired with a unified matte navigation track.',
    composition: 'Left wordmark · Right enclosed segmented rail + terminus CTA',
    activeIndicator: 'Crisp raised white active pill inside neutral track',
    ctaTreatment: 'Integrated obsidian terminus pill with subtle orange beacon',
    dropdownPattern: 'Compact rail-aligned 6-service matrix with 1-line briefs',
    mobilePattern: 'Bottom-anchored thumb sheet with pillar filter pills',
    whyItFits:
      'Reduces header sprawl to two deliberate focal anchors—giving the hero canvas maximum breathing room while making navigation feel like a precision product control.',
  },
];

export const BASELINE_CRITIQUE = [
  {
    area: 'Spatial composition',
    current: 'Logo left, links pushed right with auto margin, thin outline pill tacked beside them.',
    direction: 'Deliberate proportional grids, hairline partitions, or a unified segmented control.',
  },
  {
    area: 'Logo-to-link ratio',
    current: 'Oversized 1.5rem wordmark competes with 1.0625rem links and 1rem button text.',
    direction: 'Refined ~1.05–1.18rem wordmark, calibrated 0.875–0.9375rem links, crisp weight contrast.',
  },
  {
    area: 'Active indicator',
    current: 'Generic 2px orange ::after underline beneath the current link.',
    direction: 'Square teal datum marker, top-edge hairline rule, or sliding raised pill segment.',
  },
  {
    area: 'Book a Call CTA',
    current: 'Default bordered capsule pill with inline arrow—low visual authority.',
    direction: 'Integrated obsidian/orange beacon button or flush architectural action cell.',
  },
  {
    area: 'Services dropdown',
    current: 'Hardcoded -18.5rem offset floating box with chunky colored number badges.',
    direction: 'Flush full-width ledger, interactive pillar tabs, or rail-aligned service matrix.',
  },
  {
    area: 'Scroll surface',
    current: 'Heavy blur(12px) glassmorphism with thick drop shadow on scroll.',
    direction: 'Crisp opaque light surface (#FFFFFF / #FAFAF8) anchored by a single 1px hairline.',
  },
];
