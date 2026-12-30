import hutomateHeroWebp from '../../../assets/projects/hutomate/home-hero-desktop.webp';
import hutomateHeroJpg from '../../../assets/projects/hutomate/home-hero-desktop.jpg';

import bexleyHeroWebp from '../../../assets/projects/bexley-live/hero-desktop.webp';
import bexleyHeroJpg from '../../../assets/projects/bexley-live/hero-desktop.jpg';

import dwingsHeroWebp from '../../../assets/projects/dwings-live/hero-desktop.webp';
import dwingsHeroJpg from '../../../assets/projects/dwings-live/hero-desktop.jpg';

/**
 * Curated showcase for Selected Works using verified live website captures.
 */
export const selectedWorkShowcase = [
  {
    id: 'hutomate',
    number: '01',
    name: 'Hutomate',
    category: 'AI & Automation',
    theme: 'hutomate',
    liveUrl: 'https://www.hutomate.com',
    domain: 'hutomate.com',
    description:
      'Multi-page website for an AI and business automation company covering conversations, sales, operations, AI assistants, and custom business solutions.',
    screenshot: {
      webp: hutomateHeroWebp,
      src: hutomateHeroJpg,
      width: 1920,
      height: 1200,
      urlLabel: 'hutomate.com',
      alt: 'Hutomate redesigned homepage presenting Make everyday business work simpler alongside an interactive automation architecture diagram on a warm cream grid backdrop.',
    },
  },
  {
    id: 'bexley-lifescience',
    number: '02',
    name: 'Bexley LifeScience',
    category: 'Life Sciences',
    theme: 'bexley',
    liveUrl: 'https://bexleylifescience.com',
    domain: 'bexleylifescience.com',
    description:
      'Company website for a Chennai-based pharmaceutical distributor with formulation spec pages, licensing details, and a WhatsApp enquiry form.',
    screenshot: {
      webp: bexleyHeroWebp,
      src: bexleyHeroJpg,
      width: 1920,
      height: 1200,
      urlLabel: 'bexleylifescience.com',
      alt: 'Bexley LifeScience live website homepage presenting Reliable Pharmaceutical Distribution across Tamil Nadu.',
    },
  },
  {
    id: 'd-wings',
    number: '03',
    name: 'D-Wings',
    category: 'Fashion',
    theme: 'dwings',
    liveUrl: 'https://d-wings.vercel.app',
    domain: 'd-wings.vercel.app',
    description:
      'Fashion and couture storefront built around campaign photography, minimal navigation, and straightforward collection browsing.',
    screenshot: {
      webp: dwingsHeroWebp,
      src: dwingsHeroJpg,
      width: 1024,
      height: 640,
      urlLabel: 'd-wings.vercel.app',
      alt: 'D-Wings live website homepage presenting The Poetry of Couture & bespoke craftsmanship over an editorial fashion campaign.',
    },
  },
];
