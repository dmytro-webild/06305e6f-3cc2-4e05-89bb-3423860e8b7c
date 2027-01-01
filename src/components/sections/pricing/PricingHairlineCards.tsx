"use client";

import { Check, ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Plan = { title: string; price: string; unit?: string; description?: string; features?: string[] };

type PricingHairlineCardsProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  items?: Plan[];
  primaryButton?: { text: string; href: string };
  className?: string;
};

const DEFAULT_ITEMS: Plan[] = [
  { title: "Starter", price: "€900", unit: "per month", description: "For small teams with one process to hand over.", features: ["One workflow built and run", "Up to 2,000 runs a month", "Core app connections", "Weekly run report", "Email support"] },
  { title: "Growth", price: "€2,400", unit: "per month", description: "For teams with work spread across many tools.", features: ["Up to five workflows", "Unlimited runs", "Custom app connections", "Approvals and branching", "A named engineer"] },
  { title: "Scale", price: "€5,800", unit: "per month", description: "For companies running operations on automation.", features: ["Everything in Growth", "New workflows every month", "Shared team workspace", "Role based access", "Same day support"] },
];

const PricingHairlineCards = ({
  tag = "Pricing",
  title = "Start small,",
  titleMuted = "grow when ready.",
  description,
  items = DEFAULT_ITEMS,
  primaryButton = { text: "Book a call", href: "#contact" },
  className,
}: PricingHairlineCardsProps) => (
  <section aria-label={tag || "Pricing"} className={cn("relative py-[var(--section-space)] text-foreground", className)}>
    <div className="mx-auto w-[var(--container)]">
      <div className="flex flex-col items-start text-left">
        {tag && (
          <div className="studio-tag">
            <div aria-hidden="true" className="studio-tag-line" />
            <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">{tag}</p>
          </div>
        )}
        <TwoToneSweepTitle
          title={title}
          muted={titleMuted}
          className="mt-4 text-[length:var(--text-h1)] font-normal leading-[1.06] tracking-[var(--heading-tracking)]"
        />
        {description && <p className="mt-4 max-w-[34rem] text-balance text-[length:var(--text-body-lg)] text-muted-foreground">{description}</p>}
      </div>

      <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 gap-5 lg:grid-cols-[repeat(auto-fit,minmax(16rem,1fr))]">
        {items.map((plan, i) => {
          const featured = i === 1 && items.length === 3;
          return (
            <AppearOnScroll key={plan.title + i} variant="slide-up" delay={i * 0.09} className="h-full">
              <div
                className={cn(
                  "kit-card kit-card-sheen flex h-full flex-col gap-5 p-7 lg:p-8 transition-[transform,box-shadow] duration-500 hover:-translate-y-1",
                  featured &&
                    "shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_44%,transparent),inset_0_1px_0_0_color-mix(in_srgb,var(--titanium-highlight)_32%,transparent),0_32px_80px_-36px_rgba(0,0,0,0.92)]",
                )}
              >
                {featured && (
                  <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 h-px opacity-100" />
                )}

                <div className="flex items-center justify-between">
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">{plan.title}</h3>
                  {featured && (
                    <span className="size-2 rounded-full bg-accent animate-signal-dot" aria-hidden="true" />
                  )}
                </div>

                <div className="flex flex-wrap items-baseline gap-x-2">
                  <p className="whitespace-nowrap text-[length:var(--text-h1)] font-normal leading-[1.08] tracking-[var(--heading-tracking)] text-foreground tabular-nums">
                    {plan.price}
                  </p>
                  {plan.unit && <p className="whitespace-nowrap text-[length:var(--text-small)] text-muted-foreground">{plan.unit}</p>}
                </div>

                {plan.description && (
                  <p className="text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                    {plan.description}
                  </p>
                )}

                <a
                  href={primaryButton.href}
                  className={cn(
                    featured ? "btn-primary" : "btn-secondary",
                    "mt-1 inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)]",
                  )}
                >
                  {primaryButton.text}
                  <ArrowRight aria-hidden="true" strokeWidth={1.65} className="size-3.5" />
                </a>

                {plan.features && plan.features.length > 0 && (
                  <>
                    <div aria-hidden="true" className="my-1 h-px w-full bg-border/80" />
                    <ul className="flex flex-col gap-3">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5">
                          <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-accent" strokeWidth={1.75} />
                          <p className="text-[length:var(--text-body)] text-foreground/85">{feature}</p>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </AppearOnScroll>
          );
        })}
      </div>
    </div>
  </section>
);

export default PricingHairlineCards;
