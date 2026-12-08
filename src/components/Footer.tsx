import { ArrowUp, ArrowUpRight, HeartHandshake, MapPin, MessageCircle, Phone } from "lucide-react";
import { CONTACT } from "../data";
import { Button, DeltaMark, Reveal, Stars } from "./ui";

const EXPLORE = [
  { label: "Programmes", href: "#programmes" },
  { label: "Learning options", href: "#options" },
  { label: "Why Delta", href: "#approach" },
  { label: "Reviews", href: "#reviews" },
  { label: "Admissions", href: "#admissions" },
  { label: "Visit us", href: "#visit" },
  { label: "Study tools", href: "#tools" },
  { label: "FAQs", href: "#faq" },
];

const PROGRAMMES = [
  "Classes 1–5",
  "Classes 6–8",
  "Classes 9–10",
  "Classes 11–12",
  "One-to-one tuition",
  "Online tuition",
];

export default function Footer() {
  return (
    <>
      {/* Closing CTA */}
      <section className="relative overflow-hidden bg-brass-500">
        <svg
          aria-hidden="true"
          viewBox="0 0 360 360"
          className="pointer-events-none absolute -right-16 -top-20 h-[380px] w-[380px] text-forest-950/10"
        >
          <path d="M180 10 350 350H10L180 10Z" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <path d="M180 110 290 330H70L180 110Z" fill="none" stroke="currentColor" strokeWidth="1" />
        </svg>
        <div className="shell relative py-14 sm:py-16 lg:py-20">
          <Reveal className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
            <div>
              <p className="eyebrow text-forest-950/65">The Prime Choice</p>
              <h2 className="display mt-4 max-w-[19ch] text-[38px] text-forest-950 sm:text-[48px] lg:text-[56px]">
                The right attention changes{" "}
                <span className="italic">everything.</span>
              </h2>
              <p className="mt-4 max-w-[32rem] text-[13.5px] leading-relaxed text-forest-950/75">
                One free assessment is all it takes to know whether Delta is the
                right fit. Come meet us in Perumbavoor — or start with a call.
              </p>
            </div>
            <div className="flex flex-col gap-3 lg:items-end">
              <Button href="#admissions" size="lg" className="w-full lg:w-auto">
                Book a free assessment
                <ArrowUpRight size={16} aria-hidden="true" />
              </Button>
              <a
                href={CONTACT.phoneHref}
                className="flex w-full items-center justify-center gap-2.5 rounded-full border border-forest-950/25 px-6 py-3.5 text-[12.5px] font-bold uppercase tracking-[0.11em] text-forest-950 transition-colors hover:bg-forest-950/10 lg:w-auto"
              >
                <Phone size={14} aria-hidden="true" />
                {CONTACT.phoneDisplay}
              </a>
              <div className="flex items-center justify-center gap-2 pt-1 lg:justify-end">
                <Stars rating={4.8} size={11} />
                <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-forest-950/65">
                  4.8 · {CONTACT.reviewCount} reviews
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <footer className="relative overflow-hidden bg-forest-950 text-cream-100">
        <div className="shell pb-8 pt-14 sm:pt-16">
          <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr_0.8fr_1fr] lg:gap-10">
            {/* Brand */}
            <div>
              <a href="#top" className="flex items-center gap-3" aria-label="Delta Academy, home">
                <span className="grid h-12 w-12 place-items-center rounded-full border border-brass-500/40 bg-white">
                  <DeltaMark className="h-11 w-11" />
                </span>
                <span>
                  <span className="block font-display text-[24px] font-medium leading-none text-cream-50">
                    Delta <span className="text-brass-400">Academy</span>
                  </span>
                  <span className="mt-2 block text-[8.5px] font-bold uppercase tracking-[0.3em] text-cream-200/50">
                    The Prime Choice
                  </span>
                </span>
              </a>
              <p className="mt-4 font-malayalam text-[12px] text-cream-200/65" lang="ml">
                ഡെൽറ്റ സ്റ്റഡി സെന്റർ
              </p>
              <p className="mt-1 font-display text-[12px] italic text-brass-300/80">
                Increasing your perception
              </p>
              <p className="mt-4 max-w-[19rem] text-[11.5px] leading-[1.8] text-cream-200/55">
                One-to-one tuition for Classes 1–12, all subjects under one roof, in
                the heart of Perumbavoor. Calm, personal and genuinely attentive.
              </p>
              <div className="mt-5 flex items-center gap-2">
                <Stars rating={4.8} size={12} />
                <span className="text-[10px] font-semibold tracking-wide text-cream-200/60">
                  Rated 4.8 by {CONTACT.reviewCount} people
                </span>
              </div>
            </div>

            {/* Explore */}
            <nav aria-label="Footer">
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brass-400">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5">
                {EXPLORE.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[11.5px] text-cream-200/70 transition-colors hover:text-cream-50"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Programmes */}
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brass-400">
                Programmes
              </p>
              <ul className="mt-4 space-y-2.5">
                {PROGRAMMES.map((item) => (
                  <li key={item}>
                    <a
                      href="#programmes"
                      className="text-[11.5px] text-cream-200/70 transition-colors hover:text-cream-50"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-brass-400">
                Find us
              </p>
              <address className="mt-4 space-y-3 text-[11.5px] not-italic leading-relaxed text-cream-200/70">
                <p className="flex gap-2.5">
                  <MapPin size={14} className="mt-0.5 shrink-0 text-brass-400" aria-hidden="true" />
                  <span>
                    {CONTACT.address}
                    <a
                      href={CONTACT.maps}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-1 block text-[10px] font-semibold text-brass-300 underline decoration-brass-400/40 underline-offset-2 hover:text-cream-50"
                    >
                      Get directions
                    </a>
                  </span>
                </p>
                <a
                  href={CONTACT.phoneHref}
                  className="flex items-center gap-2.5 transition-colors hover:text-cream-50"
                >
                  <Phone size={14} className="shrink-0 text-brass-400" aria-hidden="true" />
                  {CONTACT.phoneDisplay}
                </a>
                <a
                  href={CONTACT.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 transition-colors hover:text-cream-50"
                >
                  <MessageCircle size={14} className="shrink-0 text-brass-400" aria-hidden="true" />
                  WhatsApp the centre
                </a>
              </address>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-cream-200/15 px-3 py-1.5">
                <HeartHandshake size={12} className="text-brass-400" aria-hidden="true" />
                <span className="text-[9.5px] font-semibold uppercase tracking-[0.08em] text-cream-200/70">
                  LGBTQ+ friendly · Everyone welcome
                </span>
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-4 border-t border-cream-200/12 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[9.5px] text-cream-200/40">
              <p>© {new Date().getFullYear()} Delta Academy, Perumbavoor.</p>
              <span className="hidden h-1 w-1 rounded-full bg-cream-200/25 sm:block" />
              <p>Details may change — please call to confirm.</p>
            </div>
            <a
              href="#top"
              className="group inline-flex items-center gap-2 self-start text-[9.5px] font-bold uppercase tracking-[0.14em] text-cream-200/60 transition-colors hover:text-cream-50 sm:self-auto"
            >
              Back to top
              <span className="grid h-7 w-7 place-items-center rounded-full border border-cream-200/20 transition-colors group-hover:border-brass-400">
                <ArrowUp size={12} aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
