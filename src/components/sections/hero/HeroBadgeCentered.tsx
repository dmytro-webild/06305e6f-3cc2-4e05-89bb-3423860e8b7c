"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, ArrowUpRight, Maximize2, MessageCircle } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import AnimatedRobotStage from "@/components/hero/AnimatedRobotStage";
import TemplatePreviewModal, {
  type TemplatePreviewItem,
} from "@/components/hero/TemplatePreviewModal";
import TemplateVideo from "@/components/hero/TemplateVideo";
import Media from "@/components/kit/Media";
import { isVideoSrc } from "@/components/kit/mediaSrc";
import { useEnquiryModal } from "@/components/contact/enquiryModalState";
import { buildWhatsAppHref } from "@/utils/enquiryConfig";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Button = { text: string; href: string };
type WhatsAppButton = { text: string; href?: string };
type HeroImage = TemplatePreviewItem;

type HeroBadgeCenteredProps = {
  badge?: { label?: string; text: string; href?: string };
  title?: string;
  titleMuted?: string;
  description?: string;
  primaryButton?: Button;
  secondaryButton?: Button;
  whatsappButton?: WhatsAppButton;
  images?: HeroImage[];
  introDelay?: number;
  ariaLabel?: string;
  className?: string;
};

const HeroBadgeCentered = ({
  badge = { label: "Studio", text: "Custom web design and development", href: "#services" },
  title = "Websites built to win more work",
  titleMuted,
  description = "Fast, clear websites built to grow your business. Send your project details by email or WhatsApp.",
  primaryButton = { text: "Send project details", href: "#contact" },
  secondaryButton = { text: "View pricing", href: "#pricing" },
  whatsappButton,
  images = [],
  introDelay = 0,
  ariaLabel,
  className,
}: HeroBadgeCenteredProps) => {
  const reduce = useReducedMotion();
  const [previewIndex, setPreviewIndex] = useState<number | null>(null);
  const enquiryModal = useEnquiryModal();
  const resolvedWhatsAppHref = whatsappButton?.href ?? buildWhatsAppHref();

  const fadeUp = (step: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 1.05,
            ease: [0.16, 1, 0.3, 1] as const,
            delay: introDelay + step * 0.11,
          },
        };

  return (
    <section
      aria-label={ariaLabel ?? title}
      className={cn("relative flex flex-col overflow-x-clip bg-background", className)}
    >
      {/* Full-viewport asymmetric studio hero matching reference composition */}
      <div className="relative flex min-h-[min(100svh,56rem)] w-full items-end lg:items-center">
        {/* Right-anchored pure-2D animated robot stage */}
        <AnimatedRobotStage className="absolute inset-0 h-full w-full" />

        {/* Left-anchored editorial content inside obsidian negative space */}
        <div className="relative z-10 mx-auto w-[var(--container)] pb-14 pt-[clamp(22rem,92vw,30rem)] lg:pb-20 lg:pt-32">
          <div className="flex max-w-[35rem] flex-col items-start text-left">
            {badge?.text && (
              <motion.a
                href={badge.href ?? "#"}
                {...fadeUp(0)}
                className="group inline-flex max-w-full items-center gap-2.5 rounded-full bg-card/70 py-1.5 pl-1.5 pr-3.5 backdrop-blur-md shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_14%,transparent)] transition-[border-color,box-shadow] duration-300 hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_42%,transparent)]"
              >
                {badge.label && (
                  <div className="kit-chip inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-accent animate-signal-dot"
                    />
                    <p className="text-[length:var(--text-label)] uppercase leading-tight tracking-[var(--label-tracking)]">
                      {badge.label}
                    </p>
                  </div>
                )}
                <p className="min-w-0 truncate text-[length:var(--text-small)] leading-tight text-foreground/90">
                  {badge.text}
                </p>
                <ArrowRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="size-3.5 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-0.5"
                />
              </motion.a>
            )}

            <TwoToneSweepTitle
              tag="h1"
              title={title}
              muted={titleMuted}
              delay={introDelay}
              className="mt-7 w-full text-[length:var(--text-display)] font-normal leading-[1.04] tracking-[var(--heading-tracking)] text-foreground"
            />

            {/* Minimal pure-2D hairline accent echoing the visor horizon wave */}
            <motion.div
              aria-hidden="true"
              {...(reduce
                ? {}
                : {
                    initial: { scaleX: 0, opacity: 0 },
                    animate: { scaleX: 1, opacity: 1 },
                    transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const, delay: introDelay + 0.35 },
                  })}
              className="mt-6 flex origin-left items-center gap-3"
            >
              <div className="h-px w-20 bg-gradient-to-r from-accent via-foreground/70 to-transparent" />
              <div className="flex items-center gap-1">
                {[0.38, 0.72, 1, 0.58, 0.32].map((h, idx) => (
                  <motion.span
                    key={idx}
                    animate={
                      reduce
                        ? undefined
                        : { scaleY: [0.45, h, 0.38, Math.min(1, h * 0.9), 0.45] }
                    }
                    transition={{
                      duration: 2.1 + idx * 0.24,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: idx * 0.14,
                    }}
                    className="h-3.5 w-[1.5px] origin-center rounded-full bg-accent/80"
                  />
                ))}
              </div>
              <div className="h-px w-10 bg-gradient-to-r from-accent/40 to-transparent" />
            </motion.div>

            {description && (
              <motion.p
                {...fadeUp(1)}
                className="mt-6 max-w-[30rem] text-balance text-[length:var(--text-body-lg)] leading-relaxed text-muted-foreground"
              >
                {description}
              </motion.p>
            )}

            {(primaryButton || secondaryButton || whatsappButton) && (
              <motion.div
                {...fadeUp(2)}
                className="mt-9 flex flex-col items-start gap-3"
              >
                {(primaryButton || secondaryButton) && (
                  <div className="flex flex-wrap items-center justify-start gap-3">
                    {primaryButton && (
                      <a
                        href={primaryButton.href}
                        onClick={(e) => {
                          if (enquiryModal && primaryButton.href === "#contact") {
                            e.preventDefault();
                            enquiryModal.openEnquiry();
                          }
                        }}
                        className="btn-primary inline-flex h-12 items-center gap-2 rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)]"
                      >
                        {primaryButton.text}
                        <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
                      </a>
                    )}
                    {secondaryButton && (
                      <a
                        href={secondaryButton.href}
                        className="btn-secondary inline-flex h-12 items-center rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)]"
                      >
                        {secondaryButton.text}
                      </a>
                    )}
                  </div>
                )}
                {whatsappButton && (
                  <a
                    href={resolvedWhatsAppHref ?? "#contact"}
                    {...(resolvedWhatsAppHref
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="btn-secondary group inline-flex h-11 items-center gap-2.5 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                  >
                    <MessageCircle
                      aria-hidden="true"
                      strokeWidth={1.7}
                      className="size-4 text-accent transition-colors duration-300 group-hover:text-primary-foreground"
                    />
                    <span>{whatsappButton.text}</span>
                    <ArrowUpRight
                      aria-hidden="true"
                      strokeWidth={1.65}
                      className="size-3.5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                    />
                  </a>
                )}
              </motion.div>
            )}
          </div>
        </div>

        {/* Subtle vertical scroll cue hairline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-24 right-[var(--gutter)] z-10 hidden flex-col items-center gap-2 lg:flex"
        >
          <div className="relative h-14 w-px overflow-hidden bg-foreground/15">
            <div className="absolute inset-0 bg-gradient-to-b from-accent via-foreground to-transparent animate-scroll-line" />
          </div>
        </div>
      </div>

      {/* Smooth pure-2D infinite showcase strip (replaces old 3D CSS cylinder) */}
      {images.length > 0 && (
        <motion.div
          {...(reduce
            ? {}
            : {
                initial: { opacity: 0, y: 16 },
                animate: { opacity: 1, y: 0 },
                transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: introDelay + 0.45 },
              })}
          className="relative z-10 w-full border-y border-border/60 bg-background/60 py-5 backdrop-blur-md"
        >
          <div
            className="relative w-full overflow-hidden"
            style={{
              maskImage:
                "linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)",
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, #000 8%, #000 92%, transparent 100%)",
            }}
          >
            <div
              className={cn(
                "flex w-max animate-marquee-horizontal hover:[animation-play-state:paused]",
                previewIndex !== null && "[animation-play-state:paused]",
              )}
            >
              {[0, 1].map((copyIdx) => (
                <div
                  key={`marquee-copy-${copyIdx}`}
                  aria-hidden={copyIdx === 1 || undefined}
                  className="flex shrink-0 gap-4 pr-4"
                >
                  {images.map((image, idx) => {
                    const videoSrc =
                      image.previewSrc && isVideoSrc(image.previewSrc)
                        ? image.previewSrc
                        : isVideoSrc(image.imageSrc)
                          ? image.imageSrc
                          : undefined;
                    const posterSrc = isVideoSrc(image.imageSrc) ? undefined : image.imageSrc;
                    const mediaClassName =
                      "h-full w-full object-cover opacity-85 transition-[transform,opacity,filter] duration-700 [filter:saturate(0.75)_contrast(1.04)_brightness(0.86)] group-hover:scale-105 group-hover:opacity-100 group-hover:[filter:saturate(1)_contrast(1.06)_brightness(0.98)]";

                    return (
                    <button
                      key={`${copyIdx}-${image.imageSrc}-${idx}`}
                      type="button"
                      tabIndex={copyIdx === 1 ? -1 : undefined}
                      onClick={() => setPreviewIndex(idx)}
                      aria-label={
                        image.category
                          ? `Preview ${image.category} template`
                          : `Preview template ${idx + 1}`
                      }
                      className="kit-card-sheen group relative h-[9.5rem] w-[16rem] shrink-0 cursor-pointer overflow-hidden rounded-[var(--radius-image)] bg-card text-left shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_12%,transparent)] transition-shadow duration-500 hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_48%,transparent)] focus-visible:outline-none focus-visible:shadow-[inset_0_0_0_1px_var(--accent)] sm:h-[11rem] sm:w-[19rem]"
                    >
                      {videoSrc ? (
                        <TemplateVideo
                          src={videoSrc}
                          poster={posterSrc}
                          alt={image.imageAlt ?? "Website template preview"}
                          ariaHidden={copyIdx === 1}
                          posterLoading={copyIdx === 0 && idx < 4 ? "eager" : "lazy"}
                          paused={previewIndex !== null}
                          className={mediaClassName}
                        />
                      ) : (
                        <Media
                          src={image.imageSrc}
                          alt={image.imageAlt ?? "Website template preview"}
                          loading={copyIdx === 0 && idx < 4 ? "eager" : "lazy"}
                          decoding="async"
                          className={mediaClassName}
                        />
                      )}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/88 via-background/18 to-transparent opacity-75 transition-opacity duration-500 group-hover:opacity-95"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-3">
                        <div className="min-w-0">
                          {image.category && (
                            <p className="truncate text-[length:var(--text-label)] uppercase leading-tight tracking-[var(--label-tracking)] text-accent">
                              {image.category}
                            </p>
                          )}
                        </div>
                        <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-card/80 text-foreground/90 backdrop-blur-md shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_18%,transparent)] transition-all duration-300 group-hover:bg-accent group-hover:text-accent-foreground">
                          <Maximize2 className="size-3.5" strokeWidth={1.75} aria-hidden />
                        </span>
                      </div>
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_12%,transparent)] transition-shadow duration-500 group-hover:shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_42%,transparent)]"
                      />
                    </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}

      <TemplatePreviewModal
        items={images}
        activeIndex={previewIndex}
        onClose={() => setPreviewIndex(null)}
        onSelectIndex={setPreviewIndex}
      />
    </section>
  );
};

export default HeroBadgeCentered;
