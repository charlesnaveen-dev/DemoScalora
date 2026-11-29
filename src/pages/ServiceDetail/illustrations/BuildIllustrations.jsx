import {
  EditorialIllustrationCanvas,
  SketchAlertPill,
  SketchArrow,
  SketchStickyNote,
  SketchUiCard,
} from './EditorialSketchDefs';

/**
 * Service 01 — Website Development
 * Editorial scene: A business prospect leaning on chin at an open laptop,
 * surrounded by slow-loading browser cues, clipped phone view, buried contact UI,
 * and sticky notes questioning what the company does.
 */
export function WebsiteEditorialScene() {
  return (
    <EditorialIllustrationCanvas
      label="Editorial sketch illustration of a visitor looking confused at a slow, cluttered website on a laptop surrounded by floating mobile clipping and buried contact alerts"
      mood="amber"
    >
      {(uid) => (
        <g className="sd-editorial-scene">
          {/* Background depth: faint ghost browser wireframe & pencil horizon lines */}
          <g opacity="0.34" filter={`url(#${uid}-soft-ink)`}>
            <rect
              x="148"
              y="36"
              width="148"
              height="92"
              rx="8"
              fill="none"
              stroke="rgba(237, 230, 216, 0.35)"
              strokeWidth="1.2"
              strokeDasharray="5 4"
            />
            <line x1="164" y1="62" x2="256" y2="62" stroke="rgba(237, 230, 216, 0.45)" strokeWidth="2" />
            <line x1="164" y1="76" x2="230" y2="76" stroke="rgba(237, 230, 216, 0.25)" strokeWidth="1.4" />
            <line x1="164" y1="90" x2="246" y2="90" stroke="rgba(237, 230, 216, 0.25)" strokeWidth="1.4" />
          </g>

          {/* Loose pencil baseline anchor (open desk horizon, no card frame) */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 54 338 Q 225 334 398 339"
              fill="none"
              stroke="rgba(237, 230, 216, 0.36)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 88 345 Q 230 343 356 347"
              fill="none"
              stroke="rgba(237, 230, 216, 0.16)"
              strokeWidth="1.2"
              strokeDasharray="10 6"
            />
            <ellipse
              cx="236"
              cy="340"
              rx="132"
              ry="10"
              fill={`url(#${uid}-hatch-cream)`}
            />
          </g>

          {/* Crumpled paper beside laptop */}
          <g transform="translate(362, 314)" filter={`url(#${uid}-ink)`}>
            <path
              d="M 4 14 L 8 4 L 18 2 L 26 9 L 23 19 L 11 21 Z"
              fill="#E7E0D3"
              stroke="#14171D"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <path
              d="M 8 5 L 15 11 L 25 9 M 15 11 L 12 20 M 18 2 L 17 11"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Warm ceramic coffee mug & rising steam */}
          <g transform="translate(86, 294)" filter={`url(#${uid}-soft-ink)`}>
            <path
              d="M 3 8 L 31 8 L 28 38 Q 17 42 6 38 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <path
              d="M 30 14 C 41 13 41 29 29 28"
              fill="none"
              stroke="#EDE6D8"
              strokeWidth="2.1"
              strokeLinecap="round"
            />
            <ellipse cx="17" cy="8" rx="14" ry="3.2" fill="#FF9F1C" stroke="#14171D" strokeWidth="1.3" />
            <path
              d="M 11 -1 C 8 -8 15 -11 12 -18 M 22 -2 C 19 -9 26 -13 23 -20"
              fill="none"
              stroke="rgba(255, 191, 105, 0.72)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>

          {/* HUMAN CHARACTER: Visitor leaning forward on elbow, chin propped in hand */}
          <g className="sd-editorial-character" filter={`url(#${uid}-soft-ink)`}>
            {/* Sweeping hair silhouette & collar back */}
            <path
              d="M 164 134 C 154 114 176 92 204 97 C 228 100 237 122 228 144 C 222 146 213 144 210 138"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Torso / Warm Amber Knit Sweater */}
            <path
              d="M 134 334 C 136 266 152 214 185 202 C 208 194 236 204 252 232 C 261 249 264 282 260 334 Z"
              fill="#FF9F1C"
              stroke="#14171D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Sweater ink hatch shadow & collar */}
            <path
              d="M 146 334 C 149 284 162 238 188 220 L 185 334 Z"
              fill={`url(#${uid}-hatch-dark)`}
            />
            <path
              d="M 178 202 Q 198 218 220 202"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
            />
            {/* Crease ink strokes on sweater */}
            <path
              d="M 164 258 Q 186 268 198 286 M 156 296 Q 178 302 194 318"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.4"
              strokeLinecap="round"
            />

            {/* Resting Elbow / Bent Arm holding chin */}
            <path
              d="M 156 232 C 138 260 134 294 148 310 C 160 322 184 290 194 248 L 204 198"
              fill="#FFBF69"
              stroke="#14171D"
              strokeWidth="1.9"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Neck & Head */}
            <path
              d="M 190 176 L 191 203 Q 202 211 212 200 L 210 176 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
            />
            <path
              d="M 174 142 C 173 118 191 108 210 112 C 228 117 231 142 225 162 C 219 180 198 186 184 176 C 175 169 174 156 174 142 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.9"
            />
            {/* Hand resting under chin */}
            <path
              d="M 192 182 C 188 171 198 167 204 175 C 209 180 212 190 203 196 C 195 198 192 190 192 182 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.6"
            />

            {/* Hair lock & Editorial glasses + skeptical squint */}
            <path
              d="M 172 135 C 180 115 204 114 222 126 C 215 113 194 106 178 118 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.3"
            />
            {/* Glasses frames */}
            <rect x="191" y="138" width="14" height="10" rx="3" fill="none" stroke="#14171D" strokeWidth="1.5" />
            <rect x="210" y="138" width="13" height="10" rx="3" fill="none" stroke="#14171D" strokeWidth="1.5" />
            <line x1="205" y1="142" x2="210" y2="142" stroke="#14171D" strokeWidth="1.4" />
            {/* Furrowed eyebrows & puzzled mouth */}
            <path d="M 192 133 Q 199 131 205 135" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 212 135 Q 218 131 223 133" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="198" cy="143" r="1.4" fill="#14171D" />
            <circle cx="216" cy="143" r="1.4" fill="#14171D" />
            <path d="M 212 149 L 214 157 L 209 159" fill="none" stroke="#14171D" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M 199 166 Q 207 163 213 166" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Confused editorial doodle question squiggles above head */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 145 104 C 142 96 151 92 153 98 C 155 103 149 105 149 110"
              fill="none"
              stroke="#FFBF69"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <circle cx="149" cy="116" r="1.4" fill="#FFBF69" />
            <path
              d="M 244 96 C 244 89 253 87 254 93 C 255 98 249 100 249 105"
              fill="none"
              stroke="#CBF3F0"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <circle cx="249" cy="110" r="1.3" fill="#CBF3F0" />
          </g>

          {/* OPEN SKETCHY LAPTOP ON DESK */}
          <g transform="translate(230, 224)" filter={`url(#${uid}-soft-ink)`}>
            {/* Laptop tilted display lid */}
            <path
              d="M 14 0 L 122 -14 L 106 86 L -2 100 Z"
              fill="#19202B"
              stroke="#EDE6D8"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Inner broken webpage skeleton */}
            <rect
              x="18"
              y="10"
              width="86"
              height="68"
              rx="4"
              transform="skewY(-7)"
              fill="#0E1218"
              stroke="rgba(46, 196, 182, 0.45)"
              strokeWidth="1.2"
            />
            {/* Stalled spinner wheel inside laptop screen */}
            <circle cx="58" cy="40" r="11" fill="none" stroke="rgba(255, 191, 105, 0.28)" strokeWidth="2.2" />
            <path
              d="M 58 29 A 11 11 0 0 1 69 40"
              fill="none"
              stroke="#FF9F1C"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
            {/* Broken image X lines */}
            <line x1="22" y1="62" x2="88" y2="54" stroke="rgba(237, 230, 216, 0.35)" strokeWidth="1.5" />
            <line x1="22" y1="71" x2="64" y2="66" stroke="rgba(237, 230, 216, 0.24)" strokeWidth="1.4" />
            {/* Laptop base keyboard wedge */}
            <path
              d="M -2 100 L 106 86 L 132 108 L 16 114 Z"
              fill="#262E3D"
              stroke="#EDE6D8"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Reaching hand resting lightly on laptop corner */}
            <path
              d="M 0 98 C 8 92 19 94 22 101 C 15 106 4 106 0 98 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.5"
            />
          </g>

          {/* FLOATING LAYER 3: Sticky Notes, Broken Mobile Frame & Speed/Enquiry Alerts */}
          <SketchStickyNote
            uid={uid}
            x={26}
            y={52}
            w={112}
            h={72}
            rotate={-6}
            tone="gold"
            line1="Wait... what"
            line2="do they offer?"
          />

          <SketchUiCard
            uid={uid}
            x={338}
            y={34}
            w={124}
            h={106}
            rotate={4}
            accent="teal"
            tag="MOBILE"
          >
            {/* Phone layout breaking outside bezel */}
            <rect
              x="22"
              y="32"
              width="72"
              height="62"
              rx="7"
              fill="#0E1218"
              stroke="#CBF3F0"
              strokeWidth="1.4"
            />
            <rect
              x="30"
              y="44"
              width="82"
              height="19"
              rx="4"
              fill="rgba(255, 159, 28, 0.24)"
              stroke="#FF9F1C"
              strokeWidth="1.4"
            />
            <text
              x="38"
              y="57"
              fill="#FFBF69"
              fontSize="8.8"
              fontWeight="700"
              className="sd-diagram__label"
            >
              CLIPPED CTA -&gt;
            </text>
            <line x1="32" y1="74" x2="82" y2="74" stroke="rgba(203, 243, 240, 0.45)" strokeWidth="1.5" />
            <line x1="32" y1="83" x2="68" y2="83" stroke="rgba(203, 243, 240, 0.28)" strokeWidth="1.5" />
          </SketchUiCard>

          <SketchAlertPill
            uid={uid}
            x={396}
            y={166}
            w={126}
            rotate={-3}
            tone="amber"
            text="8.4s page load"
          />

          <SketchUiCard
            uid={uid}
            x={376}
            y={222}
            w={154}
            h={76}
            rotate={3}
            accent="cream"
            tag="ENQUIRY"
          >
            <text
              x="14"
              y="44"
              fill="rgba(237, 230, 216, 0.72)"
              fontSize="9.8"
              fontWeight="600"
              className="sd-diagram__sub"
            >
              Contact form hidden
            </text>
            <rect
              x="14"
              y="53"
              width="124"
              height="12"
              rx="3"
              fill="rgba(255, 255, 255, 0.06)"
              stroke="rgba(237, 230, 216, 0.25)"
              strokeWidth="1"
            />
          </SketchUiCard>

          {/* Hand-drawn curved ink callout arrows connecting scene to problems */}
          <SketchArrow
            uid={uid}
            d="M 128 118 Q 162 128 178 138"
            tipPoints="171 140 179 138 175 130"
            color="#FFBF69"
            dashed
          />
          <SketchArrow
            uid={uid}
            d="M 336 96 Q 318 148 310 198"
            tipPoints="305 190 310 199 317 192"
            color="#2EC4B6"
          />
          <SketchArrow
            uid={uid}
            d="M 390 186 Q 368 202 350 220"
            tipPoints="352 212 349 221 358 219"
            color="#FF9F1C"
            dashed
          />
        </g>
      )}
    </EditorialIllustrationCanvas>
  );
}

/**
 * Service 02 — Application Development
 * Editorial scene: A busy operations/field user standing in motion holding a phone,
 * frustrated by multi-step menus, tiny overflowing tables, dropped-signal wipes,
 * and mismatched numbers between mobile & desktop.
 */
export function AppEditorialScene() {
  return (
    <EditorialIllustrationCanvas
      label="Editorial sketch illustration of a mobile app user frustrated by weak signal data loss, clipped mobile controls, deep menus, and out-of-sync numbers"
      mood="teal"
    >
      {(uid) => (
        <g className="sd-editorial-scene">
          {/* Open floor/horizon pencil lines */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 96 364 Q 230 359 354 365"
              fill="none"
              stroke="rgba(237, 230, 216, 0.34)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse
              cx="230"
              cy="364"
              rx="92"
              ry="9"
              fill={`url(#${uid}-hatch-teal)`}
            />
          </g>

          {/* Exasperation lines & crossed signal doodles around phone */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 278 182 L 292 174 M 284 196 L 302 195 M 278 210 L 293 216"
              fill="none"
              stroke="#FF9F1C"
              strokeWidth="2"
              strokeLinecap="round"
            />
            {/* Crossed Wi-Fi waves */}
            <path
              d="M 278 152 Q 290 143 302 152 M 283 158 Q 290 153 297 158"
              fill="none"
              stroke="#2EC4B6"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <line x1="279" y1="161" x2="301" y2="145" stroke="#FF9F1C" strokeWidth="1.8" strokeLinecap="round" />
          </g>

          {/* HUMAN CHARACTER: Standing user in teal chore jacket holding smartphone */}
          <g className="sd-editorial-character" filter={`url(#${uid}-soft-ink)`}>
            {/* Trousers / Legs grounded softly */}
            <path
              d="M 190 278 L 182 361 L 204 361 L 214 294 L 228 361 L 248 361 L 240 278 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Crossbody bag strap */}
            <path
              d="M 178 272 C 164 274 156 290 162 308 L 194 312 L 198 282 Z"
              fill="#FFBF69"
              stroke="#14171D"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* Teal Field Jacket Torso */}
            <path
              d="M 176 178 C 174 166 196 158 220 162 C 242 166 254 196 250 282 L 182 282 C 178 242 174 206 176 178 Z"
              fill="#2EC4B6"
              stroke="#14171D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner cream crewneck wedge */}
            <path
              d="M 196 160 L 212 194 L 228 164 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Jacket pocket & ink hatch shading */}
            <path
              d="M 184 218 L 210 218 L 208 282 L 183 282 Z"
              fill={`url(#${uid}-hatch-dark)`}
            />
            <rect
              x="219"
              y="224"
              width="20"
              height="22"
              rx="3"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.4"
            />
            {/* Crossbody strap across torso */}
            <path
              d="M 194 162 L 242 268 L 233 272 L 185 166 Z"
              fill="#FF9F1C"
              stroke="#14171D"
              strokeWidth="1.5"
            />

            {/* Left hand raised pinching forehead / temple in frustration */}
            <path
              d="M 184 182 C 156 176 146 150 164 134 C 171 128 184 132 186 140"
              fill="none"
              stroke="#2EC4B6"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 184 182 C 156 176 146 150 164 134 C 171 128 184 132 186 140"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />

            {/* Neck & Sculpted Head */}
            <path
              d="M 200 138 L 200 162 Q 210 168 220 160 L 220 138 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
            />
            <path
              d="M 186 112 C 185 90 202 80 220 84 C 236 88 240 112 234 130 C 228 144 206 148 194 139 C 186 132 186 122 186 112 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.9"
            />
            {/* Tousled hair top + bun */}
            <path
              d="M 184 114 C 181 94 196 76 218 80 C 232 82 242 96 238 111 C 228 97 204 98 184 114 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.6"
            />
            <circle cx="182" cy="96" r="10" fill="#1E2531" stroke="#EDE6D8" strokeWidth="1.6" />
            {/* Pinching hand at temple */}
            <circle cx="187" cy="121" r="7" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.6" />
            {/* Frustrated squinting eyes & mouth */}
            <path d="M 208 112 L 216 115 L 208 117" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 225 115 L 221 115" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 213 130 Q 221 126 227 131" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />

            {/* Right arm extending out holding smartphone */}
            <path
              d="M 242 184 C 254 202 260 220 272 226 L 288 214"
              fill="none"
              stroke="#2EC4B6"
              strokeWidth="15"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M 242 184 C 254 202 260 220 272 226 L 288 214"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Handheld Smartphone with overflowing table lines */}
            <g transform="translate(279, 174) rotate(-8)">
              <rect
                x="0"
                y="0"
                width="34"
                height="56"
                rx="6"
                fill="#141922"
                stroke="#EDE6D8"
                strokeWidth="1.8"
              />
              <rect x="4" y="8" width="26" height="38" rx="2" fill="#0D1117" />
              {/* Tiny table overflowing horizontally past phone bezel */}
              <rect
                x="6"
                y="16"
                width="38"
                height="13"
                rx="2"
                fill="rgba(255, 159, 28, 0.25)"
                stroke="#FF9F1C"
                strokeWidth="1.2"
              />
              <circle cx="17" cy="51" r="2" fill="#CBF3F0" />
            </g>
            <circle cx="282" cy="215" r="6.5" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.5" />
          </g>

          {/* FLOATING LAYER 3: Deep Nested Portal Card, Out-of-Sync Cards, Signal Alert & Sticky Note */}
          <SketchUiCard
            uid={uid}
            x={26}
            y={48}
            w={148}
            h={88}
            rotate={-4}
            accent="cream"
            tag="PORTAL"
          >
            <text
              x="12"
              y="44"
              fill="#EDE6D8"
              fontSize="9.8"
              fontWeight="600"
              className="sd-diagram__sub"
            >
              Home &gt; Orders &gt;
            </text>
            <text
              x="12"
              y="60"
              fill="#FFBF69"
              fontSize="9.8"
              fontWeight="700"
              className="sd-diagram__label"
            >
              Billing &gt; Invoice PDF
            </text>
            <text
              x="12"
              y="76"
              fill="rgba(237, 230, 216, 0.56)"
              fontSize="9"
              className="sd-diagram__sub"
            >
              5 steps just to check
            </text>
          </SketchUiCard>

          <SketchUiCard
            uid={uid}
            x={348}
            y={36}
            w={176}
            h={90}
            rotate={3}
            accent="teal"
            tag="OUT OF SYNC"
          >
            <text x="14" y="46" fill="#CBF3F0" fontSize="10" fontWeight="700" className="sd-diagram__label">
              Phone: $3,890
            </text>
            <text x="14" y="64" fill="#FFBF69" fontSize="10" fontWeight="700" className="sd-diagram__label">
              Portal: $4,200
            </text>
            <text x="146" y="60" fill="#FF9F1C" fontSize="16" fontWeight="800" className="sd-diagram__label">
              ≠
            </text>
            <text x="14" y="79" fill="rgba(237, 230, 216, 0.54)" fontSize="8.8" className="sd-diagram__sub">
              Conflicting job totals
            </text>
          </SketchUiCard>

          <SketchAlertPill
            uid={uid}
            x={392}
            y={158}
            w={136}
            rotate={-2}
            tone="amber"
            text="Unsaved lost!"
          />

          <SketchStickyNote
            uid={uid}
            x={376}
            y={222}
            w={128}
            h={72}
            rotate={5}
            tone="aqua"
            line1="Checklist wiped"
            line2="Calling office..."
          />

          <SketchArrow
            uid={uid}
            d="M 150 144 Q 165 170 184 180"
            tipPoints="176 182 185 180 180 172"
            color="#EDE6D8"
            dashed
          />
          <SketchArrow
            uid={uid}
            d="M 356 128 Q 332 146 318 164"
            tipPoints="318 155 317 165 326 161"
            color="#2EC4B6"
          />
          <SketchArrow
            uid={uid}
            d="M 390 174 Q 350 184 322 192"
            tipPoints="329 186 321 192 331 196"
            color="#FF9F1C"
            dashed
          />
        </g>
      )}
    </EditorialIllustrationCanvas>
  );
}
