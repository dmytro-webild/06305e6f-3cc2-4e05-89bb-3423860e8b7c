"use client";

import { useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  MessageCircle,
  RotateCcw,
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useSiteForm } from "@/components/kit/submitForm";
import {
  BUDGET_OPTIONS,
  BUSINESS_EMAIL,
  TIMELINE_OPTIONS,
  buildEmailHref,
  buildWhatsAppHref,
} from "@/utils/enquiryConfig";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type ProjectEnquiryLabels = {
  name: string;
  email: string;
  budget: string;
  timeline: string;
  requirements: string;
};

export type ProjectEnquiryPlaceholders = {
  name: string;
  email: string;
  budget: string;
  timeline: string;
  requirements: string;
};

export type ProjectEnquiryFormProps = {
  labels?: Partial<ProjectEnquiryLabels>;
  placeholders?: Partial<ProjectEnquiryPlaceholders>;
  submitText?: string;
  sendingText?: string;
  errorText?: string;
  retryText?: string;
  successText?: string;
  note?: string;
  showWhatsApp?: boolean;
  whatsAppText?: string;
  whatsAppHref?: string;
  onSuccessClose?: () => void;
  closeLabel?: string;
  compact?: boolean;
  className?: string;
};

const DEFAULT_LABELS: ProjectEnquiryLabels = {
  name: "Full name",
  email: "Work email",
  budget: "Estimated budget",
  timeline: "Preferred timeline",
  requirements: "Project requirements",
};

const DEFAULT_PLACEHOLDERS: ProjectEnquiryPlaceholders = {
  name: "Your name",
  email: "",
  budget: "Select a budget range",
  timeline: "Select a timeline",
  requirements:
    "Tell us about your website goals, key pages, features, and any reference sites you like.",
};

const inputBaseClass =
  "kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)]";

type ProjectEnquiryFormInnerProps = ProjectEnquiryFormProps & {
  onReset: () => void;
};

const ProjectEnquiryFormInner = ({
  labels,
  placeholders,
  submitText = "Send project details",
  sendingText = "Sending...",
  errorText = "Enquiry not sent. Please try again.",
  retryText = "Try again",
  successText = "Thank you. We received your project details and will reply within one working day.",
  note = "We reply within one working day with clear next steps.",
  showWhatsApp = true,
  whatsAppText = "Get More Information",
  whatsAppHref,
  onSuccessClose,
  closeLabel = "Close",
  compact = false,
  className,
  onReset,
}: ProjectEnquiryFormInnerProps) => {
  const id = useId();
  const reduce = useReducedMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const [showWhatsAppFallback, setShowWhatsAppFallback] = useState(false);
  const form = useSiteForm(() => {
    formRef.current?.reset();
  });

  const text = { ...DEFAULT_LABELS, ...labels };
  const hint = { ...DEFAULT_PLACEHOLDERS, ...placeholders };
  const resolvedWhatsAppHref = whatsAppHref ?? buildWhatsAppHref();

  const handleWhatsAppFallback = () => {
    setShowWhatsAppFallback(true);
    nameInputRef.current?.focus({ preventScroll: true });
  };

  if (form.sent) {
    return (
      <motion.div
        initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: reduce ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "flex flex-1 flex-col items-center justify-center gap-5 py-8 text-center",
          className,
        )}
      >
        <div className="flex size-14 items-center justify-center rounded-full bg-accent/14 text-accent shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_40%,transparent)]">
          <CheckCircle2 className="size-7" strokeWidth={1.6} aria-hidden />
        </div>
        <div className="flex max-w-[26rem] flex-col gap-2">
          <h3 className="text-[length:var(--text-h3)] font-medium text-foreground">
            Project enquiry received
          </h3>
          <p
            aria-live="polite"
            className="text-balance text-[length:var(--text-body)] leading-relaxed text-muted-foreground"
          >
            {successText}
          </p>
        </div>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          {onSuccessClose && (
            <button
              type="button"
              onClick={onSuccessClose}
              className="btn-primary inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] px-6 text-[length:var(--text-small)]"
            >
              {closeLabel}
            </button>
          )}
          <button
            type="button"
            onClick={onReset}
            className="btn-secondary inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
          >
            <RotateCcw className="size-3.5" strokeWidth={1.7} aria-hidden />
            Send another enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      ref={formRef}
      onSubmit={form.onSubmit}
      className={cn("flex h-full flex-col", compact ? "gap-4" : "gap-5", className)}
    >
      {form.honeypot}
      <input type="hidden" name="formType" value="Project enquiry" />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${id}-name`}
            className="text-[length:var(--text-small)] text-foreground/85"
          >
            {text.name}
          </label>
          <input
            ref={nameInputRef}
            id={`${id}-name`}
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder={hint.name}
            className={inputBaseClass}
          />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${id}-email`}
            className="text-[length:var(--text-small)] text-foreground/85"
          >
            {text.email}
          </label>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder={hint.email}
            className={inputBaseClass}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${id}-budget`}
            className="text-[length:var(--text-small)] text-foreground/85"
          >
            {text.budget}
          </label>
          <div className="relative">
            <select
              id={`${id}-budget`}
              name="budget"
              required
              defaultValue=""
              className={cn(
                inputBaseClass,
                "cursor-pointer appearance-none pr-10 [color-scheme:dark]",
              )}
            >
              <option value="" disabled className="bg-card text-muted-foreground">
                {hint.budget}
              </option>
              {BUDGET_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-card text-foreground">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.65}
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-accent/80"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor={`${id}-timeline`}
            className="text-[length:var(--text-small)] text-foreground/85"
          >
            {text.timeline}
          </label>
          <div className="relative">
            <select
              id={`${id}-timeline`}
              name="timeline"
              required
              defaultValue=""
              className={cn(
                inputBaseClass,
                "cursor-pointer appearance-none pr-10 [color-scheme:dark]",
              )}
            >
              <option value="" disabled className="bg-card text-muted-foreground">
                {hint.timeline}
              </option>
              {TIMELINE_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-card text-foreground">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              aria-hidden="true"
              strokeWidth={1.65}
              className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-accent/80"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2">
        <label
          htmlFor={`${id}-requirements`}
          className="text-[length:var(--text-small)] text-foreground/85"
        >
          {text.requirements}
        </label>
        <textarea
          id={`${id}-requirements`}
          name="requirements"
          rows={compact ? 3 : 4}
          required
          placeholder={hint.requirements}
          className={cn(
            "kit-card w-full flex-1 resize-none rounded-[var(--radius-button)] px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)]",
            compact ? "min-h-[6.5rem]" : "min-h-[8rem]",
          )}
        />
      </div>

      <div className="flex flex-col gap-3 pt-1">
        <button
          type="submit"
          disabled={form.sending}
          className="btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)] disabled:cursor-default disabled:opacity-70"
        >
          {form.sending ? sendingText : form.failed ? retryText : submitText}
          {!form.sending && (
            <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4" />
          )}
        </button>

        {showWhatsApp && (
          <>
            <div className="flex items-center gap-3 py-0.5" aria-hidden="true">
              <div className="h-px flex-1 bg-border/70" />
              <span className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground/80">
                or
              </span>
              <div className="h-px flex-1 bg-border/70" />
            </div>

            {resolvedWhatsAppHref ? (
              <a
                href={resolvedWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
              >
                <MessageCircle
                  aria-hidden="true"
                  strokeWidth={1.7}
                  className="size-4 text-accent transition-colors duration-300 group-hover:text-primary-foreground"
                />
                <span>{whatsAppText}</span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.65}
                  className="size-3.5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                />
              </a>
            ) : (
              <div className="flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={handleWhatsAppFallback}
                  aria-expanded={showWhatsAppFallback}
                  aria-controls={`${id}-whatsapp-fallback`}
                  className="btn-secondary group inline-flex h-12 w-full items-center justify-center gap-2.5 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]"
                >
                  <MessageCircle
                    aria-hidden="true"
                    strokeWidth={1.7}
                    className="size-4 text-accent transition-colors duration-300 group-hover:text-primary-foreground"
                  />
                  <span>{whatsAppText}</span>
                  <ArrowUpRight
                    aria-hidden="true"
                    strokeWidth={1.65}
                    className="size-3.5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary-foreground"
                  />
                </button>
                <AnimatePresence initial={false}>
                  {showWhatsAppFallback && (
                    <motion.p
                      id={`${id}-whatsapp-fallback`}
                      role="status"
                      aria-live="polite"
                      initial={reduce ? { opacity: 1 } : { opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, y: -4 }}
                      transition={{ duration: reduce ? 0 : 0.2 }}
                      className="rounded-[var(--radius-button)] bg-accent/10 px-3.5 py-2.5 text-center text-[length:var(--text-small)] leading-relaxed text-foreground/90 shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_28%,transparent)]"
                    >
                      Direct WhatsApp chat will be available shortly. Please share your details in the form above and we will reply within one working day.
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            )}
          </>
        )}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.p
          key={form.failed ? "error" : "note"}
          initial={reduce ? undefined : { opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -4 }}
          transition={{ duration: reduce ? 0 : 0.2 }}
          aria-live="polite"
          className={cn(
            "text-center text-balance text-[length:var(--text-small)]",
            form.failed ? "text-destructive" : "text-muted-foreground",
          )}
        >
          {form.failed ? errorText : note}
        </motion.p>
      </AnimatePresence>

      <p className="text-center text-[length:var(--text-small)] text-muted-foreground">
        Or email{" "}
        <a
          href={buildEmailHref()}
          className="btn-link pb-0.5 text-foreground/90 transition-colors duration-[var(--dur-fast)] hover:text-accent"
        >
          {BUSINESS_EMAIL}
        </a>
      </p>
    </form>
  );
};

const ProjectEnquiryForm = (props: ProjectEnquiryFormProps) => {
  const [resetKey, setResetKey] = useState(0);

  return (
    <ProjectEnquiryFormInner
      key={resetKey}
      {...props}
      onReset={() => setResetKey((k) => k + 1)}
    />
  );
};

export default ProjectEnquiryForm;
