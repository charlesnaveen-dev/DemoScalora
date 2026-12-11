import hutomateHeroWebp from '../../../assets/projects/hutomate-live/hero-desktop.webp';
import hutomateHeroJpg from '../../../assets/projects/hutomate-live/hero-desktop.jpg';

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
      'An AI and automation-focused digital experience showcasing intelligent agents, workflow automation, Voice AI and custom AI solutions.',
    screenshot: {
      webp: hutomateHeroWebp,
      src: hutomateHeroJpg,
      width: 1920,
      height: 1200,
      urlLabel: 'hutomate.com',
      alt: 'Hutomate live website homepage presenting AI-Powered. Business-Engineered. over a dark teal backdrop.',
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
      'A digital presence for a pharmaceutical distribution business, communicating its products, services and business offering.',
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
    projectType: 'Concept Project',
    theme: 'dwings',
    liveUrl: 'https://d-wings.vercel.app',
    domain: 'd-wings.vercel.app',
    description:
      'An editorial-inspired e-commerce experience designed for a contemporary fashion brand.',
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
