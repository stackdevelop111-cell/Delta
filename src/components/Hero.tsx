import { ArrowDownRight, ArrowUpRight, Check, Clock3, MapPin, Sparkles } from "lucide-react";
import { CONTACT } from "../data";
import { Avatar, Button, SectionLabel, Stars } from "./ui";

const MARQUEE = [
  "Mathematics",
  "Science",
  "Physics",
  "Chemistry",
  "Biology",
  "English",
  "Social Science",
  "Malayalam",
  "Hindi",
  "Classes 1–12",
];

export function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative overflow-hidden border-y border-cream-50/10 bg-forest-900">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-forest-900 to-transparent sm:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-forest-900 to-transparent sm:w-32" />
      <div className="group flex w-max animate-marquee items-center py-4 hover:[animation-play-state:paused]">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="flex items-center">
            <span className="whitespace-nowrap px-6 font-display text-[15px] font-light tracking-wide text-cream-100/85 sm:px-8 sm:text-base">
              {item}
            </span>
            <Sparkles
              size={11}
              className="shrink-0 text-brass-500"
              aria-hidden="true"
            />
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Hero() {
  return (
    <section id="top" className="paper-grain relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-44 h-[560px] w-[560px] rounded-full border border-brass-500/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-[400px] w-[400px] rounded-full border border-forest-900/[0.07]"
      />

      <div className="shell relative pb-12 pt-10 sm:pt-14 lg:pb-16 lg:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-[1.03fr_0.97fr] lg:gap-14 xl:gap-20">
          {/* Copy */}
          <div className="relative z-10">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <SectionLabel>Perumbavoor · Kerala</SectionLabel>
              <span
                className="font-malayalam text-[11px] text-ink-soft/80"
                lang="ml"
              >
                ഡെൽറ്റ അക്കാദമി
              </span>
            </div>

            <h1 className="display mt-6 text-[46px] text-forest-950 sm:text-[62px] lg:text-[68px] xl:text-[78px]">
              Not a batch.
              <br />
              <span className="italic text-forest-800">A better</span> way
              <br />
              to learn.
            </h1>

            <p className="mt-6 max-w-[30rem] text-[14.5px] leading-[1.75] text-ink-soft sm:text-[15.5px]">
              One-to-one tuition in Perumbavoor for Classes 1–12 — every subject
              under one roof, taught by a teacher who knows exactly where your
              child needs help.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#admissions" size="lg">
                Book a free assessment
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
              <Button href="#options" variant="outline" size="lg">
                Explore options
                <ArrowDownRight size={16} aria-hidden="true" />
              </Button>
            </div>

            <p className="mt-4 flex items-center gap-2 text-[11.5px] font-medium text-ink-soft/85">
              <Check size={13} className="text-forest-700" aria-hidden="true" />
              No obligation. Just an honest conversation about where things stand.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4 border-t border-forest-900/10 pt-6">
              <div className="flex items-center gap-3">
                <span className="grid h-9 w-9 place-items-center rounded-full border border-forest-900/10 bg-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3a7.2 7.2 0 0 1-10.8-3.8H1.2v3.1A12 12 0 0 0 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z"
                    />
                  </svg>
                </span>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-display text-lg font-medium text-forest-900">
                      {CONTACT.rating}
                    </span>
                    <Stars rating={4.8} size={12} />
                  </div>
                  <p className="text-[10.5px] font-semibold tracking-wide text-ink-soft">
                    {CONTACT.reviewCount} Google reviews
                  </p>
                </div>
              </div>
              <span className="hidden h-8 w-px bg-forest-900/10 sm:block" />
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2">
                  <Avatar initials="MP" tone={0} />
                  <Avatar initials="DV" tone={1} />
                  <Avatar initials="GS" tone={2} />
                </div>
                <p className="max-w-[9.5rem] text-[10.5px] leading-snug text-ink-soft">
                  Trusted by families across Perumbavoor
                </p>
              </div>
            </div>
          </div>

          {/* Image */}
          <div className="relative mx-auto w-full max-w-[500px] lg:max-w-none">
            <div className="relative">
              <div className="absolute -left-3 -top-3 hidden h-20 w-20 rounded-tl-[26px] border-l border-t border-brass-500/50 sm:block" />
              <div className="relative overflow-hidden rounded-[26px] rounded-tl-[150px] bg-cream-200 shadow-[0_36px_80px_-45px_rgba(8,36,27,0.55)] sm:rounded-[32px] sm:rounded-tl-[180px]">
                <img
                  src="/images/hero-learning.jpg"
                  alt="A Delta Academy tutor working through a maths problem one-to-one with a student at a sunlit desk"
                  className="h-[420px] w-full object-cover object-center sm:h-[520px] lg:h-[560px]"
                  width={853}
                  height={1280}
                  fetchPriority="high"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950/45 via-transparent to-transparent" />

                <div className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/25 bg-cream-50/95 p-3.5 backdrop-blur-md sm:inset-x-5 sm:bottom-5 sm:p-4">
                  <div>
                    <p className="eyebrow text-[9px] text-brass-600">
                      The Delta difference
                    </p>
                    <p className="mt-1 font-display text-[19px] leading-tight text-forest-900 sm:text-[21px]">
                      One student. One teacher.
                    </p>
                  </div>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-forest-900 text-cream-50">
                    <span className="font-display text-lg leading-none">1:1</span>
                  </span>
                </div>
              </div>

              {/* Rotating-ish badge */}
              <div className="absolute -right-2 top-5 hidden rounded-full border border-brass-500/40 bg-cream-50/95 px-4 py-3 text-center shadow-sm backdrop-blur sm:-right-3 sm:block">
                <p className="font-display text-[22px] leading-none text-forest-900">
                  {CONTACT.rating}
                </p>
                <Stars rating={4.8} size={9} className="mt-1" />
                <p className="mt-1 text-[8px] font-bold uppercase tracking-[0.14em] text-ink-soft">
                  Rated by parents
                </p>
              </div>

              <div className="absolute -right-2 top-1/2 hidden origin-right -rotate-90 translate-x-full translate-y-2 whitespace-nowrap text-[9px] font-bold uppercase tracking-[0.28em] text-forest-900/40 xl:block">
                Broadway Line · Perumbavoor
              </div>
            </div>
          </div>
        </div>

        {/* Proof bar */}
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-forest-900/10 bg-forest-900/10 sm:grid-cols-3 lg:mt-16">
          {[
            {
              icon: <Check size={15} />,
              title: "Truly one-to-one",
              copy: "Individual attention, every session",
            },
            {
              icon: <Sparkles size={15} />,
              title: "All subjects, one roof",
              copy: "Classes 1–12 · State, CBSE & ICSE",
            },
            {
              icon: <Clock3 size={15} />,
              title: "Flexible timings",
              copy: "Early morning to evening · Online available",
            },
          ].map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-3.5 bg-cream-50 px-5 py-5 sm:px-6"
            >
              <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full border border-forest-900/12 bg-cream-100 text-forest-700">
                {item.icon}
              </span>
              <div>
                <p className="text-[12.5px] font-bold text-forest-900">
                  {item.title}
                </p>
                <p className="mt-0.5 text-[11px] leading-relaxed text-ink-soft">
                  {item.copy}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 text-[10.5px] text-ink-soft/80">
          <p className="flex items-center gap-1.5">
            <MapPin size={12} className="text-brass-600" aria-hidden="true" />
            AIWC Building, Broadway Line, Kaduval Canal Rd, Perumbavoor
          </p>
          <p className="hidden items-center gap-1.5 sm:flex">
            <span className="h-1 w-1 rounded-full bg-brass-500" />
            Open Monday–Saturday, 6:30 AM – 8:30 PM
          </p>
        </div>
      </div>
    </section>
  );
}
