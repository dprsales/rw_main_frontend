import { useMemo, useState } from 'react'
import { HH_MAP } from '../../data/happening-hyderabad-content'

const STATE_FILL =
  'M24 490L32 489L32 486L42 487L43 484L49 483L49 479L45 476L49 476L55 473L53 470L56 466L51 467L49 463L56 460L56 457L50 456L52 447L56 447L54 441L53 430L56 429L57 419L60 417L55 403L47 401L41 397L42 392L46 390L43 388L49 386L54 381L51 379L54 374L53 368L57 368L58 370L63 369L65 364L62 362L61 360L65 358L70 360L70 357L75 358L75 354L79 354L81 350L80 353L85 354L85 349L73 346L72 342L67 344L64 341L61 345L59 342L52 339L53 324L66 320L69 317L69 315L61 312L63 306L67 307L70 300L73 300L71 296L76 296L76 289L78 288L80 290L81 287L80 283L77 284L74 281L72 282L66 276L73 271L73 262L68 257L71 254L69 250L74 245L67 244L69 240L63 237L63 233L67 231L67 227L63 223L71 223L66 220L69 220L70 217L74 218L74 216L71 215L73 209L79 208L81 211L92 208L93 203L91 193L95 188L99 191L106 174L119 172L121 170L114 166L112 161L106 160L108 155L103 155L103 151L96 151L95 140L100 141L102 134L107 136L105 130L108 124L107 122L110 114L115 112L109 110L109 107L120 102L133 112L132 114L135 116L138 114L147 117L151 116L153 105L151 103L153 95L151 92L154 93L164 86L168 86L167 75L164 73L168 71L169 66L166 61L163 58L165 55L169 55L174 52L176 42L176 40L172 38L173 35L166 32L169 25L172 24L173 29L179 29L181 35L186 38L191 38L194 41L197 37L202 37L221 41L224 44L227 42L233 43L236 46L241 45L243 59L247 60L249 58L256 59L256 67L259 69L254 74L260 72L262 75L269 74L275 76L288 86L292 85L290 81L295 76L296 65L304 67L305 71L312 70L317 76L321 75L326 80L332 78L332 75L335 73L337 77L343 79L347 70L358 69L363 66L373 70L379 79L386 81L390 85L395 96L392 103L393 107L387 117L390 125L380 131L378 135L380 142L389 143L392 166L386 172L392 178L400 179L405 185L413 191L420 188L424 191L426 188L435 186L444 203L448 201L450 203L459 198L467 200L470 204L484 213L486 219L493 224L492 226L497 227L495 230L499 241L505 248L497 253L497 259L506 260L509 257L509 251L515 252L515 254L513 256L515 264L521 264L530 259L526 271L532 294L534 310L539 313L544 310L547 314L540 319L531 317L529 313L517 319L517 326L520 327L521 332L514 333L513 337L528 337L535 348L546 350L550 347L552 352L554 353L553 355L556 356L556 358L560 360L560 358L575 363L576 366L570 375L558 375L556 387L540 388L537 393L522 388L522 397L516 397L515 402L516 409L512 413L497 408L486 409L488 404L476 398L467 402L466 409L460 414L457 413L454 406L450 408L452 416L447 422L464 428L465 424L468 425L470 423L479 429L474 441L480 446L475 450L460 446L460 443L450 437L449 438L453 439L449 443L448 438L441 435L440 425L437 419L426 417L424 413L416 420L411 420L410 423L405 422L403 430L400 430L398 436L404 438L404 441L407 443L405 453L397 459L391 467L385 468L381 459L377 458L373 460L368 455L363 456L360 460L354 459L348 464L343 463L336 468L323 470L319 475L297 477L292 486L294 491L291 493L291 505L294 508L292 522L284 525L279 522L264 521L260 525L250 529L252 540L247 542L245 534L240 534L240 544L234 550L227 552L219 549L215 543L211 542L202 548L182 543L171 548L170 552L163 550L161 562L152 566L151 573L146 573L145 576L139 575L132 566L128 572L112 566L101 570L90 568L81 569L75 565L61 563L62 552L59 548L61 539L58 537L58 531L60 523L58 519L60 516L65 517L68 513L73 514L72 507L58 501L49 504L31 498L24 490Z'

export default function HhMap() {
  const [active, setActive] = useState(0)
  const zone = HH_MAP.zones[active]
  const count = String(zone.areas.length).padStart(2, '0')

  const dots = useMemo(
    () =>
      HH_MAP.zones.flatMap((z, zoneIndex) =>
        z.pts.map(([x, y]) => ({
          x,
          y,
          on: zoneIndex === active,
        })),
      ),
    [active],
  )

  return (
    <section id="map" className="rw-hh-section">
      <div className="rw-hh-shell">
        <div className="rw-hh-map">
          <div className="rw-hh-map-copy">
            <div>
              <p className="rw-hh-kicker">{HH_MAP.kicker}</p>
              <h2 className="rw-hh-display">
                {HH_MAP.heading} <em>{HH_MAP.headingAccent}</em>
              </h2>
              <p className="rw-hh-lede rw-hh-map-lede">{HH_MAP.lede}</p>
            </div>

            <div className="rw-hh-map-zones" role="group" aria-label="City zones">
              {HH_MAP.zones.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  className={index === active ? 'rw-hh-map-zone is-on' : 'rw-hh-map-zone'}
                  aria-pressed={index === active}
                  onClick={() => setActive(index)}
                >
                  {item.name}
                </button>
              ))}
            </div>

            <div className="rw-hh-map-detail">
              <div className="rw-hh-map-count">
                <span>{count}</span>
                <p>{zone.note}</p>
              </div>
              <div className="rw-hh-map-areas">
                {zone.areas.map((area) => (
                  <span key={area} className="rw-hh-chip">
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="rw-hh-map-visual">
            <div className="rw-hh-map-stage">
              <svg
                role="img"
                aria-label="Map of Telangana with a radar centred on Hyderabad showing the zones we cover"
                viewBox="0 0 600 600"
              >
                <path
                  d={STATE_FILL}
                  fill="rgba(204,170,97,.05)"
                  stroke="rgba(204,170,97,.55)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                <text
                  x="430"
                  y="120"
                  fill="rgba(204,170,97,.5)"
                  fontSize="13"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="5"
                >
                  TELANGANA
                </text>
                <circle
                  cx="191.3"
                  cy="366.3"
                  r="160"
                  fill="rgba(4,4,4,.72)"
                  stroke="rgba(204,170,97,.6)"
                  strokeWidth="1.2"
                />
                <circle cx="191.3" cy="366.3" r="50" fill="none" stroke="rgba(204,170,97,.22)" strokeWidth="1" />
                <circle cx="191.3" cy="366.3" r="100" fill="none" stroke="rgba(204,170,97,.22)" strokeWidth="1" />
                <circle cx="191.3" cy="366.3" r="150" fill="none" stroke="rgba(204,170,97,.22)" strokeWidth="1" />
                <path d="M31.3 366.3H351.3M191.3 206.3V526.3" stroke="rgba(204,170,97,.18)" strokeWidth="1" />
                <circle
                  cx="191.3"
                  cy="366.3"
                  r="81"
                  fill="none"
                  stroke="rgba(230,211,163,.45)"
                  strokeWidth="1.4"
                  strokeDasharray="3 5"
                />
                <path
                  d="M108.5 372.4 L145.0 368.3 L173.3 370.3 L193.6 372.4 L222.0 366.3 L266.6 364.2"
                  fill="none"
                  stroke="rgba(120,170,200,.55)"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="189.6" cy="350.1" r="5" fill="rgba(120,170,200,.45)" />
                <text
                  x="191.3"
                  y="463.3"
                  fill="rgba(230,211,163,.6)"
                  fontSize="9"
                  fontFamily="Inter, sans-serif"
                  letterSpacing="2"
                  textAnchor="middle"
                >
                  ORR
                </text>
                {dots.map((dot) => (
                  <g key={`${dot.x}-${dot.y}`}>
                    {dot.on ? (
                      <circle cx={dot.x} cy={dot.y} r="12" fill="rgba(204,170,97,.25)" className="rw-hh-map-ping" />
                    ) : null}
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r={dot.on ? 5 : 3}
                      fill={dot.on ? '#E6D3A3' : 'rgba(204,170,97,.45)'}
                    />
                  </g>
                ))}
                <text
                  x={zone.lab[0]}
                  y={zone.lab[1]}
                  fill="#F2E6C8"
                  fontSize="12"
                  fontFamily="Inter, sans-serif"
                  fontWeight="600"
                  textAnchor="middle"
                >
                  {zone.name}
                </text>
                <circle cx="191.3" cy="366.3" r="4" fill="#CCAA61" />
                <text
                  x="191.3"
                  y="551.3"
                  fill="#CCAA61"
                  fontSize="12"
                  fontFamily="Space Grotesk, sans-serif"
                  fontWeight="600"
                  letterSpacing="4"
                  textAnchor="middle"
                >
                  HYDERABAD
                </text>
              </svg>
              <div className="rw-hh-map-sweep" aria-hidden />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
