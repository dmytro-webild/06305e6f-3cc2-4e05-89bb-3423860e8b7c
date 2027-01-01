"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import Media from "@/components/kit/Media";
import { isVideoSrc } from "@/components/kit/mediaSrc";

export type TemplatePreviewItem = {
  imageSrc: string;
  imageAlt?: string;
  title?: string;
  category?: string;
  previewSrc?: string;
};

type TemplatePreviewModalProps = {
  items: TemplatePreviewItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
};

const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

const TemplatePreviewModal = ({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: TemplatePreviewModalProps) => {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const dialogRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const closeRef = useRef(onClose);
  const selectRef = useRef(onSelectIndex);
  const activeIndexRef = useRef(activeIndex);
  const itemsLengthRef = useRef(items.length);
  const lenisRef = useRef(lenis);
  const [paused, setPaused] = useState(false);

  const open = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = open ? items[activeIndex] : null;
  const hasVideo = Boolean(activeItem?.previewSrc);

  useEffect(() => {
    closeRef.current = onClose;
    selectRef.current = onSelectIndex;
    activeIndexRef.current = activeIndex;
    itemsLengthRef.current = items.length;
    lenisRef.current = lenis;
  });

  useEffect(() => {
    setPaused(false);
  }, [activeIndex]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !hasVideo) return;
    if (paused) {
      video.pause();
    } else {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    }
  }, [paused, hasVideo, activeIndex]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const trigger =
      document.activeElement instanceof HTMLElement && document.activeElement !== document.body
        ? document.activeElement
        : null;

    root.style.overflow = "hidden";
    lenisRef.current?.stop();

    const frame = requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      const closeBtn = dialog?.querySelector<HTMLElement>("[data-modal-close]");
      closeBtn?.focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      const current = activeIndexRef.current;
      const total = itemsLengthRef.current;
      if (e.key === "ArrowRight" && current !== null && total > 1) {
        e.preventDefault();
        selectRef.current((current + 1) % total);
        return;
      }
      if (e.key === "ArrowLeft" && current !== null && total > 1) {
        e.preventDefault();
        selectRef.current((current - 1 + total) % total);
        return;
      }
      if (e.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const nodes = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
          (el) => !el.closest("[inert]") && el.getClientRects().length > 0,
        );
        if (!nodes.length) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const idx = nodes.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && idx <= 0) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && (idx === -1 || idx === nodes.length - 1)) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      root.style.overflow = prevOverflow;
      lenisRef.current?.start();
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, [open]);

  if (typeof document === "undefined") return null;

  const handlePrev = () => {
    if (activeIndex === null || items.length < 2) return;
    onSelectIndex((activeIndex - 1 + items.length) % items.length);
  };

  const handleNext = () => {
    if (activeIndex === null || items.length < 2) return;
    onSelectIndex((activeIndex + 1) % items.length);
  };

  return createPortal(
    <AnimatePresence>
      {open && activeItem && activeIndex !== null && (
        <motion.div
          key="template-preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-deep/92 p-3 backdrop-blur-xl sm:p-5 lg:p-7"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title ? `${activeItem.title} live preview` : "Template preview"}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: reduce ? 0 : 0.38, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="kit-card relative flex h-full w-full max-w-[1440px] flex-col overflow-hidden rounded-[var(--radius-card)] bg-background shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_16%,transparent),0_40px_120px_-24px_rgba(0,0,0,0.95)]"
          >
            <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 z-10 h-px opacity-80" />

            {/* Top chrome bar */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border/70 bg-card/85 px-3 py-2.5 backdrop-blur-md sm:gap-3 sm:px-5 sm:py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-foreground/15" />
                  <span className="size-2.5 rounded-full bg-foreground/15" />
                  <span className="size-2.5 rounded-full bg-accent/65" />
                </div>

                {activeItem.category && (
                  <span className="kit-chip hidden shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] sm:inline-flex">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-accent animate-signal-dot"
                    />
                    {activeItem.category}
                  </span>
                )}

                <h3 className="truncate text-[length:var(--text-body)] font-medium leading-tight text-foreground">
                  {activeItem.title ?? activeItem.imageAlt ?? "Template Preview"}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {items.length > 1 && (
                  <span className="mr-1 hidden text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground tabular-nums sm:inline">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
                )}

                {hasVideo && (
                  <button
                    type="button"
                    onClick={() => setPaused((v) => !v)}
                    aria-label={paused ? "Play preview" : "Pause preview"}
                    className="btn-secondary grid size-9 cursor-pointer place-items-center rounded-full p-0 text-foreground"
                  >
                    {paused ? (
                      <Play className="size-3.5 translate-x-[0.5px]" strokeWidth={1.75} aria-hidden />
                    ) : (
                      <Pause className="size-3.5" strokeWidth={1.75} aria-hidden />
                    )}
                  </button>
                )}

                {items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous template"
                      className="btn-secondary grid size-9 cursor-pointer place-items-center rounded-full p-0 text-foreground"
                    >
                      <ChevronLeft className="size-4" strokeWidth={1.75} aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next template"
                      className="btn-secondary grid size-9 cursor-pointer place-items-center rounded-full p-0 text-foreground"
                    >
                      <ChevronRight className="size-4" strokeWidth={1.75} aria-hidden />
                    </button>
                  </>
                )}

                <button
                  type="button"
                  data-modal-close=""
                  onClick={onClose}
                  aria-label="Close preview"
                  className="btn-secondary grid size-9 cursor-pointer place-items-center rounded-full p-0 text-foreground"
                >
                  <X className="size-4" strokeWidth={1.75} aria-hidden />
                </button>
              </div>
            </div>

            {/* Live preview stage */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-deep">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeIndex}-${activeItem.previewSrc ?? activeItem.imageSrc}`}
                  initial={reduce ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={reduce ? { opacity: 1 } : { opacity: 0 }}
                  transition={{ duration: reduce ? 0 : 0.25, ease: [0.16, 1, 0.3, 1] }}
                  className="relative flex h-full w-full items-center justify-center p-2 sm:p-4"
                >
                  {activeItem.previewSrc ? (
                    <video
                      ref={videoRef}
                      src={activeItem.previewSrc}
                      poster={isVideoSrc(activeItem.imageSrc) ? undefined : activeItem.imageSrc}
                      autoPlay
                      muted
                      loop
                      playsInline
                      aria-label={activeItem.imageAlt ?? `${activeItem.title ?? "Website"} live preview`}
                      className="h-full w-full rounded-[var(--radius-image)] bg-background object-contain shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)]"
                    />
                  ) : (
                    <Media
                      src={activeItem.imageSrc}
                      alt={activeItem.imageAlt ?? `${activeItem.title ?? "Website"} template preview`}
                      loading="eager"
                      decoding="async"
                      className="h-full w-full rounded-[var(--radius-image)] object-contain shadow-[0_20px_60px_-20px_rgba(0,0,0,0.85)]"
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom minimal bar */}
            <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border/70 bg-card/85 px-4 py-2.5 backdrop-blur-md sm:px-5">
              <p className="min-w-0 truncate text-[length:var(--text-small)] text-muted-foreground">
                {activeItem.category && (
                  <span className="mr-2 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent sm:hidden">
                    {activeItem.category}
                  </span>
                )}
                {activeItem.imageAlt ?? activeItem.title ?? "Website template preview"}
              </p>

              {items.length > 1 && (
                <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Choose template">
                  {items.map((item, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={`preview-dot-${item.title ?? item.imageSrc}-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`View ${item.title ?? `template ${idx + 1}`}`}
                        onClick={() => onSelectIndex(idx)}
                        className={`h-1.5 cursor-pointer rounded-full transition-all duration-300 ${
                          selected
                            ? "w-7 bg-accent"
                            : "w-1.5 bg-foreground/25 hover:bg-foreground/50"
                        }`}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default TemplatePreviewModal;
