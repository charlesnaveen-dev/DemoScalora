import {
  EditorialIllustrationCanvas,
  SketchAlertPill,
  SketchArrow,
  SketchStickyNote,
  SketchUiCard,
} from './EditorialSketchDefs';

/**
 * Service 03 — Software Development
 * Editorial scene: An operations manager at a desk overflowing with folders and
 * conflicting records, shrugging at broken spreadsheet formulas (#REF!) and
 * disconnected team figures.
 */
export function SoftwareEditorialScene() {
  return (
    <EditorialIllustrationCanvas
      label="Editorial sketch illustration of an operations manager shrugging amidst broken spreadsheet formulas, stacked folders, and disconnected sales and billing screens"
      mood="amber"
    >
      {(uid) => (
        <g className="sd-editorial-scene">
          {/* Open desk edge & pencil hatch */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 46 344 Q 245 339 434 345"
              fill="none"
              stroke="rgba(237, 230, 216, 0.36)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse
              cx="236"
              cy="344"
              rx="148"
              ry="10"
              fill={`url(#${uid}-hatch-cream)`}
            />
          </g>

          {/* Left stack of overloaded folders & loose sheets on desk */}
          <g transform="translate(76, 276)" filter={`url(#${uid}-soft-ink)`}>
            <path d="M 4 52 L 82 52 L 86 64 L 0 64 Z" fill="#232B38" stroke="#EDE6D8" strokeWidth="1.5" />
            <path d="M 6 38 L 78 36 L 82 49 L 4 51 Z" fill="#CBF3F0" stroke="#14171D" strokeWidth="1.5" />
            <path d="M 10 24 L 84 26 L 80 37 L 6 37 Z" fill="#FFBF69" stroke="#14171D" strokeWidth="1.5" />
            <path d="M 8 10 L 72 8 L 78 23 L 10 23 Z" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.5" />
            <path d="M 12 4 L 34 4 L 38 10 L 10 10 Z" fill="#FF9F1C" stroke="#14171D" strokeWidth="1.3" />
          </g>

          {/* Right desk binder stack */}
          <g transform="translate(324, 290)" filter={`url(#${uid}-soft-ink)`}>
            <rect x="0" y="34" width="64" height="16" rx="2" fill="#2EC4B6" stroke="#14171D" strokeWidth="1.5" />
            <rect x="4" y="18" width="58" height="15" rx="2" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.5" />
            <path d="M 14 25 L 50 25" stroke="#14171D" strokeWidth="1.2" />
          </g>

          {/* HUMAN CHARACTER: Operations founder shrugging with palms upturned */}
          <g className="sd-editorial-character" filter={`url(#${uid}-soft-ink)`}>
            {/* Tailored Dark Waistcoat + Rolled-Sleeve Ivory Shirt */}
            <path
              d="M 178 342 L 184 228 C 194 202 254 202 266 228 L 272 342 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Vest panels */}
            <path
              d="M 192 212 L 224 252 L 224 342 L 182 342 L 186 224 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.7"
            />
            <path
              d="M 258 212 L 226 252 L 226 342 L 268 342 L 264 224 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.7"
            />
            {/* Teal tie/collar detail */}
            <path
              d="M 216 212 L 234 212 L 229 248 L 225 256 L 221 248 Z"
              fill="#2EC4B6"
              stroke="#14171D"
              strokeWidth="1.4"
            />

            {/* Left shrugging arm + open palm */}
            <path
              d="M 186 228 C 166 250 144 268 134 246"
              fill="none"
              stroke="#F4EFE6"
              strokeWidth="17"
              strokeLinecap="round"
            />
            <path
              d="M 186 228 C 166 250 144 268 134 246"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Shrugging left hand */}
            <path
              d="M 122 246 C 122 238 138 234 143 243 C 145 251 132 255 122 246 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.6"
            />
            <path d="M 120 236 L 126 240 M 126 231 L 130 237" stroke="#FFBF69" strokeWidth="1.4" strokeLinecap="round" />

            {/* Right shrugging arm + open palm */}
            <path
              d="M 264 228 C 284 250 306 268 318 244"
              fill="none"
              stroke="#F4EFE6"
              strokeWidth="17"
              strokeLinecap="round"
            />
            <path
              d="M 264 228 C 284 250 306 268 318 244"
              fill="none"
              stroke="#14171D"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <path
              d="M 329 244 C 329 236 313 232 308 241 C 306 249 319 253 329 244 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.6"
            />
            <path d="M 332 235 L 326 239 M 327 229 L 322 236" stroke="#FFBF69" strokeWidth="1.4" strokeLinecap="round" />

            {/* Neck & Head tilted slightly */}
            <path
              d="M 215 186 L 214 214 Q 225 221 236 214 L 235 186 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
            />
            <path
              d="M 199 156 C 199 132 214 121 232 124 C 249 127 254 148 248 168 C 243 185 224 192 210 183 C 201 177 199 167 199 156 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.9"
            />
            {/* Curly hair crown */}
            <path
              d="M 195 152 C 190 134 202 115 226 116 C 245 117 259 132 254 150 C 245 136 218 133 195 152 Z"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.6"
            />
            {/* Raised asymmetrical brows & wry shrug expression */}
            <path d="M 211 146 Q 217 142 222 146" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
            <path d="M 231 149 Q 237 147 242 150" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="217" cy="154" r="1.5" fill="#14171D" />
            <circle cx="236" cy="155" r="1.5" fill="#14171D" />
            <path d="M 227 156 L 228 165 L 224 166" fill="none" stroke="#14171D" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M 219 175 Q 227 171 235 174" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* FLOATING LAYER 3: Spreadsheet #REF!, Disconnected Cards & Sticky Notes */}
          <SketchUiCard
            uid={uid}
            x={22}
            y={34}
            w={158}
            h={98}
            rotate={-4}
            accent="amber"
            tag="SHEET V4"
          >
            {/* Grid cells inside card */}
            <rect x="12" y="34" width="62" height="18" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(237, 230, 216, 0.22)" />
            <rect x="74" y="34" width="72" height="18" fill="rgba(255, 159, 28, 0.24)" stroke="#FF9F1C" />
            <rect x="12" y="52" width="62" height="18" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(237, 230, 216, 0.22)" />
            <rect x="74" y="52" width="72" height="18" fill="rgba(255, 255, 255, 0.04)" stroke="rgba(237, 230, 216, 0.22)" />
            <text x="17" y="46" fill="#EDE6D8" fontSize="9" className="sd-diagram__sub">Quote total</text>
            <text x="81" y="46" fill="#FF9F1C" fontSize="9.3" fontWeight="800" className="sd-diagram__label">#REF! ERR</text>
            <text x="17" y="64" fill="rgba(237, 230, 216, 0.56)" fontSize="8.8" className="sd-diagram__sub">Copy (2).xlsx</text>
            <text x="81" y="64" fill="#CBF3F0" fontSize="8.8" className="sd-diagram__sub">Manual fix?</text>
          </SketchUiCard>

          <SketchUiCard
            uid={uid}
            x={338}
            y={38}
            w={188}
            h={102}
            rotate={3}
            accent="teal"
            tag="SILOED TOOLS"
          >
            <rect x="14" y="36" width="68" height="44" rx="5" fill="#10151D" stroke="#2EC4B6" strokeWidth="1.3" />
            <rect x="106" y="36" width="68" height="44" rx="5" fill="#10151D" stroke="#FFBF69" strokeWidth="1.3" />
            <text x="48" y="55" textAnchor="middle" fill="#CBF3F0" fontSize="9.5" fontWeight="700" className="sd-diagram__label">SALES</text>
            <text x="48" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" className="sd-diagram__label">142 jobs</text>
            <text x="140" y="55" textAnchor="middle" fill="#FFBF69" fontSize="9.5" fontWeight="700" className="sd-diagram__label">ACCOUNTS</text>
            <text x="140" y="70" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700" className="sd-diagram__label">118 billed</text>
            {/* Snapped cable between boxes */}
            <path d="M 83 58 L 91 53 L 96 63 L 105 58" fill="none" stroke="#FF9F1C" strokeWidth="1.8" strokeLinecap="round" />
          </SketchUiCard>

          <SketchStickyNote
            uid={uid}
            x={18}
            y={156}
            w={116}
            h={66}
            rotate={5}
            tone="gold"
            line1="Ask Alex why"
            line2="numbers differ?"
          />

          <SketchAlertPill
            uid={uid}
            x={382}
            y={182}
            w={144}
            rotate={-3}
            tone="amber"
            text="Stuck in email"
          />

          <SketchArrow
            uid={uid}
            d="M 148 144 Q 178 164 196 174"
            tipPoints="188 176 197 174 192 166"
            color="#FFBF69"
            dashed
          />
          <SketchArrow
            uid={uid}
            d="M 358 144 Q 332 172 314 186"
            tipPoints="318 178 313 187 323 186"
            color="#2EC4B6"
          />
        </g>
      )}
    </EditorialIllustrationCanvas>
  );
}

/**
 * Service 04 — Business Automation
 * Editorial scene: A tired business operator late at their glowing desk,
 * tangled inside an endless manual loop of copying details across Inbox, Sheet,
 * CRM, and Billing while unread enquiries cool down.
 */
export function AutomationEditorialScene() {
  return (
    <EditorialIllustrationCanvas
      label="Editorial sketch illustration of a tired business owner caught inside an endless manual copy-paste loop across disconnected apps while unread leads wait"
      mood="amber"
    >
      {(uid) => (
        <g className="sd-editorial-scene">
          {/* Glowing evening desk lamp (ambient amber triangle behind desk) */}
          <path
            d="M 104 182 L 42 332 L 182 332 Z"
            fill="rgba(255, 191, 105, 0.06)"
          />

          {/* Open desk surface & crosshatch ground */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 48 340 Q 250 335 452 340"
              fill="none"
              stroke="rgba(237, 230, 216, 0.36)"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            <ellipse cx="250" cy="340" rx="154" ry="10" fill={`url(#${uid}-hatch-cream)`} />
          </g>

          {/* Desk Lamp sketch left */}
          <g transform="translate(76, 174)" filter={`url(#${uid}-soft-ink)`}>
            <path d="M 14 164 L 54 164 L 46 156 L 22 156 Z" fill="#232B38" stroke="#EDE6D8" strokeWidth="1.5" />
            <path d="M 34 156 L 16 96 L 34 22" fill="none" stroke="#EDE6D8" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M 24 14 L 52 24 L 44 46 L 12 32 Z" fill="#FF9F1C" stroke="#14171D" strokeWidth="1.6" strokeLinejoin="round" />
          </g>

          {/* Tangled mouse / workflow cord spiraling from character into loops */}
          <g filter={`url(#${uid}-ink)`}>
            <path
              d="M 294 318 C 328 318 358 300 352 276 C 346 254 314 268 322 288 C 330 306 382 308 408 282"
              fill="none"
              stroke="#2EC4B6"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>

          {/* HUMAN CHARACTER: Weary operator leaning head in hand over mouse/manual sheet */}
          <g className="sd-editorial-character" filter={`url(#${uid}-soft-ink)`}>
            {/* Cardigan / Cozy Charcoal Studio Jacket with Aqua Scarf/Collar */}
            <path
              d="M 164 338 C 168 272 184 224 220 218 C 254 214 280 248 282 338 Z"
              fill="#222A37"
              stroke="#EDE6D8"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            <path
              d="M 200 220 Q 222 246 244 220"
              fill="#CBF3F0"
              stroke="#14171D"
              strokeWidth="1.6"
            />
            <path
              d="M 176 338 C 178 292 188 256 212 240 L 210 338 Z"
              fill={`url(#${uid}-hatch-amber)`}
            />

            {/* Forearm propping tired temple */}
            <path
              d="M 184 252 C 166 280 166 306 184 314 L 200 264"
              fill="#1E2531"
              stroke="#EDE6D8"
              strokeWidth="1.8"
              strokeLinejoin="round"
            />
            {/* Resting right arm operating mouse manually */}
            <path
              d="M 262 246 C 280 274 282 302 270 318 L 288 318"
              fill="none"
              stroke="#222A37"
              strokeWidth="16"
              strokeLinecap="round"
            />
            <path
              d="M 262 246 C 280 274 282 302 270 318"
              fill="none"
              stroke="#EDE6D8"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
            {/* Mouse on desk */}
            <ellipse cx="288" cy="316" rx="12" ry="7" fill="#F4EFE6" stroke="#14171D" strokeWidth="1.5" />

            {/* Neck & Weary Tilted Head */}
            <path
              d="M 212 192 L 211 220 Q 222 227 233 219 L 231 192 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.7"
            />
            <path
              d="M 196 158 C 197 135 214 125 234 129 C 251 134 252 158 245 177 C 238 193 216 197 204 186 C 197 179 195 168 196 158 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.9"
            />
            {/* Soft swept hair */}
            <path
              d="M 193 158 C 192 132 212 117 236 123 C 250 127 256 144 251 158 C 239 141 215 140 193 158 Z"
              fill="#141922"
              stroke="#EDE6D8"
              strokeWidth="1.6"
            />
            {/* Hand resting on cheek */}
            <path
              d="M 194 176 C 188 166 196 160 202 167 C 207 174 205 186 197 186 C 192 186 193 181 194 176 Z"
              fill="#F4EFE6"
              stroke="#14171D"
              strokeWidth="1.5"
            />
            {/* Tired heavy-lidded eyes + flat tired mouth */}
            <path d="M 215 156 Q 221 159 226 156" fill="none" stroke="#14171D" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 232 156 Q 237 159 242 156" fill="none" stroke="#14171D" strokeWidth="1.6" strokeLinecap="round" />
            <path d="M 218 175 L 231 174" fill="none" stroke="#14171D" strokeWidth="1.5" strokeLinecap="round" />
          </g>

          {/* Hourglass / Copy-Paste spiral motif above operator */}
          <g transform="translate(216, 86)" filter={`url(#${uid}-ink)`}>
            <path
              d="M 6 0 C 20 -6 32 4 22 14 C 12 24 -4 14 6 0 Z"
              fill="none"
              stroke="#FFBF69"
              strokeWidth="1.8"
              strokeDasharray="4 3"
            />
          </g>

          {/* FLOATING LAYER 3: 4-App Copy-Paste Loop, Unread Envelopes, Sticky Note & Silent Failure */}
          <SketchUiCard
            uid={uid}
            x={26}
            y={38}
            w={164}
            h={88}
            rotate={-3}
            accent="teal"
            tag="MANUAL LOOP"
          >
            <text x="14" y="46" fill="#CBF3F0" fontSize="9.8" fontWeight="700" className="sd-diagram__label">
              Email -&gt; Sheet -&gt; CRM
            </text>
            <text x="14" y="64" fill="rgba(237, 230, 216, 0.72)" fontSize="9.2" className="sd-diagram__sub">
              Re-typing same client
            </text>
            <text x="14" y="78" fill="#FFBF69" fontSize="9" fontWeight="600" className="sd-diagram__sub">
              4x every single lead
            </text>
          </SketchUiCard>

          <SketchStickyNote
            uid={uid}
            x={354}
            y={38}
            w={136}
            h={74}
            rotate={5}
            tone="aqua"
            line1="Sent deposit link"
            line2="or forgot again?"
          />

          <SketchAlertPill
            uid={uid}
            x={376}
            y={144}
            w={150}
            rotate={-2}
            tone="amber"
            text="14 leads unread"
          />

          <SketchUiCard
            uid={uid}
            x={362}
            y={202}
            w={168}
            h={78}
            rotate={2}
            accent="amber"
            tag="SYNC"
          >
            <text x="14" y="46" fill="#FF9F1C" fontSize="10" fontWeight="700" className="sd-diagram__label">
              Silent webhook drop
            </text>
            <text x="14" y="64" fill="rgba(237, 230, 216, 0.65)" fontSize="9" className="sd-diagram__sub">
              Orders stalled — zero alert
            </text>
          </SketchUiCard>

          <SketchArrow
            uid={uid}
            d="M 192 86 Q 272 64 344 76"
            tipPoints="336 71 345 76 335 81"
            color="#2EC4B6"
            dashed
          />
          <SketchArrow
            uid={uid}
            d="M 368 164 Q 320 186 276 206"
            tipPoints="284 208 275 207 281 199"
            color="#FF9F1C"
            dashed
          />
        </g>
      )}
    </EditorialIllustrationCanvas>
  );
}
