import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { CONTACT, FAQS } from "../data";
import { Button, Reveal, SectionLabel } from "./ui";
import { cn } from "../utils/cn";

export default function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-cream-50 py-16 sm:py-20 lg:py-24">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <Reveal>
            <SectionLabel>Good to know</SectionLabel>
            <h2 className="display mt-5 text-[36px] text-forest-950 sm:text-[46px]">
              Questions,{" "}
              <span className="italic text-forest-800">answered.</span>
            </h2>
            <p className="mt-5 max-w-sm text-[13.5px] leading-[1.8] text-ink-soft">
              If something isn’t covered here, call us. You’ll speak to someone at
              the centre — not a call queue.
            </p>

            <div className="mt-7 rounded-2xl border border-forest-900/12 bg-cream-100 p-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.16em] text-brass-600">
                Prefer a conversation?
              </p>
              <a
                href={CONTACT.phoneHref}
                className="mt-2 block font-display text-[24px] text-forest-900 transition-colors hover:text-brass-600"
              >
                {CONTACT.phoneDisplay}
              </a>
              <p className="mt-1 text-[10.5px] text-ink-soft">
                Monday–Saturday, 6:30 AM – 8:30 PM
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <Button href={CONTACT.whatsapp} external variant="outline" size="sm">
                  WhatsApp us
                  <ArrowUpRight size={12} aria-hidden="true" />
                </Button>
                <Button href="#admissions" size="sm">
                  Enquire online
                </Button>
              </div>
            </div>
          </Reveal>

          <Reveal delay={80}>
            <div className="divide-y divide-forest-900/12 border-y border-forest-900/12">
              {FAQS.map((faq, index) => {
                const open = openIndex === index;
                return (
                  <div key={faq.q}>
                    <h3>
                      <button
                        type="button"
                        onClick={() => setOpenIndex(open ? null : index)}
                        aria-expanded={open}
                        aria-controls={`faq-panel-${index}`}
                        className="group flex w-full items-start justify-between gap-5 py-5 text-left"
                      >
                        <span
                          className={cn(
                            "text-[13.5px] font-bold leading-snug transition-colors sm:text-[14px]",
                            open
                              ? "text-forest-900"
                              : "text-forest-950/85 group-hover:text-forest-700"
                          )}
                        >
                          {faq.q}
                        </span>
                        <span
                          className={cn(
                            "mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border transition-colors",
                            open
                              ? "border-forest-900 bg-forest-900 text-cream-50"
                              : "border-forest-900/20 text-forest-800 group-hover:border-forest-900/45"
                          )}
                        >
                          {open ? <Minus size={12} /> : <Plus size={12} />}
                        </span>
                      </button>
                    </h3>
                    <div
                      id={`faq-panel-${index}`}
                      role="region"
                      className={cn(
                        "grid transition-all duration-300 ease-out",
                        open
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="max-w-[38rem] pb-5 pr-8 text-[12.5px] leading-[1.85] text-ink-soft">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
