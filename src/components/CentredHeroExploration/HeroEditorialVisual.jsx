/**
 * Editorial hero vector illustration ("The Systems Architect"):
 * An oversized human figure assembling an interlocked geometric structure
 * around a Scalarow-orange core node, representing web/software building,
 * connected systems, and digital growth.
 */
export default function HeroEditorialVisual() {
  return (
    <svg
      className="hero-editorial-svg"
      viewBox="0 0 640 620"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      {/* Subtle grounded floor shadow */}
      <ellipse cx="322" cy="596" rx="268" ry="10" fill="#15171A" opacity="0.08" />

      {/* Connected system orbital / workflow hairlines */}
      <path
        d="M96 520 C56 410, 86 270, 178 194 C216 162, 258 152, 296 160"
        stroke="#2EC4B6"
        strokeWidth="1.75"
        strokeLinecap="round"
        opacity="0.55"
      />
      <path
        d="M254 556 C318 498, 336 376, 304 252"
        stroke="#15171A"
        strokeWidth="1.35"
        strokeDasharray="4 6"
        strokeLinecap="round"
        opacity="0.22"
      />

      {/* =====================================================================
          INTERLOCKED GEOMETRIC SCULPTURE (touching, balanced from y=594 up)
         ===================================================================== */}
      {/* Base tier resting on y=594 */}
      <polygon points="58,594 176,594 126,506" fill="#15171A" />
      <circle cx="94" cy="480" r="32" fill="#EAE4D7" />
      <polygon points="154,594 274,594 188,452" fill="#2EC4B6" />
      <circle cx="258" cy="564" r="30" fill="#CBF3F0" />

      {/* Second tier: angled warm amber parallelogram balanced on base */}
      <polygon points="184,458 242,424 282,534 224,568" fill="#FFBF69" />

      {/* Third tier: editorial interface diamond balanced cleanly on amber + cream */}
      <polygon
        points="160,262 240,342 160,422 80,342"
        fill="#F2EEE4"
        stroke="#15171A"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />
      {/* Abstract UI/system structure lines inside the diamond */}
      <rect x="132" y="326" width="56" height="7" rx="3.5" fill="#2EC4B6" />
      <rect x="132" y="341" width="38" height="6" rx="3" fill="#15171A" opacity="0.24" />
      <circle cx="180" cy="344" r="4" fill="#FF9F1C" />

      {/* Right counterweight wedge + deep teal sphere interlocking with diamond */}
      <polygon points="212,334 304,300 282,406" fill="#15171A" />
      <circle cx="242" cy="402" r="24" fill="#0B6E65" />

      {/* Fourth tier: tilted aqua square resting directly on upper edge of diamond */}
      <polygon points="164,198 238,172 264,246 190,272" fill="#CBF3F0" />

      {/* Fifth tier: dark architectural roof/bridge resting on aqua square */}
      <polygon points="124,158 228,110 256,142 152,190" fill="#15171A" />
      <circle cx="232" cy="148" r="22" fill="#0E1116" />

      {/* Crisp connection node markers */}
      <circle cx="178" cy="194" r="5" fill="#2EC4B6" />
      <circle cx="294" cy="306" r="4.5" fill="#15171A" opacity="0.4" />

      {/* =====================================================================
          FOCAL SCALAROW-ORANGE CORE ORB (positioned at the top junction)
         ===================================================================== */}
      <circle
        className="hero-editorial-orb-halo"
        cx="296"
        cy="176"
        r="46"
        fill="#FF9F1C"
        opacity="0.16"
      />
      <circle cx="296" cy="176" r="31" fill="#FF9F1C" />
      <path
        d="M276 164 C282 152, 298 148, 310 155"
        stroke="#FFDFAA"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.7"
      />

      {/* =====================================================================
          OVERSIZED EDITORIAL HUMAN CHARACTER (facing left, sculpted shapes)
         ===================================================================== */}
      {/* Far arm reaching smoothly up-left behind the orange core */}
      <path
        d="M412 246 C380 232 352 214 328 190 L316 204 C342 232 372 252 404 268 Z"
        fill="#08544D"
      />
      {/* Far hand fingers cradling left-back of orb */}
      <path
        d="M327 188 C320 182 311 186 312 195 C313 202 321 206 328 202 Z"
        fill="#B66B44"
      />

      {/* Trousers & grounded silhouette (y: 392..594) */}
      {/* Back/left leg */}
      <path d="M412 396 L462 396 L444 580 L410 580 Z" fill="#1A1E24" />
      {/* Front/right leg */}
      <path d="M460 396 L520 396 L516 580 L474 580 Z" fill="#0E1116" />

      {/* Minimalist shoes with clean cream sole */}
      <path d="M386 594 C386 580 400 574 416 574 L446 574 L446 594 Z" fill="#0E1116" />
      <rect x="386" y="590" width="60" height="4" rx="2" fill="#FAFAF8" />

      <path d="M454 594 C454 580 468 574 484 574 L518 574 L518 594 Z" fill="#0E1116" />
      <rect x="454" y="590" width="64" height="4" rx="2" fill="#FAFAF8" />

      {/* Tailored oversized deep-teal sweater / coat */}
      <path
        d="M398 242 C414 214 504 214 532 248 C554 276 548 368 530 418 L404 418 C392 362 386 280 398 242 Z"
        fill="#0B6E65"
      />
      {/* Tonal architectural panel fold on front of coat */}
      <path
        d="M442 222 C432 282 434 358 446 418 L404 418 C392 362 386 280 398 242 C406 226 424 220 442 222 Z"
        fill="#13857A"
        opacity="0.48"
      />
      {/* Subtle turtleneck collar */}
      <path
        d="M432 212 C448 206 476 206 492 214 L496 232 C474 238 444 238 428 230 Z"
        fill="#08544D"
      />

      {/* Neck */}
      <path d="M440 176 L478 176 L482 222 C464 226 448 224 438 218 Z" fill="#BA6E46" />
      {/* Chin shadow */}
      <path d="M440 186 C452 196 466 196 478 188 L478 200 C464 206 450 204 440 194 Z" fill="#985332" opacity="0.45" />

      {/* Head in confident left-facing profile */}
      <path
        d="M416 146 C416 114 444 96 474 100 C504 104 520 130 514 160 C508 184 484 198 456 196 C432 194 416 174 416 146 Z"
        fill="#C87A50"
      />
      {/* Clean geometric nose profile */}
      <path d="M417 146 L405 160 L418 164 Z" fill="#C87A50" />
      {/* Warm subtle smile */}
      <path
        d="M423 172 C430 178 440 178 446 173"
        stroke="#8B4826"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Sculpted dark obsidian hair (layered waves, crisp silhouette) */}
      <path
        d="M416 138 C412 110 432 86 464 86 C492 86 516 102 522 128 C528 148 522 174 504 186 C496 190 486 188 484 176 C484 162 480 148 468 144 C454 140 434 142 416 138 Z"
        fill="#15171A"
      />
      {/* Ear */}
      <circle cx="476" cy="156" r="8.5" fill="#BC6F46" />

      {/* Minimalist editorial glasses (clean temple + thin frame) */}
      <rect
        x="412"
        y="142"
        width="18"
        height="14"
        rx="4"
        stroke="#FAFAF8"
        strokeWidth="2.5"
        fill="#FAFAF8"
        fillOpacity="0.14"
      />
      <line x1="430" y1="148" x2="474" y2="146" stroke="#FAFAF8" strokeWidth="2.5" strokeLinecap="round" />

      {/* Near/front arm: sculpted tapered sleeve with natural bend reaching the orange core */}
      <path
        d="M500 264 C506 314 484 348 442 336 C400 324 366 276 326 218 L346 200 C382 246 410 284 442 292 C464 298 466 278 462 254 C460 242 496 244 500 264 Z"
        fill="#0D7E73"
      />
      {/* Clean aqua cuff */}
      <path
        d="M324 220 L348 198 L356 208 L332 230 Z"
        fill="#CBF3F0"
      />
      {/* Expressive hand cradling the orange core */}
      <path
        d="M326 218 C312 206 312 192 322 188 C330 185 338 192 344 202 Z"
        fill="#C87A50"
      />
    </svg>
  );
}
