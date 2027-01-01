"use client";

import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { Check, Sparkles, X, type LucideIcon } from "lucide-react";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type AboutCompareListsProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  otherTitle?: string;
  otherItems?: string[];
  brandName?: string;
  brandIcon?: LucideIcon;
  items?: string[];
  ariaLabel?: string;
  className?: string;
};

const AboutCompareLists = ({
  tag = "Why us",
  title = "Most fixes fall short.",
  titleMuted = "Here is why teams pick us.",
  description,
  otherTitle = "The usual way",
  otherItems = [
    "Tools that never talk to each other",
    "Manual steps that eat the day",
    "No view of what runs and what failed",
    "One-off scripts nobody owns",
  ],
  brandName = "Our way",
  brandIcon: BrandIcon = Sparkles,
  items = [
    "Every tool connected in one flow",
    "Repetitive work handled for you",
    "A clear log of every run",
    "One team that builds and runs it",
  ],
  ariaLabel,
  className,
}: AboutCompareListsProps) => {
  const reduce = useReducedMotion();

  return (
    <section aria-label={ariaLabel ?? tag ?? "About"} className={cn("relative py-[var(--section-space)]", className)}>
      <div className="mx-auto w-[var(--container)]">
        {/* Asymmetric editorial header aligned to left */}
        <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start">
            {tag && (
              <div className="studio-tag">
                <div aria-hidden="true" className="studio-tag-line" />
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{tag}</p>
              </div>
            )}
            <TwoToneSweepTitle
              title={title}
              muted={titleMuted}
              className="mt-4 max-w-[44rem] text-[length:var(--text-h1)] font-normal leading-[1.06] tracking-[var(--heading-tracking)]"
            />
          </div>
          {description && (
            <p className="max-w-[26rem] text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Smoked obsidian comparison cards with warm titanium specular edge */}
        <AppearOnScroll variant="fade" className="mt-[clamp(2.5rem,4vw,4rem)]">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="kit-card flex flex-col gap-6 p-7 lg:p-10">
              <div className="flex items-center justify-between border-b border-border/70 pb-5">
                <h3 className="text-[length:var(--text-h3)] font-medium leading-tight text-foreground/80">{otherTitle}</h3>
                <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-muted-foreground/45" />
              </div>
              <ul className="flex flex-col gap-4">
                {otherItems.map((item, i) => (
                  <motion.li
                    key={`${item}-${i}`}
                    initial={reduce ? undefined : { opacity: 0, x: -10 }}
                    whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.55, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-3.5"
                  >
                    <X className="mt-1 size-4 shrink-0 text-muted-foreground/70" strokeWidth={1.5} aria-hidden />
                    <p className="text-[length:var(--text-body)] leading-relaxed text-muted-foreground">{item}</p>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="kit-card kit-card-sheen flex flex-col gap-6 p-7 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_32%,transparent),inset_0_1px_0_0_color-mix(in_srgb,var(--titanium-highlight)_26%,transparent),0_28px_70px_-34px_rgba(0,0,0,0.9)] lg:p-10">
              <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 h-px opacity-85" />
              <div className="flex items-center justify-between border-b border-accent/20 pb-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-[0.5rem] bg-gradient-to-br from-foreground to-primary text-background shadow-[0_8px_20px_-8px_color-mix(in_srgb,var(--accent)_60%,transparent)]">
                    <BrandIcon className="size-4" strokeWidth={2} aria-hidden />
                  </div>
                  <h3 className="text-[length:var(--text-h3)] font-medium leading-tight text-foreground">{brandName}</h3>
                </div>
                <span aria-hidden="true" className="size-2 rounded-full bg-accent animate-signal-dot" />
              </div>
              <ul className="flex flex-col gap-4">
                {items.map((item, i) => (
                  <motion.li
                    key={`${item}-${i}`}
                    initial={reduce ? undefined : { opacity: 0, x: -12 }}
                    whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.4 }}
                    transition={{ duration: 0.6, delay: 0.08 + i * 0.07, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-start gap-3.5"
                  >
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-accent/14 text-accent shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_35%,transparent)]">
                      <Check className="size-3" strokeWidth={2.25} aria-hidden />
                    </span>
                    <p className="text-[length:var(--text-body)] leading-relaxed text-foreground/95">{item}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </AppearOnScroll>
      </div>
    </section>
  );
};

export default AboutCompareLists;
