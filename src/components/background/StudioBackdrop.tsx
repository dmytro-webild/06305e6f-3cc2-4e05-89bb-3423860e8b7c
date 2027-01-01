"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const StudioBackdrop = () => {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();

  const warmY = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "18%", "6%"]);
  const warmX = useTransform(scrollYProgress, [0, 0.5, 1], ["0%", "-10%", "-4%"]);
  const warmOpacity = useTransform(scrollYProgress, [0, 0.16, 0.55, 1], [0.58, 0.34, 0.28, 0.36]);
  const counterX = useTransform(scrollYProgress, [0, 0.6, 1], ["0%", "14%", "8%"]);
  const counterY = useTransform(scrollYProgress, [0, 0.6, 1], ["0%", "-12%", "-4%"]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
      {/* Base obsidian studio gradient matching reference image */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(68% 72% at 88% 36%, color-mix(in srgb, var(--studio-glow-warm) 18%, transparent) 0%, color-mix(in srgb, var(--studio-glow-deep) 24%, transparent) 42%, transparent 78%), linear-gradient(108deg, #030202 0%, #050404 42%, #0c0a09 76%, #14110f 100%)",
        }}
      />

      {/* Scroll-responsive warm champagne-taupe studio radiance */}
      <motion.div
        style={reduce ? { opacity: 0.42 } : { x: warmX, y: warmY, opacity: warmOpacity }}
        className="absolute -right-[14vw] top-[-12vh] h-[95vh] w-[72vw] rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full animate-studio-glow-breathe"
          style={{
            background:
              "radial-gradient(circle at 60% 42%, color-mix(in srgb, var(--studio-glow-warm) 52%, transparent) 0%, color-mix(in srgb, var(--studio-glow-mid) 28%, transparent) 34%, color-mix(in srgb, var(--studio-glow-deep) 14%, transparent) 58%, transparent 76%)",
            filter: "blur(64px)",
          }}
        />
      </motion.div>

      {/* Secondary warm counter-fill light shifting softly across lower sections */}
      <motion.div
        style={reduce ? { opacity: 0.16 } : { x: counterX, y: counterY }}
        className="absolute -left-[22vw] bottom-[-22vh] h-[72vh] w-[62vw] rounded-full will-change-transform"
      >
        <div
          className="h-full w-full rounded-full animate-studio-glow-drift"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--accent) 20%, transparent) 0%, color-mix(in srgb, var(--studio-glow-deep) 16%, transparent) 46%, transparent 75%)",
            filter: "blur(72px)",
          }}
        />
      </motion.div>

      {/* Delicate 2D hairline architectural arcs */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-[0.07]"
        fill="none"
      >
        <circle cx="1180" cy="390" r="340" stroke="var(--titanium-highlight)" strokeWidth="0.6" strokeDasharray="3 12" className="origin-[1180px_390px] animate-orbit-cw" />
        <circle cx="1180" cy="390" r="510" stroke="var(--accent)" strokeWidth="0.5" strokeDasharray="" className="origin-[1180px_390px] animate-orbit-ccw" />
        <line x1="0" y1="780" x2="1440" y2="780" stroke="var(--titanium-highlight)" strokeWidth="0.5" strokeOpacity="0.45" />
      </svg>

      {/* Subtle top-edge specular hairline */}
      <div className="studio-hairline absolute inset-x-0 top-0 h-px opacity-30" />

      {/* Ultra-fine studio film grain for smooth gradient banding removal */}
      <div className="studio-noise absolute inset-0 opacity-[0.032] mix-blend-overlay" />
    </div>
  );
};

export default StudioBackdrop;
