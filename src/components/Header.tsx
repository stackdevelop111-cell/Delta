import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Phone, X } from "lucide-react";
import { CONTACT } from "../data";
import { Button, Logo } from "./ui";
import { cn } from "../utils/cn";

const NAV = [
  { label: "Programmes", href: "#programmes" },
  { label: "Options", href: "#options" },
  { label: "Why Delta", href: "#approach" },
  { label: "Reviews", href: "#reviews" },
  { label: "Admissions", href: "#admissions" },
  { label: "Visit", href: "#visit" },
  { label: "Tools", href: "#tools" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = NAV.map((item) => item.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="sticky top-0 z-50">
      <div className="relative z-50 bg-forest-900 text-cream-100">
        <div className="shell flex items-center justify-between gap-4 py-2">
          <p className="flex min-w-0 items-center gap-1.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-cream-200/90 sm:gap-2 sm:text-[10.5px] sm:tracking-[0.2em]">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-brass-400" />
            <span className="truncate">Open for admissions</span>
            <span className="hidden text-brass-400 sm:inline">·</span>
            <span className="hidden whitespace-nowrap sm:inline">Free assessment</span>
          </p>
          <a
            href={CONTACT.phoneHref}
            className="flex items-center gap-1.5 text-[10px] font-semibold tracking-wide text-brass-300 transition-colors hover:text-cream-50 sm:text-[11px]"
          >
            <Phone size={11} aria-hidden="true" />
            {CONTACT.phoneDisplay}
          </a>
        </div>
      </div>

      <div
        className={cn(
          "relative z-50 border-b transition-all duration-300",
          scrolled
            ? "border-forest-900/10 bg-cream-50/95 shadow-[0_10px_30px_-24px_rgba(8,36,27,0.5)] backdrop-blur-md"
            : "border-transparent bg-cream-50/85 backdrop-blur-sm"
        )}
      >
        <div
          className={cn(
            "shell flex items-center justify-between gap-6 transition-all duration-300",
            scrolled ? "py-2.5" : "py-4"
          )}
        >
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-0.5 lg:flex">
            {NAV.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "rounded-full px-3 py-2 text-[11.5px] font-semibold transition-colors",
                    isActive
                      ? "bg-forest-900 text-white"
                      : "text-ink-soft hover:bg-forest-900/[0.06] hover:text-forest-900"
                  )}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={CONTACT.phoneHref}
              className="hidden items-center gap-2 text-[12px] font-bold text-forest-900 transition-colors hover:text-brass-600 md:flex"
            >
              <span className="grid h-8 w-8 place-items-center rounded-full border border-forest-900/15">
                <Phone size={13} aria-hidden="true" />
              </span>
              <span className="hidden xl:inline">{CONTACT.phoneDisplay}</span>
            </a>
            <Button href="#admissions" size="sm" className="hidden sm:inline-flex">
              Book a visit
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center rounded-full border border-forest-900/15 text-forest-900 transition-colors hover:bg-forest-900/[0.05] lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 top-[97px] z-40 h-[calc(100dvh-97px)] overflow-y-auto bg-cream-50 transition-all duration-300 sm:top-[101px] sm:h-[calc(100dvh-101px)] lg:hidden",
          open
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-3 opacity-0"
        )}
        aria-hidden={!open}
      >
        <div className="shell flex min-h-full flex-col pb-10">
          <nav aria-label="Mobile" className="flex flex-col">
            {NAV.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between border-b border-forest-900/10 py-5"
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-sans text-[10px] font-bold tracking-[0.2em] text-brass-600">
                    0{index + 1}
                  </span>
                  <span
                    className={cn(
                      "font-display text-[26px] font-light",
                      active === item.href.slice(1) ? "text-forest-700" : "text-forest-900"
                    )}
                  >
                    {item.label}
                  </span>
                </span>
                <ArrowUpRight
                  size={18}
                  className="text-forest-900/35 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            ))}
          </nav>

          <div className="mt-8 space-y-3">
            <Button href="#admissions" size="lg" className="w-full" onClick={() => setOpen(false)}>
              Book a free assessment
              <ArrowUpRight size={15} aria-hidden="true" />
            </Button>
            <Button
              href={CONTACT.whatsapp}
              external
              variant="outline"
              size="lg"
              className="w-full"
            >
              WhatsApp us
            </Button>
          </div>

          <div className="mt-auto pt-10">
            <p className="eyebrow text-brass-600">Perumbavoor, Kerala</p>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-ink-soft">
              {CONTACT.address}
            </p>
            <a
              href={CONTACT.phoneHref}
              className="mt-4 inline-block border-b border-forest-900/30 pb-0.5 font-display text-xl text-forest-900"
            >
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
