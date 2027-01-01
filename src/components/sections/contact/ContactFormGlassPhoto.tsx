"use client";

import { useId, useRef } from "react";
import { ArrowRight } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Labels = { firstName: string; lastName: string; email: string; company: string; message: string };

type ContactFormGlassPhotoProps = {
  title?: string;
  titleMuted?: string;
  labels?: Partial<Labels>;
  placeholders?: Partial<Labels>;
  primaryButton?: { text: string };
  note?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

const DEFAULT_LABELS: Labels = { firstName: "First name", lastName: "Last name", email: "Work email", company: "Company", message: "What should run first?" };
const DEFAULT_PLACEHOLDERS: Labels = { firstName: "First name", lastName: "Last name", email: "you@email.com", company: "Your company", message: "Tell us how we can help." };

const ContactFormGlassPhoto = ({
  title = "Tell us the task,",
  titleMuted = "we will show you the run.",
  labels,
  placeholders,
  primaryButton = { text: "Send message" },
  note = "We reply within one working day. Your details stay with us.",
  successText = "Thanks. We will be in touch within one working day.",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  imageSrc = "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&w=1200",
  imageAlt = "",
  className,
}: ContactFormGlassPhotoProps) => {
  const id = useId();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());
  const text = { ...DEFAULT_LABELS, ...labels };
  const hint = { ...DEFAULT_PLACEHOLDERS, ...placeholders };

  return (
    <section aria-label="Contact" className={cn("relative py-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="studio-tag">
          <div aria-hidden="true" className="studio-tag-line" />
          <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-accent">Contact</p>
        </div>
        <TwoToneSweepTitle
          title={title}
          muted={titleMuted}
          className="mt-4 max-w-[44rem] text-[length:var(--text-h1)] font-normal leading-[1.06] tracking-[var(--heading-tracking)]"
        />

        <div className="mt-[clamp(2.5rem,4vw,4rem)] grid grid-cols-1 gap-5 lg:grid-cols-2">
          <AppearOnScroll variant="fade" className="h-full">
            <form ref={formRef} onSubmit={form.onSubmit} className="kit-card flex h-full flex-col gap-5 p-7 lg:p-9">
              <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 h-px opacity-65" />
              {form.honeypot}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-first`} className="text-[length:var(--text-small)] text-foreground/85">{text.firstName}</label>
                  <input id={`${id}-first`} name="firstName" type="text" required autoComplete="given-name" placeholder={hint.firstName} className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)]" />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor={`${id}-last`} className="text-[length:var(--text-small)] text-foreground/85">{text.lastName}</label>
                  <input id={`${id}-last`} name="lastName" type="text" required autoComplete="family-name" placeholder={hint.lastName} className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)]" />
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-email`} className="text-[length:var(--text-small)] text-foreground/85">{text.email}</label>
                <input id={`${id}-email`} name="email" type="email" required autoComplete="email" placeholder={hint.email} className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)]" />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor={`${id}-company`} className="text-[length:var(--text-small)] text-foreground/85">{text.company}</label>
                <input id={`${id}-company`} name="company" type="text" autoComplete="organization" placeholder={hint.company} className="kit-card h-11 w-full rounded-[var(--radius-button)] px-4 text-[length:var(--text-body)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)]" />
              </div>
              <div className="flex flex-1 flex-col gap-2">
                <label htmlFor={`${id}-message`} className="text-[length:var(--text-small)] text-foreground/85">{text.message}</label>
                <textarea id={`${id}-message`} name="message" rows={4} required placeholder={hint.message} className="kit-card min-h-[8rem] w-full flex-1 resize-none rounded-[var(--radius-button)] px-4 py-3 text-[length:var(--text-body)] text-foreground outline-none transition-shadow placeholder:text-muted-foreground/65 focus-visible:shadow-[inset_0_0_0_1px_var(--accent)]" />
              </div>
              <button type="submit" disabled={form.sent || form.sending} className="btn-primary inline-flex h-12 w-full items-center justify-center gap-2 rounded-[var(--radius-button)] px-5 text-[length:var(--text-small)]">
                {form.sending ? sendingText : form.failed ? errorText : primaryButton.text}
                {!form.sending && !form.failed && <ArrowRight aria-hidden="true" strokeWidth={1.75} className="size-4" />}
              </button>
              <p aria-live="polite" className="text-center text-balance text-[length:var(--text-small)] text-muted-foreground">{form.sent ? successText : note}</p>
            </form>
          </AppearOnScroll>

          <AppearOnScroll variant="fade" delay={0.09} className="h-full">
            <div className="kit-card-sheen relative aspect-[4/3] h-full w-full overflow-hidden rounded-[var(--radius-card)] bg-deep shadow-[inset_0_0_0_1px_color-mix(in_srgb,var(--titanium-highlight)_14%,transparent)] lg:aspect-auto">
              <Media
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full rounded-[var(--radius-card)] object-cover [filter:saturate(0.55)_contrast(1.06)_brightness(0.76)]"
              />
              {/* Warm obsidian-to-bronze atmospheric overlay tying photo into studio palette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "radial-gradient(80% 70% at 85% 20%, color-mix(in srgb, var(--studio-glow-warm) 28%, transparent) 0%, transparent 65%), linear-gradient(180deg, color-mix(in srgb, var(--background) 18%, transparent) 0%, color-mix(in srgb, var(--background) 74%, transparent) 100%)",
                }}
              />
            </div>
          </AppearOnScroll>
        </div>
      </div>
    </section>
  );
};

export default ContactFormGlassPhoto;
