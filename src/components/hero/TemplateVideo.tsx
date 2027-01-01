"use client";

import { useEffect, useRef, useState } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { localMediaSrc } from "@/components/kit/mediaSrc";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TemplateVideoProps = {
  src: string;
  poster?: string;
  alt?: string;
  ariaHidden?: boolean;
  posterLoading?: "eager" | "lazy";
  paused?: boolean;
  className?: string;
};

const MAX_RETRIES = 25;

const applyPlaybackAttributes = (video: HTMLVideoElement) => {
  video.defaultMuted = true;
  video.muted = true;
  video.loop = true;
  video.autoplay = true;
  video.playsInline = true;
  video.controls = false;
  if (!video.hasAttribute("muted")) video.setAttribute("muted", "");
  if (!video.hasAttribute("autoplay")) video.setAttribute("autoplay", "");
  if (!video.hasAttribute("loop")) video.setAttribute("loop", "");
  if (!video.hasAttribute("playsinline")) video.setAttribute("playsinline", "");
  if (!video.hasAttribute("webkit-playsinline")) video.setAttribute("webkit-playsinline", "");
  if (video.getAttribute("preload") !== "auto") video.setAttribute("preload", "auto");
};

const TemplateVideo = ({
  src,
  poster,
  alt,
  ariaHidden,
  posterLoading = "eager",
  paused = false,
  className,
}: TemplateVideoProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const resolvedSrc = localMediaSrc(src);
  const [loadedSrc, setLoadedSrc] = useState<string | null>(null);
  const hasFrame = loadedSrc === resolvedSrc;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (paused) {
      video.autoplay = false;
      if (video.hasAttribute("autoplay")) video.removeAttribute("autoplay");
      if (!video.paused) video.pause();
      return;
    }

    let active = true;
    let retries = 0;
    let retryTimer: number | undefined;
    let resumeTimer: number | undefined;

    const clearRetry = () => {
      if (retryTimer !== undefined) {
        window.clearTimeout(retryTimer);
        retryTimer = undefined;
      }
    };

    const clearResume = () => {
      if (resumeTimer !== undefined) {
        window.clearTimeout(resumeTimer);
        resumeTimer = undefined;
      }
    };

    const markReady = () => {
      if (!active) return;
      setLoadedSrc(resolvedSrc);
    };

    const attemptPlay = () => {
      if (!active || !video.isConnected) return;
      if (!video.paused && !video.ended) {
        clearRetry();
        return;
      }
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.then(
          () => {
            clearRetry();
            retries = 0;
          },
          () => {
            if (!active || !video.isConnected || retries >= MAX_RETRIES) return;
            retries += 1;
            const delay = retries < 6 ? 250 : retries < 14 ? 600 : 1000;
            clearRetry();
            retryTimer = window.setTimeout(attemptPlay, delay);
          },
        );
      }
    };

    const onLoadedData = () => {
      markReady();
      attemptPlay();
    };

    const onPlaying = () => {
      clearRetry();
      clearResume();
      retries = 0;
      markReady();
      detachGestureNudge();
    };

    const onCanPlay = () => {
      attemptPlay();
    };

    const onEnded = () => {
      if (!active || !video.isConnected) return;
      video.currentTime = 0;
      attemptPlay();
    };

    const onPause = () => {
      if (!active || !video.isConnected || document.visibilityState !== "visible" || video.seeking) return;
      clearResume();
      resumeTimer = window.setTimeout(() => {
        if (active && video.isConnected && document.visibilityState === "visible" && video.paused) {
          attemptPlay();
        }
      }, 120);
    };

    const onStalledOrWaiting = () => {
      if (!active || !video.isConnected || !video.paused) return;
      attemptPlay();
    };

    const onVisibilityOrShow = () => {
      if (document.visibilityState === "visible") {
        retries = 0;
        attemptPlay();
      }
    };

    const onGestureNudge = () => {
      retries = 0;
      attemptPlay();
    };

    const detachGestureNudge = () => {
      document.removeEventListener("touchstart", onGestureNudge);
      document.removeEventListener("pointerdown", onGestureNudge);
    };

    applyPlaybackAttributes(video);
    const rafId = video.readyState >= 2 ? window.requestAnimationFrame(markReady) : undefined;

    video.addEventListener("loadedmetadata", onCanPlay);
    video.addEventListener("loadeddata", onLoadedData);
    video.addEventListener("canplay", onCanPlay);
    video.addEventListener("playing", onPlaying);
    video.addEventListener("ended", onEnded);
    video.addEventListener("pause", onPause);
    video.addEventListener("stalled", onStalledOrWaiting);
    video.addEventListener("waiting", onStalledOrWaiting);
    document.addEventListener("visibilitychange", onVisibilityOrShow);
    window.addEventListener("pageshow", onVisibilityOrShow);
    document.addEventListener("touchstart", onGestureNudge, { passive: true });
    document.addEventListener("pointerdown", onGestureNudge, { passive: true });

    attemptPlay();

    return () => {
      active = false;
      if (rafId !== undefined) window.cancelAnimationFrame(rafId);
      clearRetry();
      clearResume();
      detachGestureNudge();
      video.removeEventListener("loadedmetadata", onCanPlay);
      video.removeEventListener("loadeddata", onLoadedData);
      video.removeEventListener("canplay", onCanPlay);
      video.removeEventListener("playing", onPlaying);
      video.removeEventListener("ended", onEnded);
      video.removeEventListener("pause", onPause);
      video.removeEventListener("stalled", onStalledOrWaiting);
      video.removeEventListener("waiting", onStalledOrWaiting);
      document.removeEventListener("visibilitychange", onVisibilityOrShow);
      window.removeEventListener("pageshow", onVisibilityOrShow);
      if (!video.paused) video.pause();
    };
  }, [resolvedSrc, paused]);

  return (
    <div className="relative h-full w-full">
      {poster && !hasFrame && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          loading={posterLoading}
          decoding="async"
          className={cn(className, "pointer-events-none absolute inset-0")}
        />
      )}
      <video
        ref={videoRef}
        data-webild-media=""
        src={resolvedSrc}
        autoPlay={!paused}
        muted
        loop
        playsInline
        preload="auto"
        controls={false}
        disablePictureInPicture
        disableRemotePlayback
        aria-hidden={ariaHidden || undefined}
        aria-label={ariaHidden ? undefined : alt || undefined}
        onLoadedData={() => setLoadedSrc(resolvedSrc)}
        onPlaying={() => setLoadedSrc(resolvedSrc)}
        className={cn("relative transform-gpu", className, poster && !hasFrame && "bg-transparent shadow-none")}
      />
    </div>
  );
};

export default TemplateVideo;
