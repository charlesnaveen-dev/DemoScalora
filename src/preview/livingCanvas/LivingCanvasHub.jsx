import { ArrowUpRight } from 'lucide-react';
import PreviewSwitcher from './PreviewSwitcher';

const OPTIONS = [
  {
    id: 'A',
    href: '/living-canvas-a.html',
    title: 'Typography-Led Immersive Showcase',
    summary:
      'Monumental masked headlines, edge-cropped tonal wordmarks, whisper radial washes, and razor-sharp minimal line geometry with a clean horizontal index rail.',
    mood: 'Swiss-editorial · Calm · Monumental',
  },
  {
    id: 'B',
    href: '/living-canvas-b.html',
    title: 'Architectural Visual Environment',
    summary:
      'Soft warm-stone gallery pavilion with a vertical navigation rail paired to bespoke 3D-perspective sculptural spatial models under directional daylight.',
    mood: 'Sculptural · Spatial · Grounded',
  },
  {
    id: 'C',
    href: '/living-canvas-c.html',
    title: 'Cinematic Layered Composition',
    summary:
      'Full-bleed travertine studio frame combining giant edge-cropped numerals, layered paper/aperture artwork, gentle pointer depth, and a tactile bottom selector dock.',
    mood: 'Expressive · Layered · Art-directed',
  },
];

export default function LivingCanvasHub() {
  return (
    <main className="lch-page">
      <PreviewSwitcher active="hub" />
      <div className="container lch-inner">
        <header className="lch-header">
          <span className="eyebrow">the living canvas / preview hub</span>
          <h1 className="lch-title">Three directions for Web Development.</h1>
          <p className="lch-lead">
            Compare three isolated visual interpretations of &ldquo;What We Offer&rdquo;
            built with Scalarow&apos;s light palette, typography, and selective brand accents.
            Production components remain untouched until you pick a direction.
          </p>
        </header>

        <div className="lch-list">
          {OPTIONS.map((opt) => (
            <a key={opt.id} href={opt.href} className="lch-card">
              <div className="lch-card__top">
                <span className="tabular-num lch-card__id">Variation {opt.id}</span>
                <ArrowUpRight size={18} aria-hidden="true" className="lch-card__arrow" />
              </div>
              <h2 className="lch-card__title">{opt.title}</h2>
              <p className="lch-card__summary">{opt.summary}</p>
              <span className="lch-card__mood">{opt.mood}</span>
            </a>
          ))}
        </div>
      </div>
    </main>
  );
}
