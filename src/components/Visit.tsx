import { ArrowUpRight, Clock3, MapPin, Navigation, Phone } from "lucide-react";
import { CONTACT } from "../data";
import { Button, Reveal, SectionLabel } from "./ui";

const HOURS = [
  { day: "Monday", time: "6:30 AM – 8:30 PM" },
  { day: "Tuesday", time: "6:30 AM – 8:30 PM" },
  { day: "Wednesday", time: "6:30 AM – 8:30 PM" },
  { day: "Thursday", time: "6:30 AM – 8:30 PM" },
  { day: "Friday", time: "6:30 AM – 8:30 PM" },
  { day: "Saturday", time: "6:30 AM – 8:30 PM" },
  { day: "Sunday", time: "By appointment" },
];

export default function Visit() {
  const todayIndex = new Date().getDay();
  const today = todayIndex === 0 ? "Sunday" : HOURS[todayIndex - 1].day;

  return (
    <section
      id="visit"
      className="relative overflow-hidden border-y border-forest-900/10 bg-cream-100 py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-[38rem]">
            <SectionLabel>Visit us</SectionLabel>
            <h2 className="display mt-5 text-[36px] text-forest-950 sm:text-[46px] lg:text-[52px]">
              Come and see the room
              <br className="hidden sm:block" /> for yourself.
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="max-w-sm text-[13.5px] leading-[1.75] text-ink-soft md:text-right">
              We are in the AIWC Building on Broadway Line, Perumbavoor — easy to
              reach from the town centre. Appointments are recommended so a tutor
              can sit with you.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[1.12fr_0.88fr]">
          {/* Map illustration */}
          <Reveal className="relative overflow-hidden rounded-2xl border border-forest-900/12 bg-cream-200">
            <div className="relative h-[310px] sm:h-[380px]">
              <svg
                viewBox="0 0 700 440"
                className="h-full w-full"
                role="img"
                aria-label="Stylised map showing Delta Academy in the AIWC Building on Broadway Line, Kaduval Canal Road, Perumbavoor"
                preserveAspectRatio="xMidYMid slice"
              >
                <rect width="700" height="440" fill="#eae1ce" />
                {/* green blocks */}
                {[
                  [20, 40, 170, 110],
                  [210, 30, 90, 80],
                  [470, 20, 200, 100],
                  [560, 150, 140, 90],
                  [30, 270, 150, 150],
                  [210, 330, 150, 100],
                  [480, 300, 190, 120],
                ].map(([x, y, w, h], i) => (
                  <rect
                    key={i}
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    rx="8"
                    fill="#e0d8c2"
                    stroke="#d3c8ad"
                    strokeWidth="1"
                  />
                ))}
                {/* canal */}
                <path
                  d="M700 60 C 560 100, 520 210, 380 250 C 260 285, 210 360, 60 420"
                  fill="none"
                  stroke="#b8d2c3"
                  strokeWidth="30"
                  strokeLinecap="round"
                  opacity="0.85"
                />
                <path
                  d="M700 60 C 560 100, 520 210, 380 250 C 260 285, 210 360, 60 420"
                  fill="none"
                  stroke="#a5c6b3"
                  strokeWidth="2"
                  strokeDasharray="6 8"
                  opacity="0.7"
                />
                {/* roads */}
                <g strokeLinecap="round" fill="none">
                  <path d="M0 170 L700 260" stroke="#fbf7ec" strokeWidth="30" />
                  <path d="M0 170 L700 260" stroke="#ddd3bd" strokeWidth="1" />
                  <path d="M250 0 L330 440" stroke="#fbf7ec" strokeWidth="24" />
                  <path d="M250 0 L330 440" stroke="#ddd3bd" strokeWidth="1" />
                  <path d="M0 360 L700 400" stroke="#fbf7ec" strokeWidth="18" />
                  <path d="M520 0 L470 440" stroke="#fbf7ec" strokeWidth="16" />
                  <path d="M20 0 L110 440" stroke="#f8f3e8" strokeWidth="12" />
                </g>
                {/* labels */}
                <text x="46" y="196" fill="#877a5f" fontSize="10" fontWeight="700" letterSpacing="1.5" transform="rotate(7 46 196)">
                  BROADWAY LINE
                </text>
                <text x="345" y="40" fill="#877a5f" fontSize="10" fontWeight="700" letterSpacing="1.5" transform="rotate(84 345 40)">
                  KADUVAL CANAL RD
                </text>
                <text x="450" y="425" fill="#a49a83" fontSize="10" fontWeight="600" letterSpacing="1.2">
                  PERUMBAVOOR TOWN
                </text>
                <text x="540" y="115" fill="#8aa899" fontSize="10" fontStyle="italic">
                  Kaduval Canal
                </text>

                {/* park & additional streets */}
                <rect x="352" y="392" width="112" height="62" rx="6" fill="#cddfd2" stroke="#bcd2c2" />
                <rect x="24" y="212" width="66" height="46" rx="5" fill="#d8dcc7" stroke="#c9cfb6" />
                <g strokeLinecap="round" fill="none">
                  <path d="M0 300 C 140 296, 300 316, 700 348" stroke="#f8f3e8" strokeWidth="13" />
                  <path d="M0 300 C 140 296, 300 316, 700 348" stroke="#e3dac6" strokeWidth="0.8" />
                  <path d="M410 260 L 560 440" stroke="#f8f3e8" strokeWidth="10" />
                </g>
                {[
                  [60, 230],
                  [96, 250],
                  [130, 60],
                  [435, 52],
                  [650, 196],
                  [382, 420],
                ].map(([cx, cy], i) => (
                  <g key={i}>
                    <circle cx={cx} cy={cy} r="7" fill="#b9ceb9" />
                    <circle cx={cx - 4} cy={cy + 3} r="4" fill="#a9c3ab" />
                    <circle cx={cx + 4} cy={cy + 3} r="3.5" fill="#c2d4bc" />
                  </g>
                ))}
                <text x="352" y="386" fill="#7f9a86" fontSize="8" fontWeight="700" letterSpacing="0.8">
                  KADUVAL CANAL
                </text>

                {/* building label */}
                <line x1="292" y1="186" x2="240" y2="214" stroke="#9c8b68" strokeWidth="1" />
                <text x="150" y="224" fill="#6f6247" fontSize="8.5" fontWeight="700" letterSpacing="0.7">
                  AIWC BUILDING
                </text>

                {/* compass */}
                <g transform="translate(648 348)">
                  <circle r="16" fill="#f1e9d9" stroke="#d3c8ad" />
                  <path d="M0 -9 L4 3 L0 0.5 L-4 3 Z" fill="#0d3125" />
                  <text x="-2.5" y="-11" fill="#7f745c" fontSize="6" fontWeight="700">
                    N
                  </text>
                </g>
                <g transform="translate(210 408)" opacity="0.75">
                  <line x1="0" y1="0" x2="44" y2="0" stroke="#8b7f63" strokeWidth="3" />
                  <line x1="0" y1="-3" x2="0" y2="3" stroke="#8b7f63" strokeWidth="1" />
                  <line x1="44" y1="-3" x2="44" y2="3" stroke="#8b7f63" strokeWidth="1" />
                  <text x="0" y="-6" fill="#8b7f63" fontSize="6.5" fontWeight="600">
                    200 m
                  </text>
                </g>

                {/* pin */}
                <g transform="translate(300 152)">
                  <circle r="42" fill="#0d3125" opacity="0.09">
                    <animate attributeName="r" values="28;46;28" dur="4s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.16;0.03;0.16" dur="4s" repeatCount="indefinite" />
                  </circle>
                  <path
                    d="M0 30 C -3 22, -20 8, -20 -8 A 20 20 0 1 1 20 -8 C 20 8, 3 22, 0 30 Z"
                    fill="#0d3125"
                    stroke="#fcfaf5"
                    strokeWidth="3"
                  />
                  <path
                    d="M0 -20 L14 6 H-14 L0 -20Z"
                    fill="#d8b982"
                  />
                </g>
              </svg>

              <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-forest-900/10 bg-cream-50/95 px-3 py-1.5 shadow-sm backdrop-blur">
                <Navigation size={11} className="text-forest-700" aria-hidden="true" />
                <span className="text-[9.5px] font-bold uppercase tracking-[0.12em] text-forest-900">
                  Perumbavoor, Kerala
                </span>
              </div>

              <div className="absolute bottom-4 left-4 right-4 flex flex-col gap-3 rounded-xl border border-forest-900/10 bg-cream-50/95 p-4 shadow-sm backdrop-blur sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-start gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-forest-900 text-cream-50">
                    <MapPin size={15} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-[11.5px] font-bold leading-snug text-forest-900">
                      Delta Academy · The Prime Choice
                    </p>
                    <p className="mt-0.5 text-[10.5px] leading-snug text-ink-soft">
                      AIWC Building, Broadway Line, Perumbavoor
                    </p>
                  </div>
                </div>
                <a
                  href={CONTACT.maps}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-full border border-forest-900/20 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.1em] text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream-50"
                >
                  Directions
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Details */}
          <Reveal delay={90} className="flex flex-col gap-4">
            <div className="rounded-2xl border border-forest-900/12 bg-cream-50 p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-2 font-display text-[19px] text-forest-950">
                  <Clock3 size={16} className="text-brass-600" aria-hidden="true" />
                  Opening hours
                </h3>
                <span className="rounded-full bg-forest-900/[0.07] px-2.5 py-1 text-[9px] font-bold uppercase tracking-[0.1em] text-forest-800">
                  Today · {today.slice(0, 3)}
                </span>
              </div>
              <ul className="mt-4 divide-y divide-forest-900/[0.08]">
                {HOURS.map((row) => {
                  const isToday = row.day === today;
                  return (
                    <li
                      key={row.day}
                      className="flex items-center justify-between gap-3 py-[7px]"
                    >
                      <span
                        className={
                          isToday
                            ? "flex items-center gap-2 text-[11.5px] font-bold text-forest-900"
                            : "text-[11.5px] text-ink-soft"
                        }
                      >
                        {isToday && (
                          <span className="h-1.5 w-1.5 rounded-full bg-brass-500" />
                        )}
                        {row.day}
                      </span>
                      <span
                        className={
                          isToday
                            ? "text-[11.5px] font-bold tabular-nums text-forest-900"
                            : "text-[11.5px] tabular-nums text-ink-soft/80"
                        }
                      >
                        {row.time}
                      </span>
                    </li>
                  );
                })}
              </ul>
              <p className="mt-3 border-t border-forest-900/[0.08] pt-3 text-[10px] leading-relaxed text-ink-soft/70">
                Timings can shift slightly around exams. A quick call is always the
                safest way to confirm your slot.
              </p>
            </div>

            <div className="grid flex-1 gap-3 sm:grid-cols-2">
              <a
                href={CONTACT.phoneHref}
                className="group flex flex-col justify-between rounded-2xl border border-forest-900/12 bg-cream-50 p-5 transition-colors hover:border-forest-900/30"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full bg-forest-900 text-cream-50">
                  <Phone size={15} aria-hidden="true" />
                </span>
                <div className="mt-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-brass-600">
                    Call the centre
                  </p>
                  <p className="mt-1 font-display text-[18px] text-forest-900">
                    {CONTACT.phoneDisplay}
                  </p>
                </div>
              </a>
              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-forest-900/12 bg-forest-900 p-5 text-cream-50 transition-colors hover:bg-forest-800"
              >
                <span className="grid h-9 w-9 place-items-center rounded-full border border-cream-50/25 bg-cream-50/10 text-brass-300">
                  <Navigation size={15} aria-hidden="true" />
                </span>
                <div className="mt-6">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-brass-300">
                    Plus code
                  </p>
                  <p className="mt-1 font-display text-[16px] text-cream-50">
                    {CONTACT.plusCode}
                  </p>
                  <span className="mt-1.5 inline-flex items-center gap-1 text-[10px] text-cream-200/65">
                    Open in Google Maps
                    <ArrowUpRight size={11} aria-hidden="true" />
                  </span>
                </div>
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-dashed border-forest-900/20 px-5 py-4 sm:flex-row sm:items-center">
          <p className="text-[11.5px] leading-relaxed text-ink-soft">
            <span className="font-bold text-forest-900">Appointment note:</span>{" "}
            walk-ins are welcome, but a scheduled visit means a tutor is free to
            meet you properly.
          </p>
          <Button href="#admissions" size="sm" variant="outline">
            Schedule a visit
            <ArrowUpRight size={13} aria-hidden="true" />
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
