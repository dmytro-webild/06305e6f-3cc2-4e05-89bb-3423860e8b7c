"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { MessageCircle } from "lucide-react";
import { introSignal } from "@/components/kit/introSignal";
import { buildWhatsAppHref } from "@/utils/enquiryConfig";

const WhatsAppFloat = () => {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(
    () =>
      typeof window === "undefined" ||
      !introSignal.isClaimed() ||
      introSignal.isRevealed(),
  );

  useEffect(() => introSignal.onReveal(() => setShown(true)), []);

  const href = buildWhatsAppHref();
  if (!href) return null;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={reduce ? { opacity: 1 } : { opacity: 0, y: 14, scale: 0.94 }}
      animate={
        shown
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: 14, scale: 0.94 }
      }
      transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="btn-secondary group fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 items-center justify-center rounded-full shadow-[0_18px_40px_-14px_rgba(0,0,0,0.9),inset_0_0_0_1px_color-mix(in_srgb,var(--accent)_32%,transparent)] sm:bottom-6 sm:right-[var(--gutter)] sm:w-auto sm:gap-2.5 sm:px-5"
    >
      <MessageCircle
        aria-hidden="true"
        strokeWidth={1.75}
        className="size-5 shrink-0 text-accent transition-colors duration-300 group-hover:text-primary-foreground sm:size-4"
      />
      <span className="hidden text-[length:var(--text-small)] font-medium sm:inline">
        WhatsApp
      </span>
    </motion.a>
  );
};

export default WhatsAppFloat;
