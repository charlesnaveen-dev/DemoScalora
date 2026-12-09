import { useId } from 'react';
import './WorkHeroStage.css';

/**
 * Abstract engineering & creative technology interface rendered inside the
 * left 3D laptop display. Uses strictly Scalarow tokens (#0E1116, #171B22,
 * #FF9F1C, #2EC4B6, #FFFFFF) with zero client branding or fake KPI numbers.
 */
const MAIN_CODE_LINES = [
  {
    num: '01',
    tokens: [
      { t: 'import ', c: 'kw' },
      { t: '{ useEffect, useRef } ', c: 'id' },
      { t: 'from ', c: 'kw' },
      { t: "'react'", c: 'str' },
      { t: ';', c: 'punc' },
    ],
  },
  {
    num: '02',
    tokens: [
      { t: 'import ', c: 'kw' },
      { t: "'./stage.css'", c: 'str' },
      { t: ';', c: 'punc' },
    ],
  },
  { num: '03', tokens: [] },
  {
    num: '04',
    tokens: [
      { t: 'const ', c: 'kw' },
      { t: 'EASE ', c: 'var' },
      { t: '= ', c: 'punc' },
      { t: "'cubic-bezier(0.16, 1, 0.3, 1)'", c: 'str' },
      { t: ';', c: 'punc' },
    ],
  },
  { num: '05', tokens: [] },
  {
    num: '06',
    tokens: [
      { t: 'export function ', c: 'kw' },
      { t: 'SystemCanvas', c: 'fn' },
      { t: '({ ', c: 'punc' },
      { t: 'layers ', c: 'var' },
      { t: '= [], ', c: 'punc' },
      { t: 'active', c: 'var' },
      { t: ' }) {', c: 'punc' },
    ],
  },
  {
    num: '07',
    tokens: [
      { t: '  const ', c: 'kw' },
      { t: 'stageRef ', c: 'var' },
      { t: '= ', c: 'punc' },
      { t: 'useRef', c: 'fn' },
      { t: '(', c: 'punc' },
      { t: 'null', c: 'kw' },
      { t: ');', c: 'punc' },
    ],
  },
  { num: '08', tokens: [] },
  {
    num: '09',
    tokens: [
      { t: '  useEffect', c: 'fn' },
      { t: '(() => {', c: 'punc' },
    ],
  },
  {
    num: '10',
    tokens: [
      { t: '    const ', c: 'kw' },
      { t: 'el ', c: 'var' },
      { t: '= ', c: 'punc' },
      { t: 'stageRef.current', c: 'id' },
      { t: ';', c: 'punc' },
    ],
  },
  {
    num: '11',
    active: true,
    cursorAfter: true,
    tokens: [
      { t: '    if ', c: 'kw' },
      { t: '(!', c: 'punc' },
      { t: 'el', c: 'var' },
      { t: ') ', c: 'punc' },
      { t: 'return', c: 'kw' },
      { t: ';', c: 'punc' },
    ],
  },
  {
    num: '12',
    tokens: [
      { t: '    el.style.', c: 'id' },
      { t: 'setProperty', c: 'fn' },
      { t: '(', c: 'punc' },
      { t: "'--ease'", c: 'str' },
      { t: ', EASE);', c: 'punc' },
    ],
  },
  {
    num: '13',
    tokens: [{ t: '  }, [active]);', c: 'punc' }],
  },
  { num: '14', tokens: [] },
  {
    num: '15',
    tokens: [
      { t: '  return ', c: 'kw' },
      { t: '(', c: 'punc' },
    ],
  },
  {
    num: '16',
    tokens: [
      { t: '    <', c: 'punc' },
      { t: 'section ', c: 'tag' },
      { t: 'ref', c: 'attr' },
      { t: '={stageRef} ', c: 'punc' },
      { t: 'className', c: 'attr' },
      { t: '=', c: 'punc' },
      { t: '"stage-shell"', c: 'str' },
      { t: '>', c: 'punc' },
    ],
  },
  {
    num: '17',
    tokens: [
      { t: '      <', c: 'punc' },
      { t: 'header ', c: 'tag' },
      { t: 'className', c: 'attr' },
      { t: '=', c: 'punc' },
      { t: '"stage-head"', c: 'str' },
      { t: '>', c: 'punc' },
    ],
  },
  {
    num: '18',
    tokens: [
      { t: '        <', c: 'punc' },
      { t: 'h2 ', c: 'tag' },
      { t: 'data-tone', c: 'attr' },
      { t: '=', c: 'punc' },
      { t: '"orange"', c: 'str' },
      { t: '>', c: 'punc' },
      { t: 'Architecture', c: 'id' },
      { t: '</', c: 'punc' },
      { t: 'h2', c: 'tag' },
      { t: '>', c: 'punc' },
    ],
  },
  {
    num: '19',
    tokens: [
      { t: '        <', c: 'punc' },
      { t: 'p ', c: 'tag' },
      { t: 'className', c: 'attr' },
      { t: '=', c: 'punc' },
      { t: '"lead"', c: 'str' },
      { t: '>', c: 'punc' },
      { t: 'Production UI', c: 'id' },
      { t: '</', c: 'punc' },
      { t: 'p', c: 'tag' },
      { t: '>', c: 'punc' },
    ],
  },
  {
    num: '20',
    tokens: [
      { t: '      </', c: 'punc' },
      { t: 'header', c: 'tag' },
      { t: '>', c: 'punc' },
    ],
  },
  {
    num: '21',
    tokens: [
      { t: '      <', c: 'punc' },
      { t: 'div ', c: 'tag' },
      { t: 'className', c: 'attr' },
      { t: '=', c: 'punc' },
      { t: '"stage-grid"', c: 'str' },
      { t: '>', c: 'punc' },
    ],
  },
  {
    num: '22',
    tokens: [
      { t: '        {layers.', c: 'punc' },
      { t: 'map', c: 'fn' },
      { t: '((item) => <', c: 'punc' },
      { t: 'Layer ', c: 'tag' },
      { t: 'key', c: 'attr' },
      { t: '={item.id} />)}', c: 'punc' },
    ],
  },
  {
    num: '23',
    tokens: [
      { t: '      </', c: 'punc' },
      { t: 'div', c: 'tag' },
      { t: '>', c: 'punc' },
    ],
  },
  {
    num: '24',
    tokens: [
      { t: '    </', c: 'punc' },
      { t: 'section', c: 'tag' },
      { t: '>', c: 'punc' },
    ],
  },
];

const CSS_SPLIT_LINES = [
  { num: '01', tokens: [{ t: '.stage-shell ', c: 'fn' }, { t: '{', c: 'punc' }] },
  { num: '02', tokens: [{ t: '  position', c: 'tag' }, { t: ': relative;', c: 'var' }] },
  { num: '03', tokens: [{ t: '  background', c: 'tag' }, { t: ': ', c: 'punc' }, { t: '#0E1116', c: 'str' }, { t: ';', c: 'punc' }] },
  { num: '04', tokens: [{ t: '  color', c: 'tag' }, { t: ': ', c: 'punc' }, { t: '#F4F6F9', c: 'str' }, { t: ';', c: 'punc' }] },
  { num: '05', tokens: [{ t: '  border-radius', c: 'tag' }, { t: ': ', c: 'punc' }, { t: '14px', c: 'str' }, { t: ';', c: 'punc' }] },
  { num: '06', tokens: [{ t: '}', c: 'punc' }] },
  { num: '07', tokens: [] },
  { num: '08', tokens: [{ t: '[data-tone=', c: 'fn' }, { t: '"orange"', c: 'str' }, { t: '] {', c: 'punc' }] },
  { num: '09', tokens: [{ t: '  color', c: 'tag' }, { t: ': ', c: 'punc' }, { t: '#FF9F1C', c: 'kw' }, { t: ';', c: 'punc' }] },
  { num: '10', tokens: [{ t: '  transition', c: 'tag' }, { t: ': var(--ease);', c: 'var' }] },
  { num: '11', tokens: [{ t: '}', c: 'punc' }] },
  { num: '12', tokens: [] },
  { num: '13', tokens: [{ t: '.stage-grid ', c: 'fn' }, { t: '{', c: 'punc' }] },
  { num: '14', tokens: [{ t: '  display', c: 'tag' }, { t: ': grid;', c: 'var' }] },
];

const HTML_SPLIT_LINES = [
  { num: '01', tokens: [{ t: '<!doctype html>', c: 'com' }] },
  { num: '02', tokens: [{ t: '<', c: 'punc' }, { t: 'html ', c: 'tag' }, { t: 'lang', c: 'attr' }, { t: '=', c: 'punc' }, { t: '"en"', c: 'str' }, { t: '>', c: 'punc' }] },
  { num: '03', tokens: [{ t: '  <', c: 'punc' }, { t: 'head', c: 'tag' }, { t: '>', c: 'punc' }] },
  { num: '04', tokens: [{ t: '    <', c: 'punc' }, { t: 'meta ', c: 'tag' }, { t: 'charset', c: 'attr' }, { t: '=', c: 'punc' }, { t: '"utf-8"', c: 'str' }, { t: ' />', c: 'punc' }] },
  { num: '05', tokens: [{ t: '    <', c: 'punc' }, { t: 'link ', c: 'tag' }, { t: 'rel', c: 'attr' }, { t: '=', c: 'punc' }, { t: '"stylesheet"', c: 'str' }, { t: ' />', c: 'punc' }] },
  { num: '06', tokens: [{ t: '  </', c: 'punc' }, { t: 'head', c: 'tag' }, { t: '>', c: 'punc' }] },
  { num: '07', tokens: [{ t: '  <', c: 'punc' }, { t: 'body', c: 'tag' }, { t: '>', c: 'punc' }] },
  { num: '08', tokens: [{ t: '    <', c: 'punc' }, { t: 'main ', c: 'tag' }, { t: 'id', c: 'attr' }, { t: '=', c: 'punc' }, { t: '"app"', c: 'str' }, { t: '></', c: 'punc' }, { t: 'main', c: 'tag' }, { t: '>', c: 'punc' }] },
  { num: '09', tokens: [{ t: '  </', c: 'punc' }, { t: 'body', c: 'tag' }, { t: '>', c: 'punc' }] },
];

const SYNTAX_COLOR = {
  kw: '#FF9F1C',
  str: '#FFCF87',
  tag: '#56CEC2',
  fn: '#F1F5F9',
  id: '#E2E8F0',
  attr: '#9FB1C7',
  var: '#CBD5E1',
  punc: '#697589',
  com: '#556074',
};

/**
 * Cinematic dark code-editor environment displayed inside the left 3D laptop
 * screen. Combines React, JavaScript, CSS, and HTML in a split-buffer layout
 * with Scalarow syntax accents (#FF9F1C, #56CEC2, #FFCF87) and realistic
 * line numbers, indentation guides, active line highlight, and screen lighting.
 */
function LaptopScreenGraphic() {
  const uid = useId().replace(/:/g, '');
  const bgId = `${uid}-ed-bg`;
  const glowAmberId = `${uid}-ed-amber`;
  const glowCoolId = `${uid}-ed-cool`;
  const sheenId = `${uid}-ed-sheen`;

  return (
    <svg
      viewBox="0 0 480 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="wh-laptop__svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="480" y2="300" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#12161E" />
          <stop offset="52%" stopColor="#0E1116" />
          <stop offset="100%" stopColor="#090B0F" />
        </linearGradient>

        <radialGradient id={glowAmberId} cx="38%" cy="48%" r="48%">
          <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.11" />
          <stop offset="55%" stopColor="#FF9F1C" stopOpacity="0.03" />
          <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0" />
        </radialGradient>

        <radialGradient id={glowCoolId} cx="80%" cy="24%" r="44%">
          <stop offset="0%" stopColor="#2EC4B6" stopOpacity="0.07" />
          <stop offset="100%" stopColor="#2EC4B6" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={sheenId} x1="0" y1="0" x2="360" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.07" />
          <stop offset="45%" stopColor="#FFFFFF" stopOpacity="0.015" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Deep charcoal / near-black workstation background */}
      <rect width="480" height="300" fill={`url(#${bgId})`} />
      <rect width="480" height="300" fill={`url(#${glowAmberId})`} />
      <rect width="480" height="300" fill={`url(#${glowCoolId})`} />

      {/* Minimal top editor tab strip */}
      <rect width="480" height="24" fill="#0B0E13" />
      <line x1="0" y1="24" x2="480" y2="24" stroke="#FFFFFF" strokeOpacity="0.07" />

      {/* Quiet window dots */}
      <circle cx="13" cy="12" r="2.2" fill="#FFFFFF" fillOpacity="0.16" />
      <circle cx="21" cy="12" r="2.2" fill="#FFFFFF" fillOpacity="0.12" />
      <circle cx="29" cy="12" r="2.2" fill="#FFFFFF" fillOpacity="0.12" />

      {/* Active tab: HeroStage.jsx */}
      <rect x="42" y="2" width="84" height="22" fill="#12161E" />
      <rect x="42" y="2" width="84" height="1.75" fill="#FF9F1C" />
      <text
        x="84"
        y="15.5"
        textAnchor="middle"
        fill="#E2E8F0"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="7.4"
        fontWeight="500"
      >
        HeroStage.jsx
      </text>

      {/* Secondary open tabs */}
      <line x1="126" y1="4" x2="126" y2="22" stroke="#FFFFFF" strokeOpacity="0.06" />
      <text
        x="156"
        y="15.5"
        textAnchor="middle"
        fill="#697589"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="7.2"
      >
        stage.css
      </text>
      <line x1="186" y1="4" x2="186" y2="22" stroke="#FFFFFF" strokeOpacity="0.06" />
      <text
        x="219"
        y="15.5"
        textAnchor="middle"
        fill="#697589"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="7.2"
      >
        index.html
      </text>

      {/* Split-editor right pane tab headers */}
      <line x1="312" y1="0" x2="312" y2="285" stroke="#FFFFFF" strokeOpacity="0.065" />
      <rect x="313" y="2" width="76" height="22" fill="#11151C" />
      <rect x="313" y="2" width="76" height="1.2" fill="#2EC4B6" fillOpacity="0.7" />
      <text
        x="351"
        y="15.5"
        textAnchor="middle"
        fill="#CBD5E1"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="7.2"
      >
        stage.css
      </text>

      {/* Subtle indentation guide hairlines in primary pane */}
      <g stroke="#FFFFFF" strokeOpacity="0.045" strokeWidth="1">
        <line x1="48" y1="28" x2="48" y2="282" />
        <line x1="57.5" y1="74" x2="57.5" y2="270" />
        <line x1="67" y1="158" x2="67" y2="258" />
        <line x1="76.5" y1="178" x2="76.5" y2="236" />
      </g>

      {/* Primary Code Buffer: React + JavaScript + JSX/HTML */}
      <g
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="7.8"
      >
        {MAIN_CODE_LINES.map((line, idx) => {
          const y = 37 + idx * 10.2;
          return (
            <g key={line.num}>
              {line.active && (
                <>
                  <rect x="0" y={y - 7.5} width="312" height="10.2" fill="#FF9F1C" fillOpacity="0.07" />
                  <rect x="0" y={y - 7.5} width="2.2" height="10.2" fill="#FF9F1C" />
                </>
              )}
              <text
                x="26"
                y={y}
                textAnchor="end"
                fill={line.active ? '#FFBF69' : '#465063'}
                fontSize="7"
              >
                {line.num}
              </text>
              {line.tokens.length > 0 && (
                <text x="38" y={y} xmlSpace="preserve">
                  {line.tokens.map((tok, tIdx) => (
                    <tspan key={tIdx} fill={SYNTAX_COLOR[tok.c] || '#E2E8F0'}>
                      {tok.t}
                    </tspan>
                  ))}
                </text>
              )}
              {line.cursorAfter && (
                <rect x="131" y={y - 7} width="1.6" height="8.5" rx="0.5" fill="#FF9F1C" />
              )}
            </g>
          );
        })}
      </g>

      {/* Top-Right Split Pane: CSS */}
      <g
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="7.1"
      >
        {CSS_SPLIT_LINES.map((line, idx) => {
          const y = 37 + idx * 9.8;
          return (
            <g key={line.num}>
              <text x="331" y={y} textAnchor="end" fill="#3E4758" fontSize="6.4">
                {line.num}
              </text>
              {line.tokens.length > 0 && (
                <text x="339" y={y} xmlSpace="preserve">
                  {line.tokens.map((tok, tIdx) => (
                    <tspan key={tIdx} fill={SYNTAX_COLOR[tok.c] || '#E2E8F0'}>
                      {tok.t}
                    </tspan>
                  ))}
                </text>
              )}
            </g>
          );
        })}
      </g>

      {/* Horizontal Split Bar for HTML Document Buffer */}
      <rect x="312" y="172" width="168" height="17" fill="#0B0E13" />
      <line x1="312" y1="172" x2="480" y2="172" stroke="#FFFFFF" strokeOpacity="0.065" />
      <line x1="312" y1="189" x2="480" y2="189" stroke="#FFFFFF" strokeOpacity="0.06" />
      <text
        x="324"
        y="183"
        fill="#9FB1C7"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="6.9"
      >
        index.html
      </text>

      {/* Bottom-Right Split Pane: HTML */}
      <g
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="6.9"
      >
        {HTML_SPLIT_LINES.map((line, idx) => {
          const y = 201 + idx * 9.3;
          return (
            <g key={line.num}>
              <text x="331" y={y} textAnchor="end" fill="#3E4758" fontSize="6.3">
                {line.num}
              </text>
              <text x="339" y={y} xmlSpace="preserve">
                {line.tokens.map((tok, tIdx) => (
                  <tspan key={tIdx} fill={SYNTAX_COLOR[tok.c] || '#E2E8F0'}>
                    {tok.t}
                  </tspan>
                ))}
              </text>
            </g>
          );
        })}
      </g>

      {/* Subtle bottom status line */}
      <rect y="285" width="480" height="15" fill="#090B0F" />
      <line x1="0" y1="285" x2="480" y2="285" stroke="#FFFFFF" strokeOpacity="0.06" />
      <circle cx="14" cy="292.5" r="2" fill="#FF9F1C" />
      <text
        x="22"
        y="294.8"
        fill="#697589"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="6.4"
      >
        JSX · CSS · HTML
      </text>
      <text
        x="466"
        y="294.8"
        textAnchor="end"
        fill="#556074"
        fontFamily="ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace"
        fontSize="6.4"
      >
        Ln 11, Col 21   UTF-8
      </text>

      {/* Soft ambient glass diagonal reflection */}
      <path d="M0 0 H310 L170 300 H0 Z" fill={`url(#${sheenId})`} />
    </svg>
  );
}

/**
 * Floating Card 1 Visual: AI, Automation & Connected Systems
 * Sculpted light-stone surface with connected nodes, neural workflow routing,
 * and intelligent Scalarow structural hubs.
 */
function AutomationSystemsCardGraphic() {
  const uid = useId().replace(/:/g, '');
  const bgId = `${uid}-c1-bg`;
  const waveId = `${uid}-c1-wave`;
  const dotId = `${uid}-c1-dots`;
  const routeId = `${uid}-c1-route`;

  return (
    <svg
      viewBox="0 0 320 210"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="wh-card__svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="320" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="58%" stopColor="#F6F4EE" />
          <stop offset="100%" stopColor="#ECE8DF" />
        </linearGradient>

        <linearGradient id={waveId} x1="160" y1="70" x2="320" y2="210" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.14" />
          <stop offset="55%" stopColor="#2EC4B6" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#0E1116" stopOpacity="0.04" />
        </linearGradient>

        <pattern id={dotId} x="0" y="0" width="16" height="16" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="0.9" fill="#0E1116" fillOpacity="0.1" />
        </pattern>

        <linearGradient id={routeId} x1="68" y1="105" x2="254" y2="105" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EC4B6" />
          <stop offset="50%" stopColor="#FF9F1C" />
          <stop offset="100%" stopColor="#0E1116" />
        </linearGradient>
      </defs>

      <rect width="320" height="210" fill={`url(#${bgId})`} />
      <rect width="320" height="210" fill={`url(#${dotId})`} />

      {/* Tactile folded wave sweep echoing studio materiality */}
      <path
        d="M126 210 C176 168, 224 148, 320 84 L320 210 Z"
        fill={`url(#${waveId})`}
      />
      <path
        d="M174 210 C216 172, 260 154, 320 120"
        stroke="#FFFFFF"
        strokeOpacity="0.7"
        strokeWidth="1.25"
      />

      {/* Orbital connection perimeter */}
      <circle cx="164" cy="105" r="56" stroke="#0E1116" strokeOpacity="0.08" strokeDasharray="3 5" />

      {/* Connected workflow paths */}
      <path
        d="M72 56 C108 56, 114 96, 144 98"
        stroke="#2EC4B6"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
      <path
        d="M72 105 H138"
        stroke="#FF9F1C"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M72 154 C108 154, 114 114, 144 112"
        stroke="#0E1116"
        strokeOpacity="0.28"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      <path
        d="M190 98 C218 96, 222 72, 246 72"
        stroke={`url(#${routeId})`}
        strokeWidth="1.85"
        strokeLinecap="round"
      />
      <path
        d="M190 112 C218 114, 222 138, 246 138"
        stroke="#2EC4B6"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      {/* Left signal trigger nodes */}
      <rect x="26" y="42" width="46" height="28" rx="8" fill="#FFFFFF" stroke="#0E1116" strokeOpacity="0.12" />
      <circle cx="39" cy="56" r="4" fill="#2EC4B6" />
      <rect x="47" y="54" width="16" height="4" rx="2" fill="#0E1116" fillOpacity="0.65" />

      <rect x="26" y="91" width="46" height="28" rx="8" fill="#0E1116" />
      <circle cx="39" cy="105" r="4" fill="#FF9F1C" />
      <rect x="47" y="103" width="16" height="4" rx="2" fill="#FFFFFF" fillOpacity="0.85" />

      <rect x="26" y="140" width="46" height="28" rx="8" fill="#FFFFFF" stroke="#0E1116" strokeOpacity="0.12" />
      <circle cx="39" cy="154" r="4" fill="#0E1116" fillOpacity="0.32" />
      <rect x="47" y="152" width="16" height="4" rx="2" fill="#0E1116" fillOpacity="0.4" />

      {/* Central intelligent AI orchestration hub */}
      <circle cx="164" cy="105" r="31" fill="#FF9F1C" fillOpacity="0.14" />
      <rect x="138" y="79" width="52" height="52" rx="14" fill="#0E1116" />
      <circle cx="164" cy="105" r="14" stroke="#FF9F1C" strokeWidth="1.75" />
      <circle cx="164" cy="105" r="5" fill="#FF9F1C" />
      <circle cx="151" cy="92" r="2.2" fill="#2EC4B6" />
      <circle cx="177" cy="118" r="2.2" fill="#CBF3F0" />

      {/* Downstream connected system modules */}
      <rect x="246" y="54" width="48" height="36" rx="9" fill="#FFFFFF" stroke="#FF9F1C" strokeOpacity="0.6" strokeWidth="1.25" />
      <rect x="255" y="64" width="22" height="4.5" rx="2.25" fill="#0E1116" />
      <rect x="255" y="74" width="30" height="4" rx="2" fill="#FF9F1C" fillOpacity="0.6" />

      <rect x="246" y="120" width="48" height="36" rx="9" fill="#FFFFFF" stroke="#2EC4B6" strokeOpacity="0.5" strokeWidth="1.25" />
      <rect x="255" y="130" width="20" height="4.5" rx="2.25" fill="#0E1116" />
      <rect x="255" y="140" width="30" height="4" rx="2" fill="#2EC4B6" fillOpacity="0.55" />

      {/* Micro status relay dots */}
      <circle cx="109" cy="105" r="3" fill="#FF9F1C" stroke="#FFFFFF" strokeWidth="1.25" />
      <circle cx="218" cy="88" r="2.5" fill="#0E1116" />
    </svg>
  );
}

/**
 * Floating Card 2 Visual: Digital Design, Applications & Creative Technology
 * Sculpted light pearl + soft aqua layered planes with crisp interface
 * fragments, geometric arches, and creative engineering geometry.
 */
function DigitalDesignCardGraphic() {
  const uid = useId().replace(/:/g, '');
  const bgId = `${uid}-c2-bg`;
  const sheenId = `${uid}-c2-sheen`;

  return (
    <svg
      viewBox="0 0 360 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="wh-card__svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="360" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="56%" stopColor="#F9FCFB" />
          <stop offset="100%" stopColor="#E6F6F4" />
        </linearGradient>

        <linearGradient id={sheenId} x1="150" y1="90" x2="355" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#2EC4B6" stopOpacity="0.16" />
          <stop offset="65%" stopColor="#CBF3F0" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0.08" />
        </linearGradient>
      </defs>

      <rect width="360" height="230" fill={`url(#${bgId})`} />

      {/* Sculpted curved background plane */}
      <path
        d="M140 230 C205 174, 260 156, 360 88 L360 230 Z"
        fill={`url(#${sheenId})`}
      />

      {/* Fine design layout grid guides */}
      <g stroke="#0E1116" strokeOpacity="0.055" strokeWidth="1">
        <line x1="36" y1="0" x2="36" y2="230" />
        <line x1="180" y1="0" x2="180" y2="230" />
        <line x1="324" y1="0" x2="324" y2="230" />
        <line x1="0" y1="42" x2="360" y2="42" />
        <line x1="0" y1="188" x2="360" y2="188" />
      </g>

      {/* Back UI canvas frame */}
      <rect
        x="36"
        y="34"
        width="206"
        height="146"
        rx="12"
        fill="#FFFFFF"
        stroke="#0E1116"
        strokeOpacity="0.11"
      />
      <line x1="36" y1="58" x2="242" y2="58" stroke="#0E1116" strokeOpacity="0.07" />
      <circle cx="50" cy="46" r="2.5" fill="#0E1116" fillOpacity="0.22" />
      <circle cx="59" cy="46" r="2.5" fill="#2EC4B6" />
      <circle cx="68" cy="46" r="2.5" fill="#FF9F1C" />

      {/* Proportional interface layout fragments */}
      <rect x="52" y="72" width="52" height="6" rx="3" fill="#0E1116" />
      <rect x="52" y="84" width="84" height="5" rx="2.5" fill="#0E1116" fillOpacity="0.2" />
      <rect x="52" y="95" width="66" height="5" rx="2.5" fill="#0E1116" fillOpacity="0.14" />
      <rect x="52" y="114" width="74" height="48" rx="8" fill="#F4F6F6" stroke="#0E1116" strokeOpacity="0.08" />
      <circle cx="72" cy="134" r="9" fill="#2EC4B6" fillOpacity="0.35" />
      <circle cx="72" cy="134" r="4" fill="#2EC4B6" />
      <rect x="88" y="130" width="26" height="4" rx="2" fill="#0E1116" fillOpacity="0.45" />
      <rect x="88" y="138" width="18" height="3.5" rx="1.75" fill="#0E1116" fillOpacity="0.18" />

      {/* Overlapping sculpted teal quarter-arch */}
      <path
        d="M206 188 H318 V124 C318 88, 286 64, 250 64 H206 Z"
        fill="#2EC4B6"
        fillOpacity="0.18"
        stroke="#2EC4B6"
        strokeOpacity="0.4"
        strokeWidth="1.25"
      />

      {/* Overlapping dark obsidian interactive app module */}
      <rect x="148" y="86" width="144" height="104" rx="12" fill="#0E1116" />
      <rect x="164" y="102" width="38" height="5" rx="2.5" fill="#2EC4B6" />
      <rect x="164" y="115" width="96" height="7" rx="3.5" fill="#FFFFFF" />
      <rect x="164" y="128" width="72" height="5" rx="2.5" fill="#FFFFFF" fillOpacity="0.35" />
      <rect x="164" y="150" width="54" height="22" rx="11" fill="#FF9F1C" />
      <rect x="226" y="150" width="50" height="22" rx="11" fill="#171B22" stroke="#FFFFFF" strokeOpacity="0.2" />

      {/* Foreground Scalarow orange geometric accent tile */}
      <rect x="272" y="42" width="52" height="52" rx="10" fill="#FF9F1C" />
      <rect x="285" y="55" width="26" height="26" rx="5" fill="#0E1116" fillOpacity="0.14" stroke="#0E1116" strokeWidth="1.5" />

      {/* Precision vector spline & handles */}
      <path
        d="M116 184 C166 184, 214 106, 266 72"
        stroke="#FF9F1C"
        strokeWidth="1.75"
        strokeDasharray="4 4"
      />
      <rect x="112" y="180" width="8" height="8" rx="1.5" fill="#FFFFFF" stroke="#0E1116" strokeWidth="1.5" />
      <circle cx="266" cy="72" r="4" fill="#FFFFFF" stroke="#FF9F1C" strokeWidth="2" />
    </svg>
  );
}

/**
 * Left Cluster: Flowing orange ribbons (layered behind and in front of the
 * floating 3D laptop) + matte architectural plinth + CSS 3D laptop rig.
 */
export function WorkHeroLeftVisual() {
  const uid = useId().replace(/:/g, '');
  const ribbonGradA = `${uid}-l-rib-a`;
  const ribbonGradB = `${uid}-l-rib-b`;
  const currentGrad = `${uid}-l-curr`;

  return (
    <div className="wh-cluster wh-cluster--left" aria-hidden="true">
      {/* Grounded matte architectural corner plinth */}
      <div className="wh-plinth" data-work-hero-prop>
        <div className="wh-plinth__top" />
        <div className="wh-plinth__front" />
        <div className="wh-plinth__side" />
        <div className="wh-laptop-shadow" />
      </div>

      {/* Back orange ribbons (pass behind laptop lid and body) */}
      <svg
        viewBox="0 0 440 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="wh-ribbons wh-ribbons--left-back"
      >
        <defs>
          <linearGradient id={ribbonGradA} x1="0" y1="0" x2="440" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFBF69" />
            <stop offset="45%" stopColor="#FF9F1C" />
            <stop offset="100%" stopColor="#E37D00" />
          </linearGradient>
          <linearGradient id={ribbonGradB} x1="400" y1="0" x2="40" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9F1C" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#FF9F1C" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#D97300" />
          </linearGradient>
          <linearGradient id={currentGrad} x1="0" y1="0" x2="440" y2="480" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0D6" stopOpacity="0" />
            <stop offset="45%" stopColor="#FFE1B0" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="wh-ribbon-drift wh-ribbon-drift--a">
          {/* Upper-left sweeping ribbon passing behind laptop lid all the way off top & left hero edges */}
          <path
            d="M -220 236 C 18 206, 198 85, 435 -480"
            stroke="rgba(14, 17, 22, 0.08)"
            strokeWidth="7"
            strokeLinecap="round"
            transform="translate(0, 7)"
          />
          <path
            data-work-hero-ribbon
            d="M -220 236 C 18 206, 198 85, 435 -480"
            stroke={`url(#${ribbonGradA})`}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M -220 236 C 18 206, 198 85, 435 -480"
            stroke={`url(#${currentGrad})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            pathLength="1000"
            strokeDasharray="160 840"
            className="wh-ribbon-pulse"
            style={{ '--pulse-dur': '15s', '--pulse-delay': '-2s' }}
          />
        </g>

        <g className="wh-ribbon-drift wh-ribbon-drift--b">
          {/* Secondary harmonizing ribbon passing behind laptop & exiting off top & bottom edges */}
          <path
            data-work-hero-ribbon
            d="M 145 -480 C 172 18, 224 275, 405 780"
            stroke={`url(#${ribbonGradB})`}
            strokeWidth="2.8"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Floating 3D Laptop Assembly */}
      <div className="wh-laptop-parallax" data-parallax-depth="-14">
        <div className="wh-laptop-entrance" data-work-hero-prop>
          <div className="wh-laptop-pointer wh-laptop-pointer--left">
            <div className="wh-laptop-float">
              <div className="wh-laptop-rig">
                {/* Screen Lid */}
                <div className="wh-laptop__lid">
                  <div className="wh-laptop__lid-back" />
                  <div className="wh-laptop__lid-edge-left" />
                  <div className="wh-laptop__bezel">
                    <span className="wh-laptop__camera" />
                    <div className="wh-laptop__screen">
                      <LaptopScreenGraphic />
                      <div className="wh-laptop__screen-dof" />
                      <div className="wh-laptop__screen-vignette" />
                      <div className="wh-laptop__screen-glare" />
                    </div>
                  </div>
                </div>

                {/* Machined Hinge Seam */}
                <div className="wh-laptop__hinge" />

                {/* Unibody Keyboard Deck */}
                <div className="wh-laptop__deck">
                  <div className="wh-laptop__deck-surface">
                    <div className="wh-laptop__keyboard">
                      {Array.from({ length: 5 }, (_, rowIdx) => (
                        <div key={rowIdx} className="wh-laptop__key-row">
                          {Array.from({ length: rowIdx === 4 ? 7 : 12 }, (_, keyIdx) => (
                            <span
                              key={keyIdx}
                              className={`wh-laptop__key${
                                rowIdx === 4 && keyIdx === 3 ? ' wh-laptop__key--space' : ''
                              }`}
                            />
                          ))}
                        </div>
                      ))}
                    </div>
                    <div className="wh-laptop__trackpad" />
                  </div>
                  <div className="wh-laptop__deck-front">
                    <span className="wh-laptop__notch" />
                  </div>
                  <div className="wh-laptop__deck-left" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Front orange ribbons (sweep in front of lower laptop screen & keyboard deck) */}
      <svg
        viewBox="0 0 440 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="wh-ribbons wh-ribbons--left-front"
      >
        <defs>
          <linearGradient id={`${uid}-l-front-1`} x1="-60" y1="120" x2="350" y2="440" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9F1C" />
            <stop offset="52%" stopColor="#FFBF69" />
            <stop offset="100%" stopColor="#DF7900" />
          </linearGradient>
          <linearGradient id={`${uid}-l-front-2`} x1="-80" y1="305" x2="340" y2="446" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9F1C" />
            <stop offset="65%" stopColor="#FFAE3F" />
            <stop offset="100%" stopColor="#D67200" />
          </linearGradient>
        </defs>

        <g className="wh-ribbon-drift wh-ribbon-drift--c">
          {/* Primary diagonal cord wrapping across the front of the laptop chassis off left & bottom edges */}
          <path
            d="M -160 66 C 18 198, 205 362, 412 785"
            stroke="rgba(14, 17, 22, 0.14)"
            strokeWidth="7.5"
            strokeLinecap="round"
            transform="translate(0, 6)"
          />
          <path
            data-work-hero-ribbon
            d="M -160 66 C 18 198, 205 362, 412 785"
            stroke={`url(#${uid}-l-front-1)`}
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          <path
            d="M -160 66 C 18 198, 205 362, 412 785"
            stroke="#FFF2DC"
            strokeOpacity="0.48"
            strokeWidth="1.2"
            strokeLinecap="round"
            transform="translate(-0.7, -0.8)"
          />

          {/* Lower cradling cord sweeping across front palm rest off left & bottom edges */}
          <path
            d="M -180 284 C 35 338, 212 436, 385 790"
            stroke="rgba(14, 17, 22, 0.12)"
            strokeWidth="7"
            strokeLinecap="round"
            transform="translate(0, 6)"
          />
          <path
            data-work-hero-ribbon
            d="M -180 284 C 35 338, 212 436, 385 790"
            stroke={`url(#${uid}-l-front-2)`}
            strokeWidth="3.8"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}

/**
 * Right Cluster: Two floating, independently tilted 3D capability cards
 * (Card 1: AI & Connected Systems, Card 2: Digital Design & Applications)
 * framed by flowing orange studio ribbons.
 */
export function WorkHeroRightVisual() {
  const uid = useId().replace(/:/g, '');
  const ribbonGrad1 = `${uid}-r-rib-1`;
  const ribbonGrad2 = `${uid}-r-rib-2`;
  const currentGrad = `${uid}-r-curr`;

  return (
    <div className="wh-cluster wh-cluster--right" aria-hidden="true">
      {/* Flowing orange ribbons weaving behind and beneath the two cards */}
      <svg
        viewBox="0 0 420 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="wh-ribbons wh-ribbons--right-back"
      >
        <defs>
          <linearGradient id={ribbonGrad1} x1="420" y1="0" x2="120" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FF9F1C" />
            <stop offset="48%" stopColor="#FFBF69" />
            <stop offset="100%" stopColor="#DF7900" />
          </linearGradient>
          <linearGradient id={ribbonGrad2} x1="440" y1="150" x2="160" y2="420" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFAE3F" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#E67E00" stopOpacity="0.65" />
          </linearGradient>
          <linearGradient id={currentGrad} x1="420" y1="0" x2="140" y2="460" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFF0D6" stopOpacity="0" />
            <stop offset="50%" stopColor="#FFE1B0" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#FF9F1C" stopOpacity="0" />
          </linearGradient>
        </defs>

        <g className="wh-ribbon-drift wh-ribbon-drift--r1">
          {/* Primary sweeping ribbon entering top-right, curving behind cards & looping cleanly under Card 2 */}
          <path
            d="M 520 -440 C 370 -45, 252 182, 178 308 C 128 394, 178 468, 286 436 C 378 409, 456 310, 565 160"
            stroke="rgba(14, 17, 22, 0.08)"
            strokeWidth="7"
            strokeLinecap="round"
            transform="translate(0, 7)"
          />
          <path
            data-work-hero-ribbon
            d="M 520 -440 C 370 -45, 252 182, 178 308 C 128 394, 178 468, 286 436 C 378 409, 456 310, 565 160"
            stroke={`url(#${ribbonGrad1})`}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M 520 -440 C 370 -45, 252 182, 178 308 C 128 394, 178 468, 286 436 C 378 409, 456 310, 565 160"
            stroke={`url(#${currentGrad})`}
            strokeWidth="2.2"
            strokeLinecap="round"
            pathLength="1000"
            strokeDasharray="175 825"
            className="wh-ribbon-pulse"
            style={{ '--pulse-dur': '18s', '--pulse-delay': '-7s' }}
          />
        </g>

        <g className="wh-ribbon-drift wh-ribbon-drift--r2">
          {/* Secondary harmonizing ribbon arc sweeping from right edge around lower card */}
          <path
            data-work-hero-ribbon
            d="M 525 140 C 375 215, 280 264, 212 356 C 170 412, 198 475, 295 490 C 365 500, 445 455, 535 370"
            stroke={`url(#${ribbonGrad2})`}
            strokeWidth="3.1"
            strokeLinecap="round"
          />
        </g>
      </svg>

      {/* Soft ambient studio shadow beneath foreground cards */}
      <div className="wh-cards-shadow" />

      {/* Card 1 (Upper Right): AI, Automation & Connected Systems */}
      <div className="wh-card-slot wh-card-slot--one" data-parallax-depth="-20">
        <div className="wh-card-entrance" data-work-hero-prop>
          <div className="wh-card-pointer wh-card-pointer--one">
            <div className="wh-card-float wh-card-float--one">
              <div className="wh-card-3d wh-card-3d--one">
                <div className="wh-card-slab wh-card-slab--stone" />
                <div className="wh-card-face wh-card-face--one">
                  <AutomationSystemsCardGraphic />
                  <div className="wh-card-sheen" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Card 2 (Lower Right): Digital Design, Applications & Creative Technology */}
      <div className="wh-card-slot wh-card-slot--two" data-parallax-depth="14">
        <div className="wh-card-entrance" data-work-hero-prop>
          <div className="wh-card-pointer wh-card-pointer--two">
            <div className="wh-card-float wh-card-float--two">
              <div className="wh-card-3d wh-card-3d--two">
                <div className="wh-card-slab wh-card-slab--aqua" />
                <div className="wh-card-face wh-card-face--two">
                  <DigitalDesignCardGraphic />
                  <div className="wh-card-sheen" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
