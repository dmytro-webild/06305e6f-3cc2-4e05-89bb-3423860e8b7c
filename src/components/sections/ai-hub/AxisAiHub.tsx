"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  Check,
  CreditCard,
  Gauge,
  KeyRound,
  LayoutDashboard,
  LogIn,
  Receipt,
  RefreshCw,
  Search,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type AiModelItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  capabilities: string[];
  monthlyPrice: string;
  yearlyPrice: string;
  yearlyTotal?: string;
  usageLimit: string;
  usagePercent?: number;
  featured?: boolean;
};

export type AiHubPortalUrls = {
  login: string;
  checkout: string;
  dashboard: string;
  usage: string;
  billing: string;
  apiKeys: string;
  renewal: string;
};

type PortalControlItem = {
  id: string;
  title: string;
  description: string;
  actionLabel: string;
  hrefKey: keyof AiHubPortalUrls;
  icon: LucideIcon;
};

export type AxisAiHubProps = {
  tag?: string;
  title?: string;
  titleMuted?: string;
  description?: string;
  models?: AiModelItem[];
  portalUrls?: Partial<AiHubPortalUrls>;
  yearlyBadge?: string;
  getApiAccessLabel?: string;
  buildForMeLabel?: string;
  buildForMeHref?: string;
  portalTag?: string;
  portalTitle?: string;
  portalTitleMuted?: string;
  portalNote?: string;
  ariaLabel?: string;
  className?: string;
};

const DEFAULT_PORTAL_URLS: AiHubPortalUrls = {
  login: "#contact",
  checkout: "#contact",
  dashboard: "#contact",
  usage: "#contact",
  billing: "#contact",
  apiKeys: "#contact",
  renewal: "#contact",
};

const DEFAULT_MODELS: AiModelItem[] = [
  {
    id: "axis-nova-pro",
    name: "AXIS Nova Pro",
    category: "Reasoning",
    description:
      "Multi-step analysis, structured planning, and crisp long-context synthesis for complex business workflows.",
    imageSrc:
      "photo://dark minimalist futuristic obsidian glass sphere floating with warm golden light",
    imageAlt: "Dark obsidian glass sphere illuminated by warm champagne light",
    capabilities: ["Deep Reasoning", "128K Context", "Structured JSON", "Tool Calling"],
    monthlyPrice: "$49",
    yearlyPrice: "$39",
    yearlyTotal: "$468 / yr",
    usageLimit: "2M tokens / mo",
    usagePercent: 72,
    featured: true,
  },
  {
    id: "axis-vision-ultra",
    name: "AXIS Vision Ultra",
    category: "Multimodal",
    description:
      "Reads charts, layouts, product photos, and scanned documents with fast structured extraction.",
    imageSrc:
      "photo://abstract dark prism light refraction gold and obsidian studio photography",
    imageAlt: "Dark glass prism refracting warm golden light rays in a black studio",
    capabilities: ["Image Analysis", "Document OCR", "Layout Review", "Chart Reading"],
    monthlyPrice: "$69",
    yearlyPrice: "$55",
    yearlyTotal: "$660 / yr",
    usageLimit: "1.5M tokens / mo",
    usagePercent: 60,
  },
  {
    id: "axis-code-engine",
    name: "AXIS Code Engine",
    category: "Coding",
    description:
      "Purpose-tuned model for full-stack generation, debugging, refactors, and automated code review pipelines.",
    imageSrc:
      "photo://sleek dark minimalist workstation monitor glowing warm amber light abstract",
    imageAlt: "Minimalist dark workstation glowing with subtle warm amber accents",
    capabilities: ["Code Generation", "PR Review", "Test Suites", "Refactoring"],
    monthlyPrice: "$59",
    yearlyPrice: "$47",
    yearlyTotal: "$564 / yr",
    usageLimit: "3M tokens / mo",
    usagePercent: 80,
  },
  {
    id: "axis-voice-studio",
    name: "AXIS Voice Studio",
    category: "Voice & Audio",
    description:
      "Low-latency speech synthesis, call transcription, and multilingual voice routing for customer support.",
    imageSrc:
      "photo://luxury brushed black and gold acoustic sound wave sculpture dark background",
    imageAlt: "Brushed black and champagne metallic acoustic wave sculpture",
    capabilities: ["Low-Latency Voice", "Transcription", "Speaker Tags", "Multilingual"],
    monthlyPrice: "$79",
    yearlyPrice: "$63",
    yearlyTotal: "$756 / yr",
    usageLimit: "400 audio hrs / mo",
    usagePercent: 52,
  },
  {
    id: "axis-render-flux",
    name: "AXIS Render Flux",
    category: "Image & Video",
    description:
      "Generate campaign imagery, product mockups, and clean brand-matched visual concepts on demand.",
    imageSrc:
      "photo://cinematic dark bronze liquid metal sculptural wave studio lighting",
    imageAlt: "Dark bronze liquid metal wave under studio lighting",
    capabilities: ["High-Res Imagery", "Style Control", "Batch Renders", "Upscaling"],
    monthlyPrice: "$89",
    yearlyPrice: "$71",
    yearlyTotal: "$852 / yr",
    usageLimit: "1,200 renders / mo",
    usagePercent: 66,
  },
  {
    id: "axis-agent-flow",
    name: "AXIS Agent Flow",
    category: "Reasoning",
    description:
      "Fast orchestration model built to route inquiries, call external apps, and automate recurring handoffs.",
    imageSrc:
      "photo://futuristic dark architectural glass corridor warm champagne light reflections",
    imageAlt: "Dark architectural glass corridor with warm champagne reflections",
    capabilities: ["Fast Routing", "Function Calls", "Low Latency", "Webhooks"],
    monthlyPrice: "$39",
    yearlyPrice: "$31",
    yearlyTotal: "$372 / yr",
    usageLimit: "5M tokens / mo",
    usagePercent: 86,
  },
];

const PORTAL_CONTROLS: PortalControlItem[] = [
  {
    id: "usage-tracking",
    title: "Usage Tracking",
    description:
      "Monitor requests, token consumption, and remaining monthly limits across every model.",
    actionLabel: "Open usage",
    hrefKey: "usage",
    icon: Activity,
  },
  {
    id: "billing-history",
    title: "Billing History",
    description:
      "Download past invoices, inspect payment receipts, and review subscription cycles.",
    actionLabel: "View billing",
    hrefKey: "billing",
    icon: Receipt,
  },
  {
    id: "key-generation",
    title: "Key Generation",
    description:
      "Create, label, scope, and rotate private API keys inside your account console.",
    actionLabel: "Manage keys",
    hrefKey: "apiKeys",
    icon: KeyRound,
  },
  {
    id: "renewal-controls",
    title: "Renewal Controls",
    description:
      "Switch between monthly and yearly billing, adjust limits, or manage auto-renewal.",
    actionLabel: "Manage renewal",
    hrefKey: "renewal",
    icon: RefreshCw,
  },
];

const isExternalHttpUrl = (href: string): boolean => /^https?:\/\//i.test(href);

const buildCheckoutHref = (
  baseHref: string,
  modelId: string,
  billing: "monthly" | "yearly",
): string => {
  if (!isExternalHttpUrl(baseHref)) return baseHref;
  try {
    const url = new URL(baseHref);
    url.searchParams.set("model", modelId);
    url.searchParams.set("billing", billing);
    return url.toString();
  } catch {
    return baseHref;
  }
};

const getLinkProps = (href: string) =>
  isExternalHttpUrl(href)
    ? { target: "_blank" as const, rel: "noopener noreferrer" }
    : {};

const AxisAiHub = ({
  tag = "AXIS AI Hub",
  title = "Searchable AI models,",
  titleMuted = "built for private API access.",
  description = "Browse models by capability, compare monthly and yearly plans, and reach out through the contact section for API access or a custom build until external portal links are connected.",
  models = DEFAULT_MODELS,
  portalUrls,
  yearlyBadge = "Save 20%",
  getApiAccessLabel = "Get API Access",
  buildForMeLabel = "Build It For Me",
  buildForMeHref = "#contact",
  portalTag = "Client Portal & API Console",
  portalTitle = "One private portal for billing,",
  portalTitleMuted = "usage tracking, and API keys.",
  portalNote = "Login, checkout, usage, billing, key generation, and renewal links currently route to the contact section until external client portal URLs are connected.",
  ariaLabel,
  className,
}: AxisAiHubProps) => {
  const reduce = useReducedMotion();
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");

  const resolvedUrls: AiHubPortalUrls = useMemo(
    () => ({ ...DEFAULT_PORTAL_URLS, ...portalUrls }),
    [portalUrls],
  );

  const categories = useMemo(() => {
    const unique = Array.from(new Set(models.map((item) => item.category)));
    return ["All", ...unique];
  }, [models]);

  const filteredModels = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return models.filter((model) => {
      const matchesCategory =
        selectedCategory === "All" || model.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      return (
        model.name.toLowerCase().includes(normalized) ||
        model.category.toLowerCase().includes(normalized) ||
        model.description.toLowerCase().includes(normalized) ||
        model.capabilities.some((cap) => cap.toLowerCase().includes(normalized))
      );
    });
  }, [models, query, selectedCategory]);

  const resetFilters = () => {
    setQuery("");
    setSelectedCategory("All");
  };

  return (
    <section
      aria-label={ariaLabel ?? tag ?? "AXIS AI Hub"}
      className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}
    >
      {/* Ambient studio champagne glow anchoring the hub */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/4 -z-10 mx-auto h-[34rem] max-w-[68rem] opacity-25"
        style={{
          background:
            "radial-gradient(50% 48% at 50% 45%, color-mix(in srgb, var(--accent) 42%, transparent) 0%, color-mix(in srgb, var(--studio-glow-mid) 16%, transparent) 42%, transparent 74%)",
        }}
      />

      <div className="mx-auto w-[var(--container)]">
        {/* Asymmetric editorial section header */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col items-start">
            {tag && (
              <div className="studio-tag">
                <div aria-hidden="true" className="studio-tag-line" />
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-accent animate-signal-dot"
                />
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
                  {tag}
                </p>
              </div>
            )}
            <TwoToneSweepTitle
              title={title}
              muted={titleMuted}
              className="mt-4 max-w-[44rem] text-[length:var(--text-h1)] font-normal leading-[1.06] tracking-[var(--heading-tracking)]"
            />
          </div>

          <div className="flex max-w-[26rem] flex-col items-start gap-5 lg:items-end lg:text-right">
            {description && (
              <p className="text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground">
                {description}
              </p>
            )}
            <div className="flex flex-wrap items-center gap-2.5 lg:justify-end">
              <a
                href={resolvedUrls.login}
                {...getLinkProps(resolvedUrls.login)}
                className="btn-secondary inline-flex h-10 items-center gap-2 rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)]"
              >
                <LogIn className="size-3.5 text-accent" strokeWidth={1.75} aria-hidden />
                Customer Login
              </a>
              <a
                href={resolvedUrls.dashboard}
                {...getLinkProps(resolvedUrls.dashboard)}
                className="btn-secondary inline-flex h-10 items-center gap-2 rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)]"
              >
                <LayoutDashboard className="size-3.5 text-accent" strokeWidth={1.75} aria-hidden />
                API Dashboard
              </a>
            </div>
          </div>
        </div>

        {/* Search, category filter, and billing cycle toolbar */}
        <AppearOnScroll variant="fade" className="mt-[clamp(2.25rem,3.5vw,3.25rem)]">
          <div className="kit-card relative overflow-hidden p-4 sm:p-5 lg:p-6">
            <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 h-px opacity-75" />

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              {/* Search input */}
              <div className="relative flex-1 lg:max-w-[28rem]">
                <Search
                  className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-accent/85"
                  strokeWidth={1.65}
                  aria-hidden
                />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search models, capabilities, or use cases..."
                  aria-label="Search AI models"
                  className="kit-card h-11 w-full rounded-[var(--radius-button)] pl-11 pr-10 text-[length:var(--text-small)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/70 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)] [&::-webkit-search-cancel-button]:hidden [&::-webkit-search-decoration]:hidden"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 flex size-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"
                  >
                    <X className="size-3.5" strokeWidth={1.75} aria-hidden />
                  </button>
                )}
              </div>

              {/* Monthly / Yearly billing switch */}
              <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                <div
                  role="tablist"
                  aria-label="Subscription billing cycle"
                  className="relative inline-flex items-center rounded-full bg-background/70 p-1 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_14%,transparent)]"
                >
                  {(["monthly", "yearly"] as const).map((cycle) => {
                    const active = billing === cycle;
                    return (
                      <button
                        key={cycle}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setBilling(cycle)}
                        className={cn(
                          "relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 text-[length:var(--text-small)] font-medium transition-colors duration-300",
                          active ? "text-primary-foreground" : "text-foreground/75 hover:text-foreground",
                        )}
                      >
                        {active && (
                          <motion.span
                            layoutId="axis-hub-billing-pill"
                            transition={
                              reduce
                                ? { duration: 0 }
                                : { type: "spring", stiffness: 360, damping: 32 }
                            }
                            className="absolute inset-0 -z-10 rounded-full bg-gradient-to-b from-[var(--titanium-highlight)] to-primary shadow-[0_6px_18px_-6px_color-mix(in_srgb,var(--accent)_55%,transparent)]"
                          />
                        )}
                        <span className="capitalize">{cycle}</span>
                        {cycle === "yearly" && yearlyBadge && (
                          <span
                            className={cn(
                              "rounded-full px-1.5 py-0.5 text-[0.65rem] font-medium uppercase leading-none tracking-[0.06em]",
                              active
                                ? "bg-background/18 text-primary-foreground"
                                : "bg-accent/16 text-accent",
                            )}
                          >
                            {yearlyBadge}
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Category filter strip */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border/60 pt-4">
              <div className="flex flex-wrap items-center gap-2">
                {categories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      aria-pressed={active}
                      className={cn(
                        "relative z-10 cursor-pointer rounded-full px-3.5 py-1.5 text-[length:var(--text-small)] transition-colors duration-300",
                        active
                          ? "text-foreground"
                          : "text-muted-foreground hover:text-foreground/90",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="axis-hub-category-pill"
                          transition={
                            reduce
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 380, damping: 34 }
                          }
                          className="absolute inset-0 -z-10 rounded-full bg-accent/16 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_42%,transparent)]"
                        />
                      )}
                      {category}
                    </button>
                  );
                })}
              </div>

              <p
                aria-live="polite"
                className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground tabular-nums"
              >
                {filteredModels.length} {filteredModels.length === 1 ? "model" : "models"}
              </p>
            </div>
          </div>
        </AppearOnScroll>

        {/* Searchable AI Model Cards Grid */}
        <div className="mt-6">
          <motion.div
            layout={!reduce}
            className="relative grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {filteredModels.map((model, idx) => {
                const displayPrice =
                  billing === "monthly" ? model.monthlyPrice : model.yearlyPrice;
                const alternateLabel =
                  billing === "monthly"
                    ? `or ${model.yearlyPrice}/mo yearly`
                    : model.yearlyTotal
                      ? `${model.yearlyTotal} · ${model.monthlyPrice}/mo monthly`
                      : `${model.monthlyPrice}/mo monthly`;
                const checkoutHref = buildCheckoutHref(
                  resolvedUrls.checkout,
                  model.id,
                  billing,
                );

                return (
                  <motion.article
                    key={model.id}
                    layout={!reduce}
                    initial={reduce ? undefined : { opacity: 0, y: 18, scale: 0.985 }}
                    animate={reduce ? undefined : { opacity: 1, y: 0, scale: 1 }}
                    exit={
                      reduce
                        ? undefined
                        : {
                            opacity: 0,
                            y: -12,
                            scale: 0.98,
                            transition: { duration: 0.22, delay: 0, ease: [0.4, 0, 1, 1] },
                          }
                    }
                    whileHover={
                      reduce
                        ? undefined
                        : { y: -4, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }
                    }
                    transition={{
                      duration: reduce ? 0 : 0.45,
                      delay: reduce ? 0 : Math.min(idx * 0.05, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className={cn(
                      "kit-card kit-card-sheen group flex h-full flex-col overflow-hidden transition-shadow duration-500",
                      model.featured &&
                        "shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_42%,transparent),inset_0_1px_0_0_color-mix(in_srgb,var(--titanium-highlight)_30%,transparent),0_30px_76px_-36px_rgba(0,0,0,0.92)]",
                    )}
                  >
                      <div
                        aria-hidden="true"
                        className={cn(
                          "studio-hairline absolute inset-x-0 top-0 z-10 h-px transition-opacity duration-500",
                          model.featured ? "opacity-95" : "opacity-40 group-hover:opacity-85",
                        )}
                      />

                      {/* Model visual frame */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-deep">
                        <Media
                          src={model.imageSrc}
                          alt={model.imageAlt}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-700 ease-out [filter:saturate(0.82)_contrast(1.06)_brightness(0.88)] group-hover:scale-105 group-hover:[filter:saturate(0.98)_contrast(1.08)_brightness(0.95)]"
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, color-mix(in srgb, var(--background) 18%, transparent) 0%, transparent 45%, color-mix(in srgb, var(--background) 88%, transparent) 100%)",
                          }}
                        />

                        <div className="pointer-events-none absolute inset-x-0 top-0 flex items-center justify-between p-4">
                          <span className="kit-chip inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] backdrop-blur-md">
                            {model.featured && (
                              <Sparkles className="size-3" strokeWidth={1.75} aria-hidden />
                            )}
                            {model.category}
                          </span>
                          <span className="rounded-full bg-background/65 px-2.5 py-1 text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-foreground/80 backdrop-blur-md tabular-nums shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_14%,transparent)]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>
                      </div>

                      {/* Card details */}
                      <div className="flex flex-1 flex-col gap-5 p-6 lg:p-7">
                        <div className="flex flex-col gap-2">
                          <h3 className="text-[length:var(--text-h3)] font-medium leading-tight text-foreground">
                            {model.name}
                          </h3>
                          <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                            {model.description}
                          </p>
                        </div>

                        {/* Capabilities chips */}
                        <ul className="flex flex-wrap gap-1.5" aria-label={`${model.name} capabilities`}>
                          {model.capabilities.map((capability) => (
                            <li
                              key={`${model.id}-${capability}`}
                              className="inline-flex items-center gap-1 rounded-full bg-foreground/[0.035] px-2.5 py-1 text-[length:var(--text-label)] leading-none text-foreground/85 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_12%,transparent)]"
                            >
                              <Check className="size-2.5 text-accent" strokeWidth={2.25} aria-hidden />
                              {capability}
                            </li>
                          ))}
                        </ul>

                        {/* Editable pricing & usage limits panel */}
                        <div className="rounded-[calc(var(--radius-button)+0.125rem)] bg-background/55 p-4 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_10%,transparent)]">
                          <div className="flex items-baseline justify-between gap-2">
                            <div className="flex items-baseline gap-1.5 overflow-hidden">
                              <AnimatePresence mode="wait" initial={false}>
                                <motion.span
                                  key={`${model.id}-${billing}-${displayPrice}`}
                                  initial={reduce ? undefined : { opacity: 0, y: 8 }}
                                  animate={reduce ? undefined : { opacity: 1, y: 0 }}
                                  exit={reduce ? undefined : { opacity: 0, y: -8 }}
                                  transition={{ duration: reduce ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
                                  className="text-[length:var(--text-h2)] font-normal leading-none tracking-[var(--heading-tracking)] text-foreground tabular-nums"
                                >
                                  {displayPrice}
                                </motion.span>
                              </AnimatePresence>
                              <span className="text-[length:var(--text-small)] text-muted-foreground">
                                / mo
                              </span>
                            </div>
                            <span className="text-[length:var(--text-label)] uppercase tracking-[0.08em] text-accent">
                              {billing === "yearly" ? "Yearly" : "Monthly"}
                            </span>
                          </div>

                          <p className="mt-1.5 text-[length:var(--text-label)] text-muted-foreground tabular-nums">
                            {alternateLabel}
                          </p>

                          <div className="mt-3.5 border-t border-border/60 pt-3">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-[length:var(--text-label)] uppercase tracking-[0.08em] text-muted-foreground">
                                <Gauge className="size-3.5 text-accent" strokeWidth={1.65} aria-hidden />
                                Usage limit
                              </span>
                              <span className="text-[length:var(--text-small)] font-medium text-foreground/90 tabular-nums">
                                {model.usageLimit}
                              </span>
                            </div>
                            <div
                              aria-hidden="true"
                              className="mt-2 h-1 w-full overflow-hidden rounded-full bg-foreground/10"
                            >
                              <motion.div
                                initial={reduce ? false : { scaleX: 0 }}
                                whileInView={{ scaleX: (model.usagePercent ?? 70) / 100 }}
                                viewport={{ once: true, amount: 0.4 }}
                                transition={{
                                  duration: reduce ? 0 : 0.9,
                                  delay: reduce ? 0 : 0.12 + idx * 0.04,
                                  ease: [0.16, 1, 0.3, 1],
                                }}
                                className="h-full w-full origin-left rounded-full bg-gradient-to-r from-accent to-[var(--titanium-highlight)]"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Required dual CTA buttons */}
                        <div className="mt-auto flex flex-col gap-2.5 pt-1">
                          <a
                            href={checkoutHref}
                            {...getLinkProps(checkoutHref)}
                            className="btn-primary inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)]"
                          >
                            {getApiAccessLabel}
                            <ArrowUpRight className="size-4" strokeWidth={1.75} aria-hidden />
                          </a>
                          <a
                            href={buildForMeHref}
                            className="btn-secondary inline-flex h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] px-4 text-[length:var(--text-small)]"
                          >
                            {buildForMeLabel}
                            <ArrowRight className="size-3.5" strokeWidth={1.65} aria-hidden />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
            </AnimatePresence>
          </motion.div>

          <AnimatePresence>
            {filteredModels.length === 0 && (
              <motion.div
                key="empty-state"
                initial={reduce ? undefined : { opacity: 0, y: 12 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                className="kit-card flex flex-col items-center justify-center gap-4 px-6 py-14 text-center"
              >
                <Search className="size-6 text-accent/80" strokeWidth={1.5} aria-hidden />
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">
                    No matching models found
                  </h3>
                  <p className="text-[length:var(--text-body)] text-muted-foreground">
                    Try a different keyword or clear the active category filter.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="btn-secondary mt-1 inline-flex h-10 items-center rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  Reset filters
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* External Client Portal & Private API Management Controls */}
        <AppearOnScroll variant="fade" delay={0.08} className="mt-8">
          <div className="kit-card kit-card-sheen relative overflow-hidden p-7 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_32%,transparent),inset_0_1px_0_0_color-mix(in_srgb,var(--titanium-highlight)_26%,transparent),0_28px_72px_-36px_rgba(0,0,0,0.92)] lg:p-10">
            <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 h-px opacity-90" />

            <div className="flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
              <div className="flex flex-col items-start">
                <div className="studio-tag">
                  <div aria-hidden="true" className="studio-tag-line" />
                  <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
                    {portalTag}
                  </p>
                </div>
                <h3 className="mt-4 max-w-[38rem] text-[length:var(--text-h2)] font-normal leading-[1.12] tracking-[var(--heading-tracking)] text-foreground">
                  {portalTitle}{" "}
                  {portalTitleMuted && (
                    <span className="text-muted-foreground">{portalTitleMuted}</span>
                  )}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={resolvedUrls.login}
                  {...getLinkProps(resolvedUrls.login)}
                  className="btn-primary inline-flex h-11 items-center gap-2 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <LogIn className="size-4" strokeWidth={1.75} aria-hidden />
                  Customer Login
                </a>
                <a
                  href={resolvedUrls.checkout}
                  {...getLinkProps(resolvedUrls.checkout)}
                  className="btn-secondary inline-flex h-11 items-center gap-2 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <CreditCard className="size-4 text-accent" strokeWidth={1.65} aria-hidden />
                  Subscription Checkout
                </a>
                <a
                  href={resolvedUrls.dashboard}
                  {...getLinkProps(resolvedUrls.dashboard)}
                  className="btn-secondary inline-flex h-11 items-center gap-2 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <LayoutDashboard className="size-4 text-accent" strokeWidth={1.65} aria-hidden />
                  API Management Dashboard
                </a>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 border-t border-border/60 pt-8 sm:grid-cols-2 lg:grid-cols-4">
              {PORTAL_CONTROLS.map((control, idx) => {
                const Icon = control.icon;
                const href = resolvedUrls[control.hrefKey];
                return (
                  <motion.a
                    key={control.id}
                    href={href}
                    {...getLinkProps(href)}
                    initial={reduce ? undefined : { opacity: 0, y: 14 }}
                    whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.35 }}
                    whileHover={
                      reduce
                        ? undefined
                        : { y: -2, transition: { duration: 0.25, ease: [0.16, 1, 0.3, 1] } }
                    }
                    transition={{
                      duration: reduce ? 0 : 0.55,
                      delay: reduce ? 0 : idx * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="kit-card group flex flex-col gap-4 rounded-[var(--radius-image)] p-5 transition-shadow duration-300 hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_42%,transparent)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-[0.625rem] bg-accent/14 text-accent shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_32%,transparent)] transition-transform duration-300 group-hover:scale-105">
                        <Icon className="size-4" strokeWidth={1.75} aria-hidden />
                      </span>
                      <ArrowUpRight
                        className="size-4 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        strokeWidth={1.75}
                        aria-hidden
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <h4 className="text-[length:var(--text-body)] font-medium text-foreground">
                        {control.title}
                      </h4>
                      <p className="text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                        {control.description}
                      </p>
                    </div>

                    <span className="mt-auto inline-flex items-center gap-1.5 pt-1 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
                      {control.actionLabel}
                    </span>
                  </motion.a>
                );
              })}
            </div>

            {portalNote && (
              <p className="mt-6 text-[length:var(--text-small)] text-muted-foreground">
                {portalNote}
              </p>
            )}
          </div>
        </AppearOnScroll>
      </div>
    </section>
  );
};

export default AxisAiHub;
