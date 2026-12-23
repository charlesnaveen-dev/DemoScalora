import './PreviewSwitcher.css';

const VARIATIONS = [
  { id: 'hub', label: 'Overview', href: '/living-canvas-preview.html' },
  { id: 'A', label: 'A · Typography', href: '/living-canvas-a.html' },
  { id: 'B', label: 'B · Architectural', href: '/living-canvas-b.html' },
  { id: 'C', label: 'C · Layered', href: '/living-canvas-c.html' },
];

export default function PreviewSwitcher({ active }) {
  return (
    <nav className="lc-switcher" aria-label="Living Canvas preview variations">
      {VARIATIONS.map((item) => {
        const isCurrent = item.id === active;
        return (
          <a
            key={item.id}
            href={item.href}
            className={`lc-switcher__link${isCurrent ? ' is-active' : ''}`}
            aria-current={isCurrent ? 'page' : undefined}
          >
            {item.label}
          </a>
        );
      })}
    </nav>
  );
}
