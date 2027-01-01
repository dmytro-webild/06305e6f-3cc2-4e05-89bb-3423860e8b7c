"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import TemplateVideo from "@/components/hero/TemplateVideo";
import Media from "@/components/kit/Media";
import { isVideoSrc } from "@/components/kit/mediaSrc";

export type TemplatePreviewItem = {
  imageSrc: string;
  imageAlt?: string;
  title?: string;
  category?: string;
  previewSrc?: string;
  fit?: "contain" | "cover";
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
  const closeRef = useRef(onClose);
  const selectRef = useRef(onSelectIndex);
  const activeIndexRef = useRef(activeIndex);
  const itemsLengthRef = useRef(items.length);
  const lenisRef = useRef(lenis);

  const open = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = open ? items[activeIndex] : null;

  useEffect(() => {
    closeRef.current = onClose;
    selectRef.current = onSelectIndex;
    activeIndexRef.current = activeIndex;
    itemsLengthRef.current = items.length;
    lenisRef.current = lenis;
  });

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

  const isFull = activeItem?.fit === "cover";

  return createPortal(
    <AnimatePresence>
      {open && activeItem && activeIndex !== null && (
        <motion.div
          key="template-preview-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.2, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className={`fixed inset-0 z-[100] flex items-center justify-center bg-deep/95 ${
            isFull ? "p-0" : "p-3 sm:p-5 lg:p-7"
          }`}
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.category ? `${activeItem.category} template preview` : "Template preview"}
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: reduce ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex h-full w-full flex-col overflow-hidden bg-background shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_14%,transparent),0_40px_120px_-24px_rgba(0,0,0,0.95)] ${
              isFull ? "max-w-none rounded-none" : "max-w-[1440px] rounded-[var(--radius-card)]"
            }`}
          >
            <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 z-10 h-px opacity-80" />

            {/* Top chrome bar */}
            <div className="flex shrink-0 items-center justify-between gap-2 border-b border-border/70 bg-card px-3 py-2.5 sm:gap-3 sm:px-5 sm:py-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="hidden items-center gap-1.5 sm:flex" aria-hidden="true">
                  <span className="size-2.5 rounded-full bg-foreground/15" />
                  <span className="size-2.5 rounded-full bg-foreground/15" />
                  <span className="size-2.5 rounded-full bg-accent/65" />
                </div>

                {activeItem.category && (
                  <span className="kit-chip inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                    <span
                      aria-hidden="true"
                      className="size-1.5 rounded-full bg-accent animate-signal-dot"
                    />
                    {activeItem.category}
                  </span>
                )}
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                {items.length > 1 && (
                  <span className="mr-1 hidden text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground tabular-nums sm:inline">
                    {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                  </span>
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
                  transition={{ duration: reduce ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
                  className={`relative flex h-full w-full items-center justify-center ${
                    isFull ? "p-0" : "p-2 sm:p-4"
                  }`}
                >
                  {activeItem.previewSrc && isVideoSrc(activeItem.previewSrc) ? (
                    <TemplateVideo
                      src={activeItem.previewSrc}
                      poster={isVideoSrc(activeItem.imageSrc) ? undefined : activeItem.imageSrc}
                      alt={activeItem.imageAlt ?? `${activeItem.title ?? "Website"} live preview`}
                      className={`h-full w-full bg-background ${
                        isFull
                          ? "rounded-none object-cover object-center"
                          : "rounded-[var(--radius-image)] object-contain"
                      }`}
                    />
                  ) : isVideoSrc(activeItem.imageSrc) ? (
                    <TemplateVideo
                      src={activeItem.imageSrc}
                      alt={activeItem.imageAlt ?? `${activeItem.title ?? "Website"} live preview`}
                      className={`h-full w-full bg-background ${
                        isFull
                          ? "rounded-none object-cover object-center"
                          : "rounded-[var(--radius-image)] object-contain"
                      }`}
                    />
                  ) : (
                    <Media
                      src={activeItem.imageSrc}
                      alt={activeItem.imageAlt ?? `${activeItem.title ?? "Website"} template preview`}
                      loading="eager"
                      decoding="async"
                      className={`h-full w-full ${
                        isFull
                          ? "rounded-none object-cover object-center"
                          : "rounded-[var(--radius-image)] object-contain"
                      }`}
                    />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom minimal bar */}
            {items.length > 1 && (
              <div className="flex shrink-0 items-center justify-between gap-4 border-t border-border/70 bg-card px-4 py-3 sm:justify-center sm:px-5">
                <span className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground tabular-nums sm:hidden">
                  {String(activeIndex + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
                </span>

                <div className="flex shrink-0 items-center gap-1.5" role="tablist" aria-label="Choose template">
                  {items.map((item, idx) => {
                    const selected = idx === activeIndex;
                    return (
                      <button
                        key={`preview-dot-${item.imageSrc}-${idx}`}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        aria-label={`View template ${idx + 1}`}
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
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default TemplatePreviewModal;
