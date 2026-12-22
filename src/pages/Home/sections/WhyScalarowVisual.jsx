/**
 * Editorial illustration for the "Why Scalarow?" section ("Building with Clarity"):
 * Crafted in the same flat geometric visual family as HeroEditorialVisual.
 * A calm, composed figure places the final orange focal block onto a neatly
 * arranged tower of geometric forms representing structured, clear solutions.
 *
 * Brand palette (flat, no gradients, no heavy outlines):
 * - Orange:     #F2A444
 * - Teal:       #5FC2B7
 * - Dark teal:  #2F7168
 * - Near-black: #14161A
 * - Cream:      #EDE8DD
 * - Light mint: #CFEFEA
 */
export default function WhyScalarowVisual() {
  return (
    <svg
      className="why-u__visual-svg"
      viewBox="0 0 420 520"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Grounded flat floor shadow (softened & narrowed to hug feet + base slab) */}
      <ellipse cx="242" cy="494" rx="148" ry="6" fill="#14161A" opacity="0.08" />

      {/* Subtle architectural orbital guide arc linking base to focal piece */}
      <path
        d="M372 444 C404 372, 404 268, 356 184 C344 164, 332 154, 318 148"
        stroke="#CFEFEA"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.82"
      />
      <circle cx="389" cy="316" r="4" fill="#CFEFEA" />

      {/* Subtle vertical alignment guide beneath the final piece */}
      <line
        x1="306"
        y1="184"
        x2="306"
        y2="205"
        stroke="#14161A"
        strokeWidth="1.75"
        strokeDasharray="4 4"
        strokeLinecap="round"
        opacity="0.58"
      />

      {/* =====================================================================
          NEATLY ARRANGED GEOMETRIC STRUCTURE (grounded at y=492, axis cx=306)
         ===================================================================== */}
      {/* Tier 1: Solid near-black foundation slab */}
      <rect x="224" y="446" width="164" height="46" rx="8" fill="#14161A" />
      <rect x="242" y="463" width="12" height="12" rx="3" fill="#5FC2B7" />
      <rect x="264" y="466" width="76" height="6" rx="3" fill="#EDE8DD" opacity="0.6" />
      <circle cx="364" cy="469" r="4" fill="#F2A444" />

      {/* Tier 2: Cream square + solid interlocking dark teal block with crisp triangle accent */}
      <rect x="232" y="370" width="76" height="76" rx="10" fill="#EDE8DD" />
      <circle cx="270" cy="408" r="16" fill="#2F7168" />
      <rect x="314" y="370" width="66" height="76" rx="10" fill="#2F7168" />
      <polygon points="314,446 380,446 347,390" fill="#14161A" opacity="0.88" />

      {/* Tier 3: Light mint horizontal platform with abstract clarity lines */}
      <rect x="236" y="314" width="140" height="56" rx="10" fill="#CFEFEA" />
      <rect x="256" y="332" width="54" height="7" rx="3.5" fill="#2F7168" />
      <rect x="256" y="346" width="76" height="6" rx="3" fill="#14161A" opacity="0.22" />
      <circle cx="350" cy="336" r="5" fill="#F2A444" />

      {/* Tier 4: Teal resolved block with crisp cream checkmark emblem */}
      <rect x="254" y="242" width="104" height="72" rx="10" fill="#5FC2B7" />
      <circle cx="306" cy="278" r="19" fill="#14161A" />
      <path
        d="M297.5 278.5 L303.5 284.5 L315.5 271.5"
        stroke="#EDE8DD"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tier 5: Near-black plinth / seat waiting for the final focal block */}
      <rect x="270" y="206" width="72" height="36" rx="8" fill="#14161A" />
      <rect x="288" y="206" width="36" height="3.5" rx="1.75" fill="#EDE8DD" opacity="0.52" />

      {/* =====================================================================
          CALM, CONFIDENT HUMAN FIGURE (facing right, matching hero proportions)
         ===================================================================== */}
      {/* Back/far arm calmly steadying the teal checkmark block */}
      <path
        d="M170 226 C198 242 224 256 248 262 L244 278 C216 270 188 256 160 238 Z"
        fill="#245A52"
      />
      <path
        d="M244 260 C252 258 258 263 257 271 C256 278 248 281 241 278 Z"
        fill="#B66B44"
      />

      {/* Grounded trousers (near-black, matching hero silhouette) */}
      <path d="M100 338 L142 338 L138 480 L102 480 Z" fill="#14161A" />
      <path d="M140 338 L184 338 L194 480 L158 480 Z" fill="#1A1E24" />

      {/* Minimalist shoes with cream soles */}
      <path d="M98 492 C98 480 109 475 123 475 L154 475 L154 492 Z" fill="#14161A" />
      <rect x="98" y="488" width="56" height="4" rx="2" fill="#EDE8DD" />

      <path d="M156 492 C156 480 168 475 182 475 L212 475 L212 492 Z" fill="#14161A" />
      <rect x="156" y="488" width="56" height="4" rx="2" fill="#EDE8DD" />

      {/* Tailored oversized dark-teal coat / sweater */}
      <path
        d="M84 214 C104 190 172 190 186 218 C198 250 194 316 184 354 L88 354 C74 316 70 248 84 214 Z"
        fill="#2F7168"
      />
      {/* Tonal architectural panel fold on front of coat */}
      <path
        d="M148 196 C158 244 156 306 146 354 L184 354 C194 316 198 250 186 218 C178 204 164 198 148 196 Z"
        fill="#5FC2B7"
        opacity="0.18"
      />
      {/* Subtle turtleneck collar */}
      <path
        d="M114 190 C128 184 150 184 164 192 L166 206 C148 212 126 212 110 205 Z"
        fill="#14161A"
        opacity="0.22"
      />

      {/* Neck */}
      <path d="M122 158 L152 158 L156 196 C142 200 128 198 120 192 Z" fill="#BA6E46" />
      {/* Chin shadow */}
      <path
        d="M122 168 C132 176 144 176 154 169 L154 179 C142 184 130 183 122 174 Z"
        fill="#985332"
        opacity="0.42"
      />

      {/* Head in calm right-facing profile (matching HeroEditorialVisual geometry) */}
      <path
        d="M174 136 C174 110 152 96 128 100 C104 103 91 124 96 148 C100 168 120 179 142 177 C161 175 174 160 174 136 Z"
        fill="#C87A50"
      />
      {/* Clean geometric nose profile */}
      <path d="M173 136 L183 148 L172 151 Z" fill="#C87A50" />
      {/* Calm, composed subtle smile */}
      <path
        d="M168 158 C162 162.5 154 162.5 149 159"
        stroke="#8B4826"
        strokeWidth="2.25"
        strokeLinecap="round"
      />

      {/* Sculpted near-black hair (layered silhouette matching hero) */}
      <path
        d="M174 130 C177 107 161 88 136 88 C114 88 94 101 90 122 C85 138 90 159 104 169 C110 172 119 170 120 161 C120 149 124 138 133 135 C144 132 160 133 174 130 Z"
        fill="#14161A"
      />
      {/* Ear */}
      <circle cx="126" cy="145" r="7" fill="#BC6F46" />

      {/* Minimalist signature glasses matching hero character */}
      <rect
        x="159"
        y="133"
        width="14.5"
        height="11.5"
        rx="3.5"
        stroke="#EDE8DD"
        strokeWidth="2.25"
        fill="#EDE8DD"
        fillOpacity="0.14"
      />
      <line
        x1="159"
        y1="138"
        x2="127"
        y2="136.5"
        stroke="#EDE8DD"
        strokeWidth="2.25"
        strokeLinecap="round"
      />

      {/* Near/front arm reaching forward to place the final orange focal block */}
      <path
        d="M96 232 C92 272 114 294 150 282 C186 270 218 232 256 176 L242 162 C206 208 180 236 150 246 C132 252 128 236 130 218 C132 208 100 214 96 232 Z"
        fill="#5FC2B7"
      />
      {/* Subtle tonal depth fold along inner sleeve */}
      <path
        d="M96 232 C92 272 114 294 150 282 C186 270 218 232 256 176 L249 169 C214 220 183 256 150 268 C118 279 102 261 104 228 Z"
        fill="#2F7168"
        opacity="0.32"
      />
      {/* Light mint cuff */}
      <path d="M240 160 L258 178 L250 186 L232 168 Z" fill="#CFEFEA" />
      {/* Composed hand placing the final piece */}
      <path
        d="M254 176 C268 168 281 158 281 148 C280 140 270 139 260 147 L244 162 Z"
        fill="#C87A50"
      />

      {/* =====================================================================
          FINAL FOCAL PIECE — Orange diamond framed in near-black for crisp
          figure-ground contrast against the warm orange section background
         ===================================================================== */}
      <g data-wcu-final-piece>
        <circle cx="306" cy="148" r="32" fill="#14161A" />
        <rect
          x="290"
          y="132"
          width="32"
          height="32"
          rx="6"
          transform="rotate(45 306 148)"
          fill="#F2A444"
        />
        <circle cx="306" cy="148" r="5" fill="#EDE8DD" />
      </g>
    </svg>
  );
}
