/**
 * Minimal, architectural SVG line illustrations for each service panel
 * in WhatWeDoSection. Intentionally understated so typography leads.
 */
export default function WhatWeDoVisual({ serviceId }) {
  switch (serviceId) {
    case 'web-development':
      // Architectural viewport & modular layout grid
      return (
        <svg
          className="wwd-card__svg"
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="24"
            y="16"
            width="138"
            height="90"
            rx="8"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <line
            x1="24"
            y1="36"
            x2="162"
            y2="36"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1.1"
          />
          <circle cx="37" cy="26" r="2.2" fill="currentColor" fillOpacity="0.24" />
          <circle cx="46" cy="26" r="2.2" fill="currentColor" fillOpacity="0.16" />
          <rect
            x="36"
            y="48"
            width="64"
            height="44"
            rx="4"
            stroke="currentColor"
            strokeOpacity="0.15"
            strokeWidth="1.1"
          />
          <line
            x1="110"
            y1="52"
            x2="148"
            y2="52"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <line
            x1="110"
            y1="64"
            x2="140"
            y2="64"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <rect
            x="110"
            y="76"
            width="32"
            height="16"
            rx="4"
            fill="#FF9F1C"
            fillOpacity="0.24"
            stroke="#A85500"
            strokeOpacity="0.35"
            strokeWidth="1.1"
          />
          <circle cx="94" cy="54" r="3.5" fill="#FF9F1C" />
        </svg>
      );

    case 'application-development':
      // Layered interface planes & interactive flow
      return (
        <svg
          className="wwd-card__svg"
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="26"
            y="24"
            width="92"
            height="76"
            rx="8"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1.1"
            strokeDasharray="3 3"
          />
          <rect
            x="58"
            y="14"
            width="102"
            height="84"
            rx="9"
            fill="rgba(255, 255, 255, 0.45)"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <line
            x1="72"
            y1="34"
            x2="146"
            y2="34"
            stroke="currentColor"
            strokeOpacity="0.14"
            strokeWidth="1.1"
          />
          <rect
            x="72"
            y="46"
            width="34"
            height="36"
            rx="4"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.1"
          />
          <rect
            x="114"
            y="46"
            width="32"
            height="15"
            rx="3"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.1"
          />
          <rect
            x="114"
            y="67"
            width="32"
            height="15"
            rx="3"
            fill="#FF9F1C"
            fillOpacity="0.2"
            stroke="#A85500"
            strokeOpacity="0.3"
            strokeWidth="1.1"
          />
          <circle cx="146" cy="24" r="3.5" fill="#FF9F1C" />
        </svg>
      );

    case 'software-development':
      // Modular system blocks & orthogonal bus lines
      return (
        <svg
          className="wwd-card__svg"
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M44 38 H90 V62 H136"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44 86 H90 V62"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="22"
            y="22"
            width="44"
            height="30"
            rx="6"
            stroke="currentColor"
            strokeOpacity="0.2"
            strokeWidth="1.2"
          />
          <rect
            x="22"
            y="70"
            width="44"
            height="30"
            rx="6"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.2"
          />
          <rect
            x="116"
            y="46"
            width="48"
            height="32"
            rx="6"
            fill="rgba(255, 255, 255, 0.5)"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          <circle cx="90" cy="62" r="5" fill="#FF9F1C" />
          <circle cx="90" cy="62" r="10" stroke="#FF9F1C" strokeOpacity="0.32" strokeWidth="1.1" />
        </svg>
      );

    case 'business-automation':
      // Stepped workflow relay & connected nodes
      return (
        <svg
          className="wwd-card__svg"
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="20"
            y1="36"
            x2="164"
            y2="36"
            stroke="currentColor"
            strokeOpacity="0.09"
            strokeWidth="1"
          />
          <line
            x1="20"
            y1="84"
            x2="164"
            y2="84"
            stroke="currentColor"
            strokeOpacity="0.09"
            strokeWidth="1"
          />
          <path
            d="M28 84 H74 L96 36 H154"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="48"
            cy="84"
            r="6"
            fill="rgba(255, 255, 255, 0.7)"
            stroke="currentColor"
            strokeOpacity="0.24"
            strokeWidth="1.2"
          />
          <circle cx="96" cy="36" r="5.5" fill="#FF9F1C" />
          <circle
            cx="142"
            cy="36"
            r="6"
            fill="rgba(255, 255, 255, 0.7)"
            stroke="#0B6E65"
            strokeOpacity="0.4"
            strokeWidth="1.2"
          />
          <circle cx="142" cy="36" r="2.2" fill="#0B6E65" />
        </svg>
      );

    case 'ai-solutions':
      // Concentric retrieval arcs & precision lattice
      return (
        <svg
          className="wwd-card__svg"
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="112"
            cy="60"
            r="44"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1.1"
            strokeDasharray="4 4"
          />
          <circle
            cx="112"
            cy="60"
            r="28"
            stroke="currentColor"
            strokeOpacity="0.18"
            strokeWidth="1.1"
          />
          <line
            x1="28"
            y1="60"
            x2="156"
            y2="60"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <line
            x1="112"
            y1="14"
            x2="112"
            y2="106"
            stroke="currentColor"
            strokeOpacity="0.12"
            strokeWidth="1"
          />
          <circle cx="84" cy="60" r="3" fill="currentColor" fillOpacity="0.25" />
          <circle cx="140" cy="60" r="3" fill="#0B6E65" fillOpacity="0.5" />
          <circle cx="112" cy="32" r="3" fill="currentColor" fillOpacity="0.25" />
          <circle cx="112" cy="60" r="6" fill="#FF9F1C" />
          <circle cx="112" cy="60" r="12" stroke="#FF9F1C" strokeOpacity="0.35" strokeWidth="1.2" />
        </svg>
      );

    case 'digital-growth':
    default:
      // Ascending trajectory curve & milestone datum points
      return (
        <svg
          className="wwd-card__svg"
          viewBox="0 0 180 120"
          fill="none"
          aria-hidden="true"
        >
          <line
            x1="24"
            y1="94"
            x2="162"
            y2="94"
            stroke="currentColor"
            strokeOpacity="0.16"
            strokeWidth="1.1"
          />
          <line
            x1="24"
            y1="68"
            x2="162"
            y2="68"
            stroke="currentColor"
            strokeOpacity="0.09"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <line
            x1="24"
            y1="42"
            x2="162"
            y2="42"
            stroke="currentColor"
            strokeOpacity="0.09"
            strokeWidth="1"
            strokeDasharray="3 3"
          />
          <path
            d="M28 90 C 64 88, 92 64, 152 24"
            stroke="currentColor"
            strokeOpacity="0.26"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="72" cy="76" r="3.5" fill="currentColor" fillOpacity="0.24" />
          <circle cx="116" cy="49" r="3.5" fill="currentColor" fillOpacity="0.32" />
          <circle cx="152" cy="24" r="5" fill="#FF9F1C" />
          <circle cx="152" cy="24" r="10" stroke="#FF9F1C" strokeOpacity="0.3" strokeWidth="1.1" />
        </svg>
      );
  }
}
