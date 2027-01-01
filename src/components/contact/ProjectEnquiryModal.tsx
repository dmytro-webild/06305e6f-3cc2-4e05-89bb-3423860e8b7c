"use client";

import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import { X } from "lucide-react";
import ProjectEnquiryForm from "@/components/contact/ProjectEnquiryForm";

type ProjectEnquiryModalProps = {
  open: boolean;
  onClose: () => void;
};

const FOCUSABLE_SELECTOR =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

const ProjectEnquiryModal = ({ open, onClose }: ProjectEnquiryModalProps) => {
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef(onClose);
  const lenisRef = useRef(lenis);

  useEffect(() => {
    closeRef.current = onClose;
    lenisRef.current = lenis;
  });

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    const trigger =
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== document.body
        ? document.activeElement
        : null;

    root.style.overflow = "hidden";
    lenisRef.current?.stop();

    const frame = requestAnimationFrame(() => {
      const dialog = dialogRef.current;
      const closeBtn = dialog?.querySelector<HTMLElement>("[data-enquiry-close]");
      closeBtn?.focus({ preventScroll: true });
    });

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        closeRef.current();
        return;
      }
      if (e.key === "Tab") {
        const dialog = dialogRef.current;
        if (!dialog) return;
        const nodes = Array.from(
          dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        ).filter((el) => !el.closest("[inert]") && el.getClientRects().length > 0);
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

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="enquiry-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.24, ease: [0.16, 1, 0.3, 1] }}
          onClick={onClose}
          className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-deep/85 p-3 backdrop-blur-md sm:p-5"
        >
          <motion.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-enquiry-title"
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: 8 }}
            transition={{ duration: reduce ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="kit-card relative my-auto flex max-h-[calc(100svh-1.5rem)] w-full max-w-[38rem] flex-col overflow-hidden rounded-[var(--radius-card)] shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_26%,transparent),inset_0_1px_0_0_color-mix(in_srgb,var(--titanium-highlight)_22%,transparent),0_40px_120px_-24px_rgba(0,0,0,0.96)] sm:max-h-[calc(100svh-2.5rem)]"
          >
            <div
              aria-hidden="true"
              className="studio-hairline absolute inset-x-0 top-0 z-10 h-px opacity-90"
            />

            {/* Header */}
            <div className="flex shrink-0 items-start justify-between gap-4 border-b border-border/70 px-6 pb-5 pt-6 sm:px-8 sm:pt-7">
              <div className="flex flex-col items-start gap-2.5">
                <div className="studio-tag">
                  <div aria-hidden="true" className="studio-tag-line" />
                  <span
                    aria-hidden="true"
                    className="size-1.5 rounded-full bg-accent animate-signal-dot"
                  />
                  <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">
                    Project Enquiry
                  </p>
                </div>
                <h2
                  id="project-enquiry-title"
                  className="text-[length:var(--text-h2)] font-normal leading-[1.12] tracking-[var(--heading-tracking)] text-foreground"
                >
                  Start your project
                </h2>
                <p className="max-w-[28rem] text-[length:var(--text-small)] leading-relaxed text-muted-foreground">
                  Share your requirements, budget, and timeline and we will reply with clear next steps.
                </p>
              </div>

              <button
                type="button"
                data-enquiry-close=""
                onClick={onClose}
                aria-label="Close project enquiry form"
                className="btn-secondary grid size-9 shrink-0 cursor-pointer place-items-center rounded-full p-0 text-foreground"
              >
                <X className="size-4" strokeWidth={1.75} aria-hidden />
              </button>
            </div>

            {/* Scrollable form body */}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-6 sm:px-8 sm:py-7">
              <ProjectEnquiryForm
                compact
                submitText="Send project details"
                onSuccessClose={onClose}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
};

export default ProjectEnquiryModal;
