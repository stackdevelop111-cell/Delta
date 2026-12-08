import {
  ArrowUpRight,
  Clock3,
  ClipboardCheck,
  Gauge,
  HeartHandshake,
  Layers,
  UserRound,
} from "lucide-react";
import { FEATURES, STEPS } from "../data";
import { Button, Reveal, SectionLabel } from "./ui";

const ICONS = {
  user: UserRound,
  layers: Layers,
  gauge: Gauge,
  clipboard: ClipboardCheck,
  clock: Clock3,
  heart: HeartHandshake,
};

export default function Approach() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-forest-950 py-16 text-cream-50 sm:py-20 lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 20%, rgba(201,162,98,0.35), transparent 34%), radial-gradient(circle at 88% 85%, rgba(59,132,104,0.4), transparent 38%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 400 400"
        className="pointer-events-none absolute -right-24 top-24 h-[420px] w-[420px] text-brass-500/15"
      >
        <path
          d="M200 30 370 370H30L200 30Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M200 140 300 340H100L200 140Z"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        />
      </svg>

      <div className="shell relative">
        <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr] lg:items-end lg:gap-16">
          <Reveal>
            <SectionLabel tone="light">Why Delta</SectionLabel>
            <h2 className="display mt-5 max-w-[21ch] text-[36px] text-cream-50 sm:text-[46px] lg:text-[54px]">
              The small details make the{" "}
              <span className="italic text-brass-400">big difference.</span>
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="max-w-[32rem] text-[14px] leading-[1.85] text-cream-200/75 sm:text-[14.5px] lg:pb-2">
              Good teaching is not louder or faster. It is closer. Everything at
              Delta Academy is designed around one idea — a student learns best
              when someone is paying real attention.
            </p>
            <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-cream-50/15 px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-cream-200/80">
              <HeartHandshake size={13} className="text-brass-400" aria-hidden="true" />
              A safe, inclusive space for every learner
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-cream-50/12 bg-cream-50/12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = ICONS[feature.icon];
            return (
              <Reveal
                key={feature.title}
                delay={index * 55}
                className="group bg-forest-950 p-6 transition-colors duration-300 hover:bg-forest-900 sm:p-7 lg:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-brass-400/30 bg-brass-500/10 text-brass-300 transition-colors duration-300 group-hover:bg-brass-500/20">
                    <Icon size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="font-display text-[11px] tracking-wider text-cream-200/30">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-[21px] font-normal leading-tight text-cream-50">
                  {feature.title}
                </h3>
                <p className="mt-2.5 text-[12px] leading-[1.8] text-cream-200/65">
                  {feature.body}
                </p>
              </Reveal>
            );
          })}
        </div>

        {/* Steps */}
        <div className="mt-16 border-t border-cream-50/12 pt-10 lg:mt-20 lg:pt-12">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <Reveal>
              <SectionLabel tone="light">Getting started</SectionLabel>
              <h3 className="display mt-4 text-[28px] text-cream-50 sm:text-[36px]">
                Three easy steps to the right plan.
              </h3>
            </Reveal>
            <Reveal delay={80}>
              <Button href="#admissions" variant="gold" size="md">
                Start with step one
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
            </Reveal>
          </div>

          <div className="mt-9 grid gap-8 sm:grid-cols-3 sm:gap-5 lg:gap-10">
            {STEPS.map((step, index) => (
              <Reveal key={step.number} delay={index * 80} className="relative">
                <div className="flex items-center gap-4">
                  <span className="font-display text-[38px] font-light leading-none text-brass-400">
                    {step.number}
                  </span>
                  <span className="h-px flex-1 bg-cream-50/15" />
                </div>
                <h4 className="mt-4 font-display text-[20px] text-cream-50">
                  {step.title}
                </h4>
                <p className="mt-2 max-w-[24rem] text-[12px] leading-[1.8] text-cream-200/65">
                  {step.body}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
