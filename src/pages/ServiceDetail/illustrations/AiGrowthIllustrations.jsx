import {
  EditorialIllustrationCanvas,
  SketchAlertPill,
  SketchArrow,
  SketchStickyNote,
  SketchUiCard,
} from './EditorialSketchDefs';

/**
 * Service 05 — AI Solutions
 * Editorial scene: A specialist squinting through a sketch loupe across stacked PDFs,
 * repeating FAQ chat bubbles, manual document backlogs, and an unchecked AI bot guessing
 * outside real policies.
 */
export function AiEditorialScene() {
  return (
    <EditorialIllustrationCanvas
      label="Editorial sketch illustration of a team specialist hunting through stacked PDFs with a magnifying glass while repeated customer chats and an unchecked AI bot guess outside policy"
      mood="teal"
    >
      {(uid) => (
        <g className="sd-editorial-scene">
          {/* Open horizon / desk anchor */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 52 346 Q 238 340 426 346"
              fill="none"
              stroke="rgba(237, 230, 216, 0.36)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse cx="236" cy="346" rx="140" ry="10" fill={`url(#${uid}-hatch-teal)`} />
          </g>

          {/* Towering stack of PDF binders & paper manuals right of character */}
          <g transform="translate(268, 240)" filter={`url(#${uid}-soft-ink)`}>
            <rect x="6" y="78" width="110" height="22" rx="3" fill="#232B38" stroke="#EDE6D8" strokeWidth="1.6" />
            <rect x="2" y="54" width="108" height="22" rx="3" fill="#FFBF69" stroke="#14171D" strokeWidth="1.6" />
            <rect x="10" y="30" width="104" height="22" rx="3" fill="#CBF3F0" stroke="#14171D" strokeWidth="1.6" />
            <rect x="4" y="8" width="106" height="21" rx="3" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.6" />
            <text x="57" y="22" textAnchor="middle" fill="#14171D" fontSize="8.8" fontWeight="700" className="sd-diagram__label">
              SOP_FINAL_2.pdf
            </text>
            <text x="62" y="45" textAnchor="middle" fill="#0F181D" fontSize="8.8" fontWeight="700" className="sd-diagram__label">
              Pricing_OLD.pdf
            </text>
            <text x="56" y="69" textAnchor="middle" fill="#14171D" fontSize="8.8" fontWeight="700" className="sd-diagram__label">
              Terms_v1_scan
            </text>
          </g>

          {/* HUMAN CHARACTER: Team specialist with round glasses inspecting docs with loupe */}
          <g className="sd-editorial-character" filter={`url(#${uid}-soft-ink)`}>
            {/* Turtleneck Sweater & Warm Peach-Cream Cardigan */}
            <path
              d="M 138 344 C 142 268 158 216 198 206 C 234 198 258 228 262 344 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 186 208 L 204 208 L 204 344 L 182 344 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.5"
            />
            {/* Hatching fold shadow */}
            <path
              d="M 146 344 C 149 294 162 248 184 228 L 182 344 Z"
              fill={`url(#${uid}-hatch-dark)`}
            />

            {/* Arm extending right holding sketch magnifying glass */}
            <path
              d="M 244 232 C 266 244 282 232 288 212"
              fill="none"
              stroke="#F4EFE6"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 244 232 C 266 244 282 232 288 212"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Magnifying glass */}
            <g transform="translate(274, 172)">
              <line x1="16" y1="32" x2="8" y2="48" stroke="#EDE6D8" strokeWidth="4" strokeLinecap="round" />
              <circle cx="24" cy="18" r="18" fill="rgba(203, 243, 240, 0.16)" stroke="#2EC4B6" strokeWidth="2.4" />
              <path d="M 15 11 Q 20 6 27 8" fill="none" stroke="#CBF3F0" strokeWidth="1.5" strokeLinecap="round" />
            </g>
            <circle cx="284" cy="216" r="7" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.6" />

            {/* Neck & Sculpted Head */}
            <path
              d="M 184 180 L 185 209 Q 198 216 208 206 L 206 180 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
            />
            <path
              d="M 168 148 C 169 124 186 113 206 118 C 224 123 227 148 220 166 C 213 183 192 187 179 177 C 170 170 168 159 168 148 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.9"
            />
            {/* Hair bob & side curl */}
            <path
              d="M 166 154 C 158 134 169 107 196 108 C 219 109 232 126 226 146 C 216 130 190 128 166 154 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.6"
            />
            {/* Round editorial glasses */}
            <circle cx="192" cy="147" r="7" fill="none" stroke="#14171D" strokeWidth="1.6" />
            <circle cx="211" cy="147" r="7" fill="none" stroke="#14171D" strokeWidth="1.6" />
            <line x1="199" y1="147" x2="204" y2="147" stroke="#14171D" strokeWidth="1.5" />
            <circle cx="193" cy="147" r="1.4" fill="#14171D" />
            <circle cx="211" cy="147" r="1.4" fill="#14171D" />
            <path d="M 192 167 Q 200 164 206 167" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* FLOATING LAYER 3: Repeated Customer Chat Bubbles, Confabulating Generic Bot & Sticky Note */}
          <g transform="translate(26, 46)">
            <g className="sd-sketch-float" filter={`url(#${uid}-soft-ink)`}>
              {/* Repeated FAQ bubbles */}
              <rect x="0" y="0" width="122" height="30" rx="14" fill="#171E29" stroke="#2EC4B6" strokeWidth="1.5" />
              <text x="15" y="19" fill="#CBF3F0" fontSize="9.8" fontWeight="600" className="sd-diagram__sub">
                "What are hours?"
              </text>

              <rect x="10" y="38" width="114" height="30" rx="14" fill="#171E29" stroke="#EDE6D8" strokeWidth="1.4" />
              <text x="25" y="57" fill="#EDE6D8" fontSize="9.8" fontWeight="600" className="sd-diagram__sub">
                "Send price list?"
              </text>

              <rect x="4" y="76" width="126" height="30" rx="14" fill="#171E29" stroke="#FFBF69" strokeWidth="1.5" />
              <text x="18" y="95" fill="#FFBF69" fontSize="9.8" fontWeight="600" className="sd-diagram__sub">
                "Same FAQ x32"
              </text>
            </g>
          </g>

          <SketchUiCard
            uid={uid}
            x={338}
            y={38}
            w={188}
            h={98}
            rotate={3}
            accent="amber"
            tag="GENERIC AI"
          >
            <text x="14" y="46" fill="#FFFFFF" fontSize="10" fontWeight="700" className="sd-diagram__label">
              "Full refund anytime!"
            </text>
            <text x="14" y="64" fill="#FF9F1C" fontSize="9.2" fontWeight="700" className="sd-diagram__label">
              ! Unverified claim
            </text>
            <text x="14" y="80" fill="rgba(237, 230, 216, 0.58)" fontSize="8.8" className="sd-diagram__sub">
              Zero policy citation
            </text>
          </SketchUiCard>

          <SketchStickyNote
            uid={uid}
            x={392}
            y={170}
            w={128}
            h={72}
            rotate={-5}
            tone="gold"
            line1="18 quote PDFs"
            line2="typed by hand"
          />

          <SketchAlertPill
            uid={uid}
            x={38}
            y={184}
            w={124}
            rotate={-3}
            tone="teal"
            text="Repeat tickets"
          />

          <SketchArrow
            uid={uid}
            d="M 152 104 Q 168 112 180 120"
            tipPoints="172 122 181 121 177 112"
            color="#2EC4B6"
            dashed
          />
          <SketchArrow
            uid={uid}
            d="M 336 102 Q 302 142 292 164"
            tipPoints="288 156 291 165 299 160"
            color="#FF9F1C"
          />
        </g>
      )}
    </EditorialIllustrationCanvas>
  );
}

/**
 * Service 06 — Digital Growth
 * Editorial scene: A business owner standing with a shopfront sign looking over their
 * shoulder as potential customers' directional trails curve past their buried listing
 * toward top competitor results, slow bounce screens, and blank analytics.
 */
export function GrowthEditorialScene() {
  return (
    <EditorialIllustrationCanvas
      label="Editorial sketch illustration of a business owner holding a sign while buyers click top competitor search results, bounce off slow popups, and leave analytics blank"
      mood="amber"
    >
      {(uid) => (
        <g className="sd-editorial-scene">
          {/* Open horizon line */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 54 358 Q 225 352 406 358"
              fill="none"
              stroke="rgba(237, 230, 216, 0.36)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse cx="195" cy="358" rx="112" ry="9" fill={`url(#${uid}-hatch-amber)`} />
          </g>

          {/* Search-traffic curves flowing ABOVE & AWAY toward Competitor #1 */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 48 164 C 138 154 226 96 318 74"
              fill="none"
              stroke="#2EC4B6"
              strokeWidth="2.1"
              strokeDasharray="6 4"
              strokeLinecap="round"
            />
            <polyline
              points="310 70 320 74 313 82"
              fill="none"
              stroke="#2EC4B6"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Secondary visitor drop-off bounce arrow */}
            <path
              d="M 278 242 Q 324 218 354 248"
              fill="none"
              stroke="#FF9F1C"
              strokeWidth="1.9"
              strokeLinecap="round"
            />
            <polyline
              points="347 250 355 249 354 240"
              fill="none"
              stroke="#FF9F1C"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </g>

          {/* HUMAN CHARACTER: Business owner standing holding signpost glancing up */}
          <g className="sd-editorial-character" filter={`url(#${uid}-soft-ink)`}>
            {/* Trousers grounded cleanly */}
            <path
              d="M 148 278 L 142 356 L 164 356 L 173 292 L 185 356 L 205 356 L 198 278 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />

            {/* Warm Peach-Gold Jacket over Charcoal Tee */}
            <path
              d="M 138 182 C 142 166 168 160 194 166 C 212 170 218 208 212 282 L 140 282 Z"
              fill="#FFBF69"
              stroke="#14171D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 164 166 L 184 166 L 178 282 L 164 282 Z"
              fill="#1E2531"
              stroke="#14171D"
              strokeWidth="1.5"
            />
            <path
              d="M 146 218 L 164 218 L 164 282 L 144 282 Z"
              fill={`url(#${uid}-hatch-dark)`}
            />

            {/* Wooden Signpost held in left hand */}
            <line x1="112" y1="158" x2="112" y2="354" stroke="#EDE6D8" strokeWidth="3.2" strokeLinecap="round" />
            <g transform="translate(66, 114) rotate(-5)">
              <rect
                x="0"
                y="0"
                width="92"
                height="44"
                rx="6"
                fill="#F4EFE6"
                stroke="#14171D"
                strokeWidth="1.8"
              />
              <text x="46" y="21" textAnchor="middle" fill="#14171D" fontSize="10" fontWeight="800" className="sd-diagram__label">
                OUR SITE
              </text>
              <text x="46" y="34" textAnchor="middle" fill="#FF9F1C" fontSize="8.8" fontWeight="700" className="sd-diagram__sub">
                page 2...?
              </text>
            </g>

            {/* Arm reaching left to hold signpost */}
            <path
              d="M 142 192 C 130 202 122 204 114 202"
              fill="none"
              stroke="#FFBF69"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 142 192 C 130 202 122 204 114 202"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="112" cy="202" r="6.5" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.5" />

            {/* Right arm gesturing toward competitor curve / puzzled */}
            <path
              d="M 206 190 C 228 196 244 176 254 156"
              fill="none"
              stroke="#FFBF69"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <path
              d="M 206 190 C 228 196 244 176 254 156"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="256" cy="154" r="6" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.5" />

            {/* Neck & Sculpted Head glancing up-right */}
            <path
              d="M 164 142 L 165 167 Q 175 173 185 165 L 184 142 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
            />
            <path
              d="M 150 116 C 151 94 169 84 188 89 C 204 94 207 118 200 135 C 193 150 171 153 159 142 C 152 135 150 125 150 116 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.9"
            />
            {/* Crisp editorial wave hair */}
            <path
              d="M 148 118 C 147 94 166 78 190 83 C 205 87 211 104 204 118 C 192 100 168 100 148 118 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.6"
            />
            <circle cx="176" cy="116" r="1.5" fill="#14171D" />
            <circle cx="192" cy="116" r="1.5" fill="#14171D" />
            <path d="M 183 119 L 185 127 L 180 128" fill="none" stroke="#14171D" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M 173 136 Q 181 134 187 137" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* FLOATING LAYER 3: Search Rank Card, Bounce Landing Card, Blank Analytics & Sticky Note */}
          <SketchUiCard
            uid={uid}
            x={326}
            y={34}
            w={202}
            h={100}
            rotate={2}
            accent="teal"
            tag="SEARCH"
          >
            <rect x="12" y="34" width="176" height="22" rx="4" fill="rgba(46, 196, 182, 0.18)" stroke="#2EC4B6" />
            <text x="20" y="48.5" fill="#CBF3F0" fontSize="9.5" fontWeight="700" className="sd-diagram__label">
              #1 Competitor Co
            </text>
            <rect x="12" y="62" width="176" height="22" rx="4" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(237, 230, 216, 0.24)" />
            <text x="20" y="76.5" fill="rgba(237, 230, 216, 0.54)" fontSize="9.2" className="sd-diagram__sub">
              #14 Your untitled page...
            </text>
          </SketchUiCard>

          <SketchAlertPill
            uid={uid}
            x={386}
            y={156}
            w={136}
            rotate={-3}
            tone="amber"
            text="High bounce!"
          />

          <SketchUiCard
            uid={uid}
            x={354}
            y={202}
            w={172}
            h={94}
            rotate={-2}
            accent="amber"
            tag="ANALYTICS"
          >
            <text x="14" y="44" fill="#FFBF69" fontSize="10" fontWeight="700" className="sd-diagram__label">
              Conversions: ? ?
            </text>
            {/* Flat untracked baseline */}
            <path d="M 16 74 L 154 74" stroke="rgba(255, 191, 105, 0.48)" strokeWidth="1.8" strokeDasharray="4 4" />
            <text x="14" y="61" fill="rgba(237, 230, 216, 0.56)" fontSize="8.8" className="sd-diagram__sub">
              Form goals never set
            </text>
          </SketchUiCard>

          <SketchStickyNote
            uid={uid}
            x={218}
            y={266}
            w={122}
            h={68}
            rotate={4}
            tone="aqua"
            line1="Visits up — why"
            line2="zero enquiries?"
          />
        </g>
      )}
    </EditorialIllustrationCanvas>
  );
}
