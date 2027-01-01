"use client";

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import AppearOnScroll from "@/components/animation/AppearOnScroll";
import TwoToneSweepTitle from "@/components/kit/TwoToneSweepTitle";
import Media from "@/components/kit/Media";
import ProjectEnquiryForm, {
  type ProjectEnquiryLabels,
  type ProjectEnquiryPlaceholders,
} from "@/components/contact/ProjectEnquiryForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactFormGlassPhotoProps = {
  title?: string;
  titleMuted?: string;
  labels?: Partial<ProjectEnquiryLabels>;
  placeholders?: Partial<ProjectEnquiryPlaceholders>;
  primaryButton?: { text: string };
  whatsAppButton?: { text: string; href?: string };
  note?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  imageSrc?: string;
  imageAlt?: string;
  className?: string;
};

const ContactFormGlassPhoto = ({
  title = "Tell us the task,",
  titleMuted = "we will show you the run.",
  labels,
  placeholders,
  primaryButton = { text: "Send project details" },
  whatsAppButton = { text: "Get More Information" },
  note = "We reply within one working day. Your details stay with us.",
  successText = "Thanks. We will be in touch within one working day.",
  sendingText = "Sending...",
  errorText = "Enquiry not sent. Please try again.",
  imageSrc = "https://images.pexels.com/photos/1029757/pexels-photo-1029757.jpeg?auto=compress&w=1200",
  imageAlt = "",
  className,
}: ContactFormGlassPhotoProps) => {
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
            <div className="kit-card flex h-full flex-col p-7 lg:p-9">
              <div aria-hidden="true" className="studio-hairline absolute inset-x-0 top-0 h-px opacity-65" />
              <ProjectEnquiryForm
                labels={labels}
                placeholders={placeholders}
                submitText={primaryButton.text}
                sendingText={sendingText}
                errorText={errorText}
                successText={successText}
                note={note}
                whatsAppText={whatsAppButton.text}
                whatsAppHref={whatsAppButton.href}
              />
            </div>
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
