import { Link } from 'react-router-dom';
import {
  ArrowUp,
  ArrowUpRight,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { pillars, siteConfig } from '../../data/siteData';
import { scrollToTop } from '../../utils/motion';
import './Footer.css';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Work', to: '/work' },
  { label: 'Contact', to: '/contact' },
];

function InstagramIcon({ size = 15 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4.5" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function Footer() {
  const handleBackToTop = () => {
    scrollToTop(false);
  };

  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__brand-col">
            <Link to="/" className="footer-brand">
              <span className="footer-brand__wordmark">{siteConfig.brand}</span>
            </Link>
            <p className="site-footer__intro">
              Strategy, digital experiences, software engineering, and intelligent automation —
              bringing ambitious business ideas to life through technology.
            </p>
            <div className="site-footer__contact-list">
              <a
                href={`mailto:${siteConfig.email}`}
                className="site-footer__contact-item"
              >
                <Mail size={16} aria-hidden="true" />
                <span>{siteConfig.email}</span>
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="site-footer__contact-item"
              >
                <MessageCircle size={16} aria-hidden="true" />
                <span>{siteConfig.whatsappDisplay}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <p className="site-footer__contact-item site-footer__contact-item--static">
                <MapPin size={16} aria-hidden="true" />
                <span>{siteConfig.location}</span>
              </p>
            </div>
          </div>

          <div className="site-footer__cols">
            <div className="site-footer__col">
              <h2 className="site-footer__heading">Navigation</h2>
              <ul className="site-footer__links">
                {NAV_LINKS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="site-footer__link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="site-footer__col site-footer__col--services">
              <h2 className="site-footer__heading">Services</h2>
              <div className="site-footer__pillars">
                {pillars.map((pillar) => (
                  <div key={pillar.key} className="site-footer__pillar">
                    <span className="site-footer__pillar-title">
                      {pillar.number} · {pillar.title}
                    </span>
                    <ul className="site-footer__links">
                      {pillar.services.map((service) => (
                        <li key={service.href}>
                          <Link
                            to={service.href}
                            className="site-footer__link"
                          >
                            {service.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Connect</h2>
              <ul className="site-footer__links">
                {siteConfig.socials.map((social) => {
                  const isInstagram = social.key === 'instagram';
                  const hasUrl = Boolean(social.href && social.href.trim());

                  return (
                    <li key={social.key ?? social.label}>
                      {hasUrl ? (
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="site-footer__link site-footer__link--external"
                        >
                          {isInstagram && <InstagramIcon size={15} />}
                          <span>{social.label}</span>
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          className="site-footer__link site-footer__link--external site-footer__link--placeholder"
                          aria-disabled="true"
                          data-placeholder-social={social.key}
                          title="Instagram profile URL coming soon — update INSTAGRAM_URL in src/data/siteData.js"
                        >
                          {isInstagram && <InstagramIcon size={15} />}
                          <span>{social.label}</span>
                          <span className="site-footer__link-tag">Soon</span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="site-footer__copyright">
            © 2026 {siteConfig.brand}. All rights reserved.
          </p>

          <button
            type="button"
            className="site-footer__top-btn"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <ArrowUp size={16} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="site-footer__wordmark-wrap" aria-hidden="true">
        <div className="container">
          <span className="site-footer__oversized-wordmark">
            {siteConfig.brand}
          </span>
        </div>
      </div>
    </footer>
  );
}
