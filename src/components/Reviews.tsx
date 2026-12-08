import { useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Quote,
} from "lucide-react";
import { CONTACT, REVIEWS, REVIEW_QUOTES, REVIEW_TOPICS } from "../data";
import { Avatar, Button, Reveal, SectionLabel, Stars } from "./ui";
import { cn } from "../utils/cn";

const DISTRIBUTION = [
  { stars: 5, count: 231 },
  { stars: 4, count: 21 },
  { stars: 3, count: 8 },
  { stars: 2, count: 3 },
  { stars: 1, count: 4 },
];

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const review = REVIEWS[index];
  const total = DISTRIBUTION.reduce((sum, item) => sum + item.count, 0);

  const move = (direction: number) => {
    setIndex((current) => (current + direction + REVIEWS.length) % REVIEWS.length);
  };

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-cream-50 py-16 sm:py-20 lg:py-24"
    >
      <div className="shell">
        <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
          <Reveal className="max-w-[40rem]">
            <SectionLabel>Google reviews</SectionLabel>
            <h2 className="display mt-5 text-[36px] text-forest-950 sm:text-[46px] lg:text-[52px]">
              267 families.
              <br className="hidden sm:block" /> One clear{" "}
              <span className="italic text-forest-800">verdict.</span>
            </h2>
          </Reveal>
          <Reveal delay={90} className="max-w-sm md:text-right">
            <p className="text-[13.5px] leading-[1.75] text-ink-soft">
              We are proud of the words parents and students choose. These are
              their reviews, unedited.
            </p>
            <Button
              href={CONTACT.maps}
              external
              variant="outline"
              size="sm"
              className="mt-4"
            >
              Write a review
              <ArrowUpRight size={14} aria-hidden="true" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-[0.78fr_1.22fr] lg:gap-6">
          {/* Summary */}
          <Reveal className="flex flex-col rounded-2xl border border-forest-900/12 bg-cream-100 p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-display text-[58px] leading-none text-forest-950">
                  {CONTACT.rating}
                  <span className="text-[24px] text-ink-soft/50">/5</span>
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <Stars rating={4.8} size={15} />
                </div>
                <p className="mt-2 text-[11px] font-semibold text-ink-soft">
                  Based on {CONTACT.reviewCount} Google reviews
                </p>
              </div>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-forest-900/10 bg-cream-50">
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
                  <path fill="#4285F4" d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.7v3h3.9c2.3-2.1 3.5-5.2 3.5-8.9Z" />
                  <path fill="#34A853" d="M12 24c3.2 0 5.9-1.1 7.9-2.9l-3.9-3a7.2 7.2 0 0 1-10.8-3.8H1.2v3.1A12 12 0 0 0 12 24Z" />
                  <path fill="#FBBC05" d="M5.2 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.2a12 12 0 0 0 0 10.8l4-3.1Z" />
                  <path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.2 6.6l4 3.1A7.2 7.2 0 0 1 12 4.8Z" />
                </svg>
              </span>
            </div>

            <div className="mt-6 space-y-2.5">
              {DISTRIBUTION.map((row) => (
                <div key={row.stars} className="flex items-center gap-3">
                  <span className="w-2.5 text-right text-[10.5px] font-bold text-ink-soft">
                    {row.stars}
                  </span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-forest-900/10">
                    <div
                      className="h-full rounded-full bg-brass-500"
                      style={{ width: `${(row.count / total) * 100}%` }}
                    />
                  </div>
                  <span className="w-7 text-right text-[10px] tabular-nums text-ink-soft/70">
                    {row.count}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-forest-900/10 pt-5">
              <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-ink-soft/70">
                What people mention
              </p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {REVIEW_TOPICS.map((topic, i) => (
                  <span
                    key={topic}
                    className={cn(
                      "rounded-full border px-2.5 py-1 text-[10px] font-semibold",
                      i === 0
                        ? "border-forest-900 bg-forest-900 text-cream-50"
                        : "border-forest-900/15 bg-cream-50 text-ink-soft"
                    )}
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-auto border-t border-forest-900/10 pt-5">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <Avatar initials="MP" tone={0} />
                  <Avatar initials="DV" tone={1} />
                  <Avatar initials="GS" tone={2} />
                </div>
                <p className="text-[10.5px] leading-snug text-ink-soft">
                  <span className="font-bold text-forest-900">Parents & students</span>
                  <br />
                  across Perumbavoor & nearby
                </p>
              </div>
              <div className="mt-4 flex items-center gap-2 rounded-lg border border-forest-900/10 bg-cream-50 px-3 py-2.5">
                <BadgeCheck size={14} className="shrink-0 text-forest-700" aria-hidden="true" />
                <p className="text-[10px] leading-snug text-ink-soft">
                  Most reviewers gave us five stars.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Carousel */}
          <Reveal delay={90} className="flex flex-col rounded-2xl border border-forest-900/12 bg-white p-6 card-shadow sm:p-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.16em] text-forest-700">
                <BadgeCheck size={14} aria-hidden="true" />
                Verified Google review
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => move(-1)}
                  aria-label="Previous review"
                  className="grid h-8 w-8 place-items-center rounded-full border border-forest-900/15 text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream-50"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => move(1)}
                  aria-label="Next review"
                  className="grid h-8 w-8 place-items-center rounded-full border border-forest-900/15 text-forest-900 transition-colors hover:bg-forest-900 hover:text-cream-50"
                >
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div key={review.name} className="animate-rise">
              <Quote
                size={30}
                className="mt-5 fill-brass-500/20 text-brass-500"
                aria-hidden="true"
              />
              <Stars rating={review.rating} size={14} className="mt-3" />
              <blockquote className="mt-4 font-display text-[21px] font-light leading-[1.5] text-forest-950 sm:text-[25px]">
                {review.body}
              </blockquote>

              <div className="mt-6 flex items-center gap-3">
                <Avatar initials={review.initials} tone={index + 1} className="h-10 w-10" />
                <div>
                  <p className="text-[12.5px] font-bold text-forest-900">
                    {review.name}
                  </p>
                  <p className="text-[10.5px] text-ink-soft/75">{review.meta}</p>
                </div>
              </div>

              {review.reply && (
                <div className="mt-5 rounded-r-lg border-l-2 border-brass-500 bg-cream-100 px-4 py-3">
                  <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-brass-600">
                    Response from Delta Academy
                  </p>
                  <p className="mt-1.5 line-clamp-3 text-[11.5px] leading-relaxed text-ink-soft">
                    {review.reply}
                  </p>
                </div>
              )}
            </div>

            <div className="mt-auto flex items-center justify-between gap-4 border-t border-forest-900/10 pt-5">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                {REVIEWS.map((item, i) => (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`Show review ${i + 1}`}
                    className={cn(
                      "h-1.5 rounded-full transition-all",
                      i === index ? "w-6 bg-brass-500" : "w-1.5 bg-forest-900/20"
                    )}
                  />
                ))}
              </div>
              <a
                href={CONTACT.maps}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[10.5px] font-bold uppercase tracking-[0.1em] text-forest-900 transition-colors hover:text-brass-600"
              >
                All {CONTACT.reviewCount} reviews
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        {/* Short quotes */}
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {REVIEW_QUOTES.map((quote, i) => (
            <Reveal
              key={quote}
              delay={i * 70}
              className="rounded-xl border border-forest-900/10 bg-cream-100/70 px-5 py-4"
            >
              <div className="flex gap-2.5">
                <span className="font-display text-[28px] leading-none text-brass-500">
                  “
                </span>
                <p className="text-[12px] leading-relaxed text-ink-soft">{quote}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
