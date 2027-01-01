"use client";

import { useEffect, useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

const ROBOT_IMG =
  "https://storage.googleapis.com/webild/users/user_3N3BvWvYghruKlEr51gZmdqpbyR/uploaded-1798787155522-ftrud5c2.png";

// Exact visor dome contour mapped to the 1672 x 941 image coordinate frame
const VISOR_CLIP_PATH =
  "M 1188 30 C 1272 28, 1346 92, 1352 210 C 1356 290, 1326 392, 1272 486 C 1218 576, 1138 666, 1044 696 C 1002 688, 968 628, 944 548 C 918 460, 912 362, 926 276 C 942 184, 998 92, 1074 52 C 1114 34, 1152 30, 1188 30 Z";

// Tight waveform-concealing silhouette matching the exact -4.54deg static wave envelope
const WAVE_MASK_RIBBON_PATH =
  "M 940 338 C 962 335, 988 327, 1020 322 C 1052 316, 1084 302, 1118 292 C 1142 286, 1166 292, 1192 302 C 1218 306, 1244 309, 1270 309 C 1288 309, 1303 308, 1315 307 L 1315 324 C 1303 324, 1288 325, 1270 327 C 1244 330, 1218 336, 1192 342 C 1166 349, 1142 356, 1118 357 C 1084 357, 1052 352, 1020 350 C 988 349, 962 350, 940 349 Z";

// Curved warm bronze-gold bezel rim path separating the visor from the brushed titanium shell
const RIM_GLINT_PATH =
  "M 1188 28 C 1280 28, 1352 102, 1356 218 C 1360 302, 1324 412, 1266 502 C 1206 594, 1126 676, 1042 699";

// Brushed titanium rear shell contour for subtle metallic sheen sweep
const SHELL_CLIP_PATH =
  "M 1188 26 C 1296 14, 1468 78, 1528 214 C 1546 258, 1538 320, 1494 374 C 1456 420, 1404 434, 1356 456 C 1318 474, 1282 518, 1254 558 C 1228 594, 1246 530, 1286 452 C 1330 368, 1358 272, 1350 188 C 1344 106, 1272 34, 1188 26 Z";

type AnimatedRobotStageProps = {
  className?: string;
};

const AnimatedRobotStage = ({ className = "" }: AnimatedRobotStageProps) => {
  const reduce = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  // Silky 2D pointer-driven gaze offset
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawRot = useMotionValue(0);
  const gazeX = useSpring(rawX, { stiffness: 42, damping: 24, mass: 1.2 });
  const gazeY = useSpring(rawY, { stiffness: 42, damping: 24, mass: 1.2 });
  const gazeRot = useSpring(rawRot, { stiffness: 38, damping: 22, mass: 1.3 });

  useEffect(() => {
    if (reduce) return;
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (!fine) return;

    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      const ny = (e.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
      rawX.set(nx * 7);
      rawY.set(ny * 4.5);
      rawRot.set(nx * 1.15);
    };

    const onLeave = () => {
      rawX.set(0);
      rawY.set(0);
      rawRot.set(0);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, [reduce, rawX, rawY, rawRot]);

  // Live 60fps 2D Canvas voice waveform projected onto the curved obsidian visor
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = 520;
    const H = 136;
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let raf = 0;
    const start = performance.now();

    const drawFrame = (now: number) => {
      const t = (now - start) / 1000;
      ctx.clearRect(0, 0, W, H);

      const midY = H / 2;
      // Organic voice speaking envelope: quiet idle hum interspersed with smooth vocal phrases
      const phrase =
        0.5 +
        0.5 * Math.sin(t * 0.92) * Math.sin(t * 0.37 + 0.8);
      const syllable =
        0.55 +
        0.45 * Math.sin(t * 4.2 + Math.sin(t * 1.9) * 1.4);
      const speakingEnergy = reduce
        ? 0.62
        : 0.34 + 0.66 * Math.pow(phrase, 1.35) * syllable;

      if (glowRef.current) {
        glowRef.current.style.opacity = (0.14 + speakingEnergy * 0.24).toFixed(3);
      }

      const sampleY = (u: number, phaseShift: number, scale: number) => {
        // Taper tightly at both ends so line blends seamlessly into the curved dark glass
        const edgeFade = Math.pow(Math.sin(u * Math.PI), 0.72);
        // Tight center-biased Gaussian packet mirroring the reference waveform silhouette
        const centerPacket = Math.exp(-Math.pow((u - 0.50) / 0.165, 2));
        const subPacket = 0.42 * Math.exp(-Math.pow((u - 0.66) / 0.11, 2));
        const leftPacket = 0.36 * Math.exp(-Math.pow((u - 0.35) / 0.10, 2));
        const envelope = edgeFade * (0.06 + centerPacket * 0.94 + subPacket + leftPacket);

        const carrier =
          Math.sin(u * 38 - t * 6.8 + phaseShift) * 0.56 +
          Math.sin(u * 62 + t * 4.9 + phaseShift * 1.5) * 0.28 +
          Math.sin(u * 21 - t * 3.1 - phaseShift * 0.7) * 0.34;

        // Traveling energy bead moving left-to-right across the visor line
        const pulsePos = (t * 0.32) % 1;
        const pulse = Math.exp(-Math.pow((u - pulsePos) / 0.08, 2)) * 0.22;

        return midY + carrier * (envelope + pulse * edgeFade) * 33 * speakingEnergy * scale;
      };

      const buildLineGrad = (alphaCenter: number, alphaMid: number) => {
        const g = ctx.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, "rgba(255,250,242,0)");
        g.addColorStop(0.11, `rgba(244,238,229,${alphaMid * 0.65})`);
        g.addColorStop(0.32, `rgba(250,244,235,${alphaMid})`);
        g.addColorStop(0.50, `rgba(255,253,250,${alphaCenter})`);
        g.addColorStop(0.68, `rgba(250,244,235,${alphaMid})`);
        g.addColorStop(0.89, `rgba(232,216,196,${alphaMid * 0.58})`);
        g.addColorStop(1, "rgba(232,216,196,0)");
        return g;
      };

      const drawStroke = (
        phase: number,
        ampScale: number,
        lineWidth: number,
        blur: number,
        grad: CanvasGradient
      ) => {
        ctx.save();
        ctx.beginPath();
        const steps = 128;
        for (let i = 0; i <= steps; i++) {
          const u = i / steps;
          const x = u * W;
          const y = sampleY(u, phase, ampScale);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        if (blur > 0) {
          ctx.shadowColor = "rgba(255, 244, 228, 0.9)";
          ctx.shadowBlur = blur;
        }
        ctx.stroke();
        ctx.restore();
      };

      // Faint horizon baseline carrier
      const baseGrad = ctx.createLinearGradient(0, 0, W, 0);
      baseGrad.addColorStop(0, "rgba(255,248,238,0)");
      baseGrad.addColorStop(0.18, "rgba(255,248,238,0.12)");
      baseGrad.addColorStop(0.5, "rgba(255,248,238,0.24)");
      baseGrad.addColorStop(0.82, "rgba(214,194,171,0.14)");
      baseGrad.addColorStop(1, "rgba(214,194,171,0)");
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(W, midY);
      ctx.strokeStyle = baseGrad;
      ctx.lineWidth = 1;
      ctx.stroke();

      // Secondary trailing echo harmonic
      drawStroke(1.85, 0.66, 1.35, 6, buildLineGrad(0.42, 0.2));
      // Soft wide optical glass scatter bloom
      drawStroke(0, 1.0, 4.4, 18, buildLineGrad(0.36, 0.16));
      // Mid warm glow filament
      drawStroke(0, 1.0, 2.2, 8, buildLineGrad(0.75, 0.42));
      // Razor-sharp bright white core voice wave
      drawStroke(0, 1.0, 1.45, 2, buildLineGrad(0.98, 0.72));

      // Subtle traveling specular sparkle dot sliding along the waveform horizon
      if (!reduce) {
        const sparkU = 0.16 + ((t * 0.22) % 0.68);
        const sparkX = sparkU * W;
        const sparkY = sampleY(sparkU, 0, 1);
        const rad = ctx.createRadialGradient(sparkX, sparkY, 0, sparkX, sparkY, 16);
        rad.addColorStop(0, "rgba(255,253,248,0.85)");
        rad.addColorStop(0.35, "rgba(214,194,171,0.28)");
        rad.addColorStop(1, "rgba(214,194,171,0)");
        ctx.fillStyle = rad;
        ctx.beginPath();
        ctx.arc(sparkX, sparkY, 16, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!reduce) {
        raf = requestAnimationFrame(drawFrame);
      }
    };

    raf = requestAnimationFrame(drawFrame);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  return (
    <div
      ref={stageRef}
      aria-hidden="true"
      className={cn("pointer-events-none select-none relative overflow-hidden", className)}
    >
      {/* Pure 2D Studio Ambient Halo pulsing behind the robot head */}
      <div
        className="absolute max-lg:left-1/2 max-lg:top-[3.5rem] max-lg:h-[46%] max-lg:w-[80%] max-lg:-translate-x-1/2 lg:right-[2%] lg:top-[4%] lg:h-[82%] lg:w-[54%] rounded-full animate-studio-glow-breathe"
        style={{
          background:
            "radial-gradient(circle at 58% 42%, color-mix(in srgb, var(--studio-glow-warm) 46%, transparent) 0%, color-mix(in srgb, var(--studio-glow-mid) 22%, transparent) 42%, transparent 74%)",
          filter: "blur(56px)",
        }}
      />

      {/* Minimal 2D concentric orbital hairline arcs locked to the robot head position */}
      <div className="absolute aspect-[1672/941] max-lg:left-1/2 max-lg:top-[3.5rem] max-lg:w-[min(188vw,56rem)] max-lg:-translate-x-[73.7%] lg:right-0 lg:top-1/2 lg:h-full lg:w-auto lg:-translate-y-1/2">
        <svg
          viewBox="0 0 1672 941"
          preserveAspectRatio="none"
          className="h-full w-full opacity-[0.16]"
          fill="none"
        >
          <circle
            cx="1210"
            cy="380"
            r="335"
            stroke="var(--titanium-highlight)"
            strokeWidth="0.9"
            strokeDasharray="6 18"
            className="origin-[1210px_380px] animate-orbit-cw"
          />
          <circle
            cx="1210"
            cy="380"
            r="418"
            stroke="var(--accent)"
            strokeWidth="0.7"
            strokeDasharray=""
            className="origin-[1210px_380px] animate-orbit-ccw"
          />
        </svg>
      </div>

      {/* Subtle 2D pointer-tracked outer motion wrapper */}
      <motion.div
        style={reduce ? undefined : { x: gazeX, y: gazeY, rotate: gazeRot }}
        className="absolute inset-0 will-change-transform origin-[50%_40%] lg:origin-[74%_88%]"
      >
        {/* Seamless organic 2D idle head movement & breathing motion */}
        <motion.div
          animate={
            reduce
              ? undefined
              : {
                  rotate: [-0.95, 0.85, -0.45, 0.65, -0.95],
                  y: [-3, 3.5, -1.5, 2.5, -3],
                  x: [-2, 2.5, -1, 1.5, -2],
                  scale: [1.035, 1.046, 1.038, 1.048, 1.035],
                }
          }
          transition={{
            duration: 11.5,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute inset-0 overflow-hidden will-change-transform origin-[50%_40%] lg:origin-[74%_86%]"
        >
          {/* Shared exact 1672:941 coordinate space — centered on the robot head for mobile, right-anchored on desktop */}
          <div className="absolute aspect-[1672/941] max-lg:left-1/2 max-lg:top-[3.5rem] max-lg:w-[min(188vw,56rem)] max-lg:-translate-x-[73.7%] lg:right-0 lg:top-1/2 lg:h-full lg:w-auto lg:-translate-y-1/2">
            <img
              src={ROBOT_IMG}
              alt="AXIS AGENT AI assistant robot in brushed titanium with glowing voice waveform"
              draggable={false}
              className="absolute inset-0 h-full w-full block"
            />

            {/* Synchronized SVG overlay sharing identical 1672x941 geometry */}
            <svg
              viewBox="0 0 1672 941"
              preserveAspectRatio="none"
              className="absolute inset-0 h-full w-full pointer-events-none"
            >
              <defs>
                <clipPath id="axis-visor-clip">
                  <path d={VISOR_CLIP_PATH} />
                </clipPath>
                <clipPath id="axis-shell-clip">
                  <path d={SHELL_CLIP_PATH} />
                </clipPath>

                {/* Tight vertical feather for the slim waveform patch so the curved left glass highlight stays crisp */}
                <filter
                  id="axis-wave-mask-blur"
                  filterUnits="userSpaceOnUse"
                  x="924"
                  y="270"
                  width="408"
                  height="108"
                >
                  <feGaussianBlur stdDeviation="2.2 4.2" />
                </filter>

                {/* Horizontal glass-tone ramp sampled from the obsidian visor around the baked waveform */}
                <linearGradient id="axis-wave-patch-fill" x1="939" y1="0" x2="1315" y2="0" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#141312" />
                  <stop offset="10%" stopColor="#11100f" />
                  <stop offset="32%" stopColor="#0d0d0c" />
                  <stop offset="56%" stopColor="#0c0c0c" />
                  <stop offset="78%" stopColor="#0f0f0e" />
                  <stop offset="93%" stopColor="#1b1917" />
                  <stop offset="100%" stopColor="#262320" />
                </linearGradient>

                <mask id="axis-wave-ribbon-mask" maskUnits="userSpaceOnUse" x="930" y="275" width="395" height="96">
                  <path
                    d={WAVE_MASK_RIBBON_PATH}
                    fill="#ffffff"
                    filter="url(#axis-wave-mask-blur)"
                  />
                </mask>

                {/* Flowing diagonal specular reflection across the curved obsidian visor */}
                <linearGradient id="axis-visor-sheen-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="35%" stopColor="#f4eee6" stopOpacity="0.06" />
                  <stop offset="50%" stopColor="#ffffff" stopOpacity="0.24" />
                  <stop offset="65%" stopColor="#d6c2ab" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                {/* Brushed-titanium specular sweep for rear metallic dome */}
                <linearGradient id="axis-shell-sheen-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                  <stop offset="48%" stopColor="#fff8ee" stopOpacity="0.22" />
                  <stop offset="56%" stopColor="#d6c2ab" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                </linearGradient>

                {/* Travelling warm champagne-gold bezel highlight */}
                <linearGradient id="axis-rim-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#fff8ec" stopOpacity="0.95" />
                  <stop offset="50%" stopColor="#d6b88e" stopOpacity="0.88" />
                  <stop offset="100%" stopColor="#fff3de" stopOpacity="0.55" />
                </linearGradient>

                {/* Subtle engraved X emblem glow */}
                <radialGradient id="axis-emblem-glow" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#f4dfbe" stopOpacity="0.72" />
                  <stop offset="42%" stopColor="#c9ae88" stopOpacity="0.24" />
                  <stop offset="100%" stopColor="#c9ae88" stopOpacity="0" />
                </radialGradient>
              </defs>

              <g clipPath="url(#axis-visor-clip)">
                {/* Tightly feathered ribbon matching visor glass tone to conceal the full static waveform */}
                <rect
                  x="934"
                  y="278"
                  width="386"
                  height="88"
                  fill="url(#axis-wave-patch-fill)"
                  mask="url(#axis-wave-ribbon-mask)"
                />

                {/* Flowing glass light reflection sweeping across the visor dome */}
                <g className="animate-visor-sheen" style={{ mixBlendMode: "screen", transformOrigin: "1125px 360px" }}>
                  <rect
                    x="1040"
                    y="-40"
                    width="170"
                    height="820"
                    fill="url(#axis-visor-sheen-grad)"
                  />
                </g>

                {/* Secondary delicate upper-dome specular rim shimmer */}
                <path
                  d="M 960 292 C 972 184, 1032 98, 1118 58"
                  stroke="#fffaf2"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  strokeOpacity="0.32"
                  strokeDasharray="120 260"
                  className="animate-rim-glint"
                  style={{ mixBlendMode: "screen" }}
                />
              </g>

              {/* Travelling warm gold reflection gliding down the curved bronze bezel rim */}
              <path
                d={RIM_GLINT_PATH}
                stroke="url(#axis-rim-grad)"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray="160 880"
                className="animate-rim-glint"
                style={{ mixBlendMode: "screen" }}
              />

              {/* Flowing brushed-titanium sheen across the rear silver shell */}
              <g clipPath="url(#axis-shell-clip)">
                <g className="animate-shell-sheen" style={{ mixBlendMode: "screen", transformOrigin: "1380px 300px" }}>
                  <rect
                    x="1300"
                    y="0"
                    width="160"
                    height="640"
                    fill="url(#axis-shell-sheen-grad)"
                  />
                </g>
              </g>

              {/* Subtle warm glint pulsing over the engraved X emblem */}
              <circle
                cx="1414"
                cy="265"
                r="24"
                fill="url(#axis-emblem-glow)"
                className="origin-[1414px_265px] animate-emblem-glint"
                style={{ mixBlendMode: "screen" }}
              />
            </svg>

            {/* Live 60fps Canvas 2D pulsing voice waveform rendered as a native HTML overlay aligned to the visor */}
            <div
              className="pointer-events-none absolute flex items-center justify-center"
              style={{
                left: "56.34%",
                top: "27.79%",
                width: "22.01%",
                height: "14.45%",
                transform: "rotate(-4.54deg)",
              }}
            >
              <div
                ref={glowRef}
                className="pointer-events-none absolute inset-x-[12%] top-[24%] h-[52%] rounded-full"
                style={{
                  background:
                    "radial-gradient(ellipse at center, rgba(255,248,236,0.55) 0%, rgba(201,174,136,0.18) 48%, transparent 78%)",
                  filter: "blur(18px)",
                  opacity: 0.24,
                }}
              />
              <canvas
                ref={canvasRef}
                className="relative h-full w-full"
              />
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Seamless obsidian vignettes merging the robot organically into the page canvas */}
      <div
        className="absolute inset-0 hidden lg:block"
        style={{
          background:
            "linear-gradient(90deg, var(--background) 0%, color-mix(in srgb, var(--background) 97%, transparent) 22%, color-mix(in srgb, var(--background) 82%, transparent) 42%, color-mix(in srgb, var(--background) 24%, transparent) 60%, transparent 78%)",
        }}
      />
      <div
        className="absolute inset-0 lg:hidden"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--background) 34%, transparent) 0%, transparent 18%, transparent 48%, color-mix(in srgb, var(--background) 78%, transparent) 64%, var(--background) 76%, var(--background) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-[28%]"
        style={{
          background:
            "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--background) 58%, transparent) 58%, var(--background) 100%)",
        }}
      />
      <div
        className="absolute inset-x-0 top-0 h-[16%]"
        style={{
          background:
            "linear-gradient(0deg, transparent 0%, color-mix(in srgb, var(--background) 62%, transparent) 100%)",
        }}
      />
    </div>
  );
};

export default AnimatedRobotStage;
