import { useEffect, useRef, useState, type ReactNode } from "react";
import { Star } from "lucide-react";
import { cn } from "../utils/cn";

/* ---------------------------------- Logo --------------------------------- */

export function DeltaMark({ className }: { className?: string }) {
  return (
    <img
      src="/logo.svg"
      alt=""
      aria-hidden="true"
      className={cn("h-9 w-9 rounded-full object-cover", className)}
    />
  );
}

export function Logo({
  tone = "dark",
  compact = false,
}: {
  tone?: "dark" | "light";
  compact?: boolean;
}) {
  const light = tone === "light";
  return (
    <a
      href="#top"
      className="group flex items-center gap-3"
      aria-label="Delta Academy, home"
    >
      <span
        className={cn(
          "grid h-11 w-11 shrink-0 place-items-center rounded-full border transition-colors",
          light
            ? "border-brass-500/45 bg-forest-800/40 text-brass-400"
            : "border-forest-900/15 bg-cream-100 text-forest-800"
        )}
      >
        <DeltaMark className="h-6 w-auto" />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-display text-[22px] font-medium tracking-[-0.02em]",
            light ? "text-cream-50" : "text-forest-900"
          )}
        >
          Delta <span className={light ? "text-brass-400" : "text-brass-600"}>Academy</span>
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1.5 text-[8.5px] font-bold uppercase tracking-[0.3em]",
              light ? "text-cream-300/70" : "text-ink-soft"
            )}
          >
            The Prime Choice
          </span>
        )}
      </span>
    </a>
  );
}

/* --------------------------------- Buttons -------------------------------- */

type ButtonProps = {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "forest" | "gold" | "outline" | "ghost-light" | "cream";
  size?: "sm" | "md" | "lg";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
  external?: boolean;
  ariaLabel?: string;
};

const buttonStyles: Record<NonNullable<ButtonProps["variant"]>, string> = {
  forest:
    "bg-forest-900 text-cream-50 border border-forest-900 hover:bg-forest-800 shadow-[0_10px_24px_-16px_rgba(8,36,27,0.7)]",
  gold: "bg-brass-500 text-forest-950 border border-brass-500 hover:bg-brass-400",
  outline:
    "border border-forest-900/20 bg-transparent text-forest-900 hover:border-forest-900/50 hover:bg-forest-900/[0.04]",
  "ghost-light":
    "border border-cream-50/25 bg-transparent text-cream-50 hover:bg-cream-50/10 hover:border-cream-50/50",
  cream:
    "bg-cream-50 text-forest-900 border border-cream-50 hover:bg-white shadow-[0_10px_24px_-16px_rgba(8,36,27,0.5)]",
};

const sizeStyles = {
  sm: "px-4 py-2.5 text-[12px]",
  md: "px-5 py-3.5 text-[13px]",
  lg: "px-6 py-4 text-[13.5px]",
};

export function Button({
  children,
  href,
  onClick,
  variant = "forest",
  size = "md",
  className,
  type = "button",
  disabled,
  external,
  ariaLabel,
}: ButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full font-sans font-bold uppercase tracking-[0.11em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-50",
    buttonStyles[variant],
    sizeStyles[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        onClick={onClick}
        className={classes}
        aria-label={ariaLabel}
        {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}

/* ---------------------------------- Stars --------------------------------- */

export function Stars({
  rating = 5,
  className,
  size = 13,
}: {
  rating?: number;
  className?: string;
  size?: number;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`${rating} out of 5 stars`}
    >
      {[0, 1, 2, 3, 4].map((i) => (
        <Star
          key={i}
          size={size}
          className={
            i < Math.round(rating)
              ? "fill-[#e11d48] text-[#e11d48]"
              : "fill-cream-300 text-cream-300"
          }
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

/* --------------------------------- Reveal --------------------------------- */

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setShown(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setShown(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-[850ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform",
        shown ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0",
        className
      )}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------ Section head ------------------------------ */

export function SectionLabel({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-3",
        tone === "light" ? "text-brass-400" : "text-brass-600",
        className
      )}
    >
      <span
        className={cn(
          "h-px w-8",
          tone === "light" ? "bg-brass-400/70" : "bg-brass-500/70"
        )}
      />
      <span className="eyebrow">{children}</span>
    </div>
  );
}

export function Avatar({
  initials,
  className,
  tone = 0,
}: {
  initials: string;
  className?: string;
  tone?: number;
}) {
  const tones = [
    "bg-forest-800 text-cream-100",
    "bg-brass-500 text-forest-950",
    "bg-forest-200 text-forest-900",
    "bg-cream-300 text-forest-900",
  ];
  return (
    <span
      className={cn(
        "grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-cream-50 font-sans text-[10px] font-bold tracking-wide",
        tones[tone % tones.length],
        className
      )}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
