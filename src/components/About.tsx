import { ArrowUpRight, Check, Quote } from "lucide-react";
import { Button, Reveal, SectionLabel, Stars } from "./ui";

const POINTS = [
  "One teacher, one student, one plan",
  "All subjects, under one familiar roof",
  "Regular feedback for parents and students",
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-28">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16 xl:gap-20">
          {/* Images */}
          <Reveal className="relative">
            <div className="relative">
              <div className="overflow-hidden rounded-[24px] rounded-tr-[100px] border border-cream-300 bg-cream-200 sm:rounded-[30px] sm:rounded-tr-[130px]">
                <img
                  src="/images/interior.jpg"
                  alt="Delta Academy's quiet, light-filled study space with individual wooden desks and bookshelves"
                  className="h-[340px] w-full object-cover sm:h-[430px] lg:h-[490px]"
                  width={1536}
                  height={1024}
                  loading="lazy"
                />
              </div>

              <div className="absolute -bottom-6 -right-2 w-[168px] rotate-2 rounded-xl border border-cream-300 bg-cream-50 p-4 shadow-[0_20px_40px_-25px_rgba(8,36,27,0.5)] sm:-right-5 sm:w-[196px] sm:p-5">
                <div className="flex items-center justify-between">
                  <span className="font-display text-[30px] leading-none text-forest-900">
                    4.8
                  </span>
                  <Stars rating={4.8} size={11} />
                </div>
                <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                  267 Google reviews
                </p>
                <p className="mt-2.5 border-t border-forest-900/10 pt-2.5 text-[10.5px] leading-snug text-ink-soft">
                  &ldquo;Calm environment for learning.&rdquo;
                </p>
              </div>

              <span className="absolute -left-2 -top-2 hidden h-16 w-16 rounded-tl-[22px] border-l border-t border-brass-500/60 sm:block" />
            </div>
          </Reveal>

          {/* Copy */}
          <Reveal delay={100}>
            <SectionLabel>The Delta way</SectionLabel>
            <h2 className="display mt-5 text-[36px] text-forest-950 sm:text-[46px] lg:text-[52px]">
              Personal attention isn’t
              <br className="hidden sm:block" /> an upgrade. It’s the{" "}
              <span className="italic text-brass-600">whole point.</span>
            </h2>

            <p className="mt-6 max-w-[34rem] text-[14.5px] leading-[1.8] text-ink-soft">
              In most tuition centres, a student is one face in a room of forty.
              At Delta Academy, the student is the reason the room exists. Our
              teachers sit beside each learner, diagnose the gaps, and rebuild
              confidence one concept at a time.
            </p>

            <p className="mt-4 max-w-[34rem] text-[14.5px] leading-[1.8] text-ink-soft">
              From Malayalam and Maths in primary school to Physics and Accountancy
              in Plus Two, it all happens here — in a calm, unhurried space in the
              heart of Perumbavoor.
            </p>

            <ul className="mt-7 space-y-3">
              {POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-forest-900 text-cream-50">
                    <Check size={11} strokeWidth={3} aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold text-forest-900">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-5">
              <Button href="#approach" variant="forest">
                See how we teach
                <ArrowUpRight size={15} aria-hidden="true" />
              </Button>
              <a
                href="#reviews"
                className="link-underline text-[11.5px] font-bold uppercase tracking-[0.12em] text-forest-900"
              >
                Read student reviews
              </a>
            </div>
          </Reveal>
        </div>

        {/* Quote strip */}
        <Reveal delay={80} className="mt-16 sm:mt-20">
          <div className="relative overflow-hidden rounded-2xl border border-forest-900/12 bg-cream-100 px-6 py-8 sm:px-10 sm:py-10">
            <Quote
              size={64}
              className="absolute -right-1 -top-2 text-forest-900/[0.06]"
              aria-hidden="true"
            />
            <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
              <div>
                <p className="font-display text-[23px] font-light leading-[1.35] text-forest-900 sm:text-[28px]">
                  “Best one-to-one tuition experience. Calm environment for
                  learning and well experienced teachers.”
                </p>
                <p className="mt-4 flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-ink-soft">
                  Geethu Sasikumar
                  <span className="h-1 w-1 rounded-full bg-brass-500" />
                  Google review
                </p>
              </div>
              <div className="flex items-center gap-4 border-t border-forest-900/10 pt-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
                <svg viewBox="0 0 24 24" className="h-7 w-7 shrink-0" aria-hidden="true">
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9Z" />
                  <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3a7.2 7.2 0 0 1-10.8-3.8H1.2v3.1A12 12 0 0 0 12 24Z" />
                  <path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1Z" />
                  <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z" />
                </svg>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-display text-xl text-forest-900">4.8</span>
                    <Stars rating={4.8} size={12} />
                  </div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-ink-soft">
                    267 reviews on Google
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
