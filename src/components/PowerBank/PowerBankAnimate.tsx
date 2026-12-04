"use client";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STAGE_TIMES: [number, number][] = [
  [0, 6],
  [6, 13],
  [13, 18],
  [18, 22],
  [22, 26],
  [26, 31],
  [31, 41],
  [40, 47],
  [47, 60],
];

export default function PowerBankAnimate() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const stages = 9;
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentStage, setCurrentStage] = useState<number>(1);
  const [visibleStageContent, setVisibleStageContent] = useState<number | null>(null);

  const stageTimeoutRef = useRef<number | null>(null);
  const stageStartTimesRef = useRef<number[] | null>(null);
  const segmentDurationsRef = useRef<number[] | null>(null);
  const isTransitioningRef = useRef<boolean>(false);
  const completedStagesRef = useRef<boolean[]>(Array(stages).fill(false));
  const segStartRef = useRef<number | null>(null);
  const segDurationRef = useRef<number | null>(null);
  const wheelAccumRef = useRef<number>(0);
  const touchAccumRef = useRef<number>(0);
  const lastTouchYRef = useRef<number | null>(null);
  const prevBodyOverflowRef = useRef<string | null>(null);

  const thresholdFactor = 0.2;
  const enterDelay = 0.18;
  const enterDuration = 0.45;
  const exitDuration = 0.12;

  const [videoSrc, setVideoSrc] = useState<string>("/videos/power-bank-video.mp4");

  function markStageCompleted(stageIdx: number) {
    completedStagesRef.current = [
      ...completedStagesRef.current.slice(0, stageIdx - 1),
      true,
      ...completedStagesRef.current.slice(stageIdx),
    ];
    setVisibleStageContent(stageIdx);
    window.setTimeout(() => {
      isTransitioningRef.current = false;
    }, 120);
  }

  function safeClearTimeout(ref: React.MutableRefObject<number | null>) {
    if (ref.current) {
      window.clearTimeout(ref.current);
      ref.current = null;
    }
  }

  function attemptPlayWithFallback(stageToShow: number, segDuration = 2) {
    const v = videoRef.current;
    safeClearTimeout(stageTimeoutRef);

    if (!v) {
      markStageCompleted(stageToShow);
      return;
    }

    const MIN_PLAYABLE = 0.15;
    const shouldTryPlay = segDuration >= MIN_PLAYABLE;

    if (!shouldTryPlay) {
      try {
        v.pause();
      } catch (e) {}
      segStartRef.current = null;
      segDurationRef.current = null;
      markStageCompleted(stageToShow);
      return;
    }

    let didStart = false;
    try {
      const p = v.play();
      if (p && typeof (p as any).then === "function") {
        (p as any)
          .then(() => {
            didStart = true;
          })
          .catch(() => {
            try {
              v.pause();
            } catch (e) {}
            segStartRef.current = null;
            segDurationRef.current = null;
            if (!completedStagesRef.current[stageToShow - 1]) markStageCompleted(stageToShow);
          });
      } else {
        didStart = true;
      }
    } catch (e) {
      try {
        v.pause();
      } catch (err) {}
      segStartRef.current = null;
      segDurationRef.current = null;
      if (!completedStagesRef.current[stageToShow - 1]) markStageCompleted(stageToShow);
      return;
    }

    const safetyMs = Math.max(500, segDuration * 1000);
    stageTimeoutRef.current = window.setTimeout(() => {
      stageTimeoutRef.current = null;
      if (!completedStagesRef.current[stageToShow - 1]) {
        try {
          v.pause();
        } catch (e) {}
        segStartRef.current = null;
        segDurationRef.current = null;
        markStageCompleted(stageToShow);
      }
    }, safetyMs + 250);
  }

  function attachOneTimeUserPlay() {
    const tryPlay = () => {
      const v = videoRef.current;
      if (!v) return cleanup();
      try {
        const p = v.play();
        if (p && typeof (p as any).then === "function") {
          (p as any).then(() => cleanup()).catch(() => cleanup());
        } else cleanup();
      } catch (e) {
        cleanup();
      }
    };
    function onTouch() {
      tryPlay();
    }
    function cleanup() {
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("click", onTouch);
    }
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("click", onTouch, { passive: true });
  }

  useEffect(() => {
    if (Array.isArray(STAGE_TIMES) && STAGE_TIMES.length === stages) {
      const starts: number[] = [];
      const durations: number[] = [];
      for (let i = 0; i < stages; i++) {
        const [sRaw, eRaw] = STAGE_TIMES[i];
        const s = Math.max(0, Number(sRaw ?? 0));
        const e = Math.max(s + 0.01, Number(eRaw ?? s + 0.01));
        starts.push(s);
        durations.push(Math.max(0.01, e - s));
      }
      stageStartTimesRef.current = starts;
      segmentDurationsRef.current = durations;
      setIsLoaded(true);
    } else {
      const v = videoRef.current;
      if (v && v.duration && isFinite(v.duration)) {
        const per = v.duration / stages;
        stageStartTimesRef.current = Array.from({ length: stages }, (_, i) => i * per);
        segmentDurationsRef.current = Array.from({ length: stages }, () => per);
        setIsLoaded(true);
      } else {
        stageStartTimesRef.current = Array.from({ length: stages }, (_, i) => i * 2);
        segmentDurationsRef.current = Array.from({ length: stages }, () => 2);
        setIsLoaded(true);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    prevBodyOverflowRef.current = document.body.style.overflow ?? "";
    if (visibleStageContent !== 9) {
      document.body.style.overflow = "hidden";
    }
    return () => {
      try {
        document.body.style.overflow =
          prevBodyOverflowRef.current === null ? "" : prevBodyOverflowRef.current;
      } catch (e) {}
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (visibleStageContent === 9) {
      try {
        document.body.style.overflow =
          prevBodyOverflowRef.current && prevBodyOverflowRef.current !== ""
            ? prevBodyOverflowRef.current
            : "hidden";
      } catch (e) {}
    } else {
      try {
        document.body.style.overflow = "hidden";
      } catch (e) {}
    }
  }, [visibleStageContent]);

  function goToStage(stage: number, { playSegment = true } = {}) {
    const clamped = Math.max(1, Math.min(stages, stage));
    if (isTransitioningRef.current) return;
    isTransitioningRef.current = true;
    setCurrentStage(clamped);
    setVisibleStageContent(null);
    safeClearTimeout(stageTimeoutRef);

    const v = videoRef.current;
    let seekTime = 0;
    let segDuration = 2;
    if (stageStartTimesRef.current && segmentDurationsRef.current) {
      seekTime = stageStartTimesRef.current[clamped - 1] ?? 0;
      segDuration = segmentDurationsRef.current[clamped - 1] ?? 2;
    } else if (v && v.duration && isFinite(v.duration)) {
      const per = v.duration / stages;
      seekTime = per * (clamped - 1);
      segDuration = per;
    }

    segStartRef.current = null;
    segDurationRef.current = null;

    try {
      if (v) {
        const safeMax = Math.max(0, (v.duration || 0) - 0.01);
        v.currentTime = Math.min(Math.max(0, seekTime), safeMax);
      }
    } catch (e) {}

    if (!playSegment) {
      try {
        if (v) v.pause();
      } catch (e) {}
      segStartRef.current = null;
      segDurationRef.current = null;
      markStageCompleted(clamped);
      stageTimeoutRef.current = window.setTimeout(() => {
        stageTimeoutRef.current = null;
      }, 420);
      wheelAccumRef.current = 0;
      touchAccumRef.current = 0;
      return;
    }

    if (v) {
      segStartRef.current = seekTime;
      segDurationRef.current = segDuration;
      completedStagesRef.current[clamped - 1] = false;

      attemptPlayWithFallback(clamped, segDuration);

      attachOneTimeUserPlay();
    } else {
      segStartRef.current = null;
      segDurationRef.current = null;
      markStageCompleted(clamped);
      stageTimeoutRef.current = window.setTimeout(() => {
        stageTimeoutRef.current = null;
        isTransitioningRef.current = false;
      }, 420);
    }

    wheelAccumRef.current = 0;
    touchAccumRef.current = 0;
  }

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    function onTimeUpdate() {
      const vv = videoRef.current;
      if (!vv) return;
      const segStart = segStartRef.current;
      const segDuration = segDurationRef.current;
      if (segStart == null || segDuration == null) return;
      try {
        const now = vv.currentTime;
        const thresholdTime = segStart + segDuration * 0.75;
        if (now + 0.02 >= thresholdTime) {
          safeClearTimeout(stageTimeoutRef);
          try {
            vv.pause();
          } catch (e) {}
          markStageCompleted(currentStage);
          segStartRef.current = null;
          segDurationRef.current = null;
        }
      } catch (e) {}
    }
    v.addEventListener("timeupdate", onTimeUpdate);
    return () => v.removeEventListener("timeupdate", onTimeUpdate);
  }, [currentStage]);

  useEffect(() => {
    if (!isLoaded) return;
    const v = videoRef.current;
    if (v && v.readyState >= 1) {
      goToStage(1, { playSegment: true });
    }
  }, [isLoaded]);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    function getThresholdPx() {
      const elLocal = containerRef.current;
      if (!elLocal) return 80;
      return Math.max(80, elLocal.clientHeight * thresholdFactor);
    }
    function onWheel(e: WheelEvent) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (isTransitioningRef.current) {
        if ((currentStage === 1 && e.deltaY < 0) || (currentStage === stages && e.deltaY > 0)) {
          wheelAccumRef.current = 0;
          return;
        }
        e.preventDefault();
        return;
      }
      const delta = e.deltaY;
      if ((currentStage === 1 && delta < 0) || (currentStage === stages && delta > 0)) {
        wheelAccumRef.current = 0;
        return;
      }
      e.preventDefault();
      wheelAccumRef.current += delta;
      const threshold = getThresholdPx();
      if (wheelAccumRef.current > threshold) {
        if (currentStage < stages) goToStage(currentStage + 1);
        wheelAccumRef.current = 0;
      } else if (wheelAccumRef.current < -threshold) {
        if (currentStage > 1) goToStage(currentStage - 1);
        wheelAccumRef.current = 0;
      }
      if (wheelAccumRef.current > threshold * 3) wheelAccumRef.current = threshold * 3;
      if (wheelAccumRef.current < -threshold * 3) wheelAccumRef.current = -threshold * 3;
    }

    function onTouchStart(ev: TouchEvent) {
      lastTouchYRef.current = ev.touches[0].clientY;
      touchAccumRef.current = 0;
    }
    function onTouchMove(ev: TouchEvent) {
      if (ev.touches.length !== 1 || lastTouchYRef.current == null) return;
      if (isTransitioningRef.current) {
        const yNow = ev.touches[0].clientY;
        const dyTest = lastTouchYRef.current - yNow;
        if ((currentStage === 1 && dyTest < 0) || (currentStage === stages && dyTest > 0)) {
          touchAccumRef.current = 0;
          lastTouchYRef.current = yNow;
          return;
        }
        ev.preventDefault();
        lastTouchYRef.current = yNow;
        return;
      }
      const y = ev.touches[0].clientY;
      const dy = lastTouchYRef.current - y;
      lastTouchYRef.current = y;
      if ((currentStage === 1 && dy < 0) || (currentStage === stages && dy > 0)) {
        touchAccumRef.current = 0;
        return;
      }
      ev.preventDefault();
      touchAccumRef.current += dy;
      const threshold = getThresholdPx();
      if (touchAccumRef.current > threshold) {
        if (currentStage < stages) goToStage(currentStage + 1);
        touchAccumRef.current = 0;
      } else if (touchAccumRef.current < -threshold) {
        if (currentStage > 1) goToStage(currentStage - 1);
        touchAccumRef.current = 0;
      }
      if (touchAccumRef.current > threshold * 3) touchAccumRef.current = threshold * 3;
      if (touchAccumRef.current < -threshold * 3) touchAccumRef.current = -threshold * 3;
    }
    function onTouchEnd() {
      lastTouchYRef.current = null;
      touchAccumRef.current = 0;
    }

    el.addEventListener("wheel", onWheel as any, { passive: false });
    el.addEventListener("touchstart", onTouchStart as any, { passive: false });
    el.addEventListener("touchmove", onTouchMove as any, { passive: false });
    el.addEventListener("touchend", onTouchEnd as any, { passive: true });

    return () => {
      el.removeEventListener("wheel", onWheel as any);
      el.removeEventListener("touchstart", onTouchStart as any);
      el.removeEventListener("touchmove", onTouchMove as any);
      el.removeEventListener("touchend", onTouchEnd as any);
    };
  }, [currentStage]);

  useEffect(() => {
    return () => {
      safeClearTimeout(stageTimeoutRef);
    };
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 640px)");
    function applySource(e?: MediaQueryListEvent) {
      if ((e && e.matches) || mq.matches) {
        setVideoSrc("/videos/power-bank-video-mob.mp4");
      } else {
        setVideoSrc("/videos/power-bank-video.mp4");
      }
    }
    applySource();
    if (typeof mq.addEventListener === "function") {
      mq.addEventListener("change", applySource);
      return () => mq.removeEventListener("change", applySource);
    } else if (typeof mq.addListener === "function") {
      mq.addListener(applySource as any);
      return () => mq.removeListener(applySource as any);
    }
  }, []);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    try {
      v.src = videoSrc;
      v.load();
    } catch (e) {}
    attachOneTimeUserPlay();
    return () => {};
  }, [videoSrc]);

  const headings = [
    "15 W Magnetic Wireless Charging",
    "MagSafe Compatibility",
    "Digital Battery Percentage Indicator",
    "10,000 mAh Capacity",
    "22.5 W Wired Fast Charging",
    "Advanced Safety Protections",
    "Built-in Stand",
  ];
  const [activeIndex, setActiveIndex] = useState(0);
  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % headings.length);
    }, 1500);
    return () => window.clearInterval(id);
  }, [headings.length]);

  const animateTransition = {
    opacity: { duration: enterDuration, delay: enterDelay },
    y: { duration: enterDuration, delay: enterDelay },
  };
  const exitTransition = { duration: exitDuration };

  function handleDotClick(idx: number) {
    goToStage(idx, { playSegment: true });
  }

  function onVideoLoadedMetadata() {
    try {
      videoRef.current?.pause();
    } catch (e) {}
    if (!isLoaded) return;
    try {
      const v = videoRef.current;
      if (v && stageStartTimesRef.current) {
        const seekTime = stageStartTimesRef.current[0] ?? 0;
        const safeMax = Math.max(0, (v.duration || 0) - 0.01);
        v.currentTime = Math.min(Math.max(0, seekTime), safeMax);
      }
    } catch (e) {}
    goToStage(1, { playSegment: true });
  }

  return (
    <section className="bg-[#030303] relative overflow-hidden">
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Link href="/" className="underline">Home</Link> &gt;
        <Link href="/products" className="underline">Products</Link> &gt;
        <Link href="/products/mobile-accessories" className="underline">Mobile Accessories</Link> &gt;
        <span>Power Bank</span>
      </div>

      <div ref={containerRef} className="relative w-full h-[calc(100vh-80px)] max-md:h-[calc(100vh-125px)]" style={{ touchAction: "none" }}>
        <div className="w-full h-full">
          <video
            ref={videoRef}
            muted
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
            onLoadedMetadata={onVideoLoadedMetadata}
          />
        </div>

        <AnimatePresence mode="wait">
          {currentStage === 1 && visibleStageContent === 1 && (
            <motion.div
              key="stage-1"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-between gap-5 max-sm:gap-2 w-full">
                <div className="w-[500px] mx-auto text-center max-sm:pb-15">
                  <motion.h2
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                    className="font-black italic text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] leading-[107%] tracking-[-3%] uppercase text-[#EE1C25]"
                  >
                    Eveready
                  </motion.h2>
                  <motion.h2
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                    className="font-black italic text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] leading-[107%] tracking-[-3%] uppercase text-white"
                  >
                    PB31 Powerbank
                  </motion.h2>
                </div>
              </div>
            </motion.div>
          )}

          {currentStage === 2 && visibleStageContent === 2 && (
            <motion.div
              key="stage-2"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-center max-sm:items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-between gap-5 max-sm:gap-2 w-full">
                <motion.div
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                  className="w-[400px] max-lg:w-[300px] max-md:w-[250px] max-sm:w-full"
                >
                  <h2 className="font-black italic text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] uppercase text-[#EE1C25] leading-[107%]">
                    Eveready{" "}
                    <span className="text-white block">PB31 Powerbank</span>
                  </h2>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: -50 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                  className="w-[450px] max-xl:w-[360px] max-lg:w-[250px] max-md:w-[210px] max-sm:w-full max-sm:pb-10"
                >
                  <h2 className="font-bold text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] text-white max-lg:leading-[107%]">
                    Snap. Charge. Go.
                  </h2>
                  <p className="mt-3 text-[26px] max-xl:text-[22px] max-md:text-[14px] leading-[107%] text-white">
                    Featuring a{" "}
                    <span className="text-[#EE1C25]">
                      MagSafe-compatible design
                    </span>
                    , the power bank securely attaches to your devices for
                    effortless wireless charging on the go.
                  </p>
                </motion.div>
              </div>
            </motion.div>
          )}

          {currentStage === 3 && visibleStageContent === 3 && (
            <motion.div
              key="stage-3"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-center max-sm:items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-end w-full">
                <div className="w-[780px] max-2xl:w-[600px] max-xl:w-[500px] max-lg:w-[360px] max-md:w-[330px] max-sm:w-full relative max-sm:pb-10">
                  <h2 className="font-black italic text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] leading-[107%] tracking-[-3%] text-white">
                    <span className="text-[#EE1C25]">Switch ON</span> your power
                    bank with a simple press of the power button to enjoy
                    seamless charging whenever you need it.
                  </h2>
                </div>
              </div>
            </motion.div>
          )}

          {currentStage === 4 && visibleStageContent === 4 && (
            <motion.div
              key="stage-4"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-center w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-end w-full">
                <div className="w-[500px] max-sm:w-full flex flex-wrap relative max-xl:justify-end">
                  <h2 className="font-black italic text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] leading-[107%] tracking-[-3%] text-white transform translate-y-[40px] max-xl:translate-y-[60px] max-md:translate-y-[110px]">
                    15W magnetic wireless{" "}
                    <span className="text-[#EE1C25] block">Charging</span>
                  </h2>
                  <h2 className="font-bold italic text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] leading-[107%] tracking-[-3%] text-white transform translate-x-[-200px] max-sm:translate-x-[-50px] translate-y-[210px] max-md:translate-y-[160px]">
                    22.5W blazing-fast wired{" "}
                    <span className="text-[#EE1C25] block">Charging</span>
                  </h2>
                </div>
              </div>
            </motion.div>
          )}

          {currentStage === 5 && visibleStageContent === 5 && (
            <motion.div
              key="stage-5"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-center max-sm:items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-end w-full">
                <div className="w-[600px] max-xl:w-[500px] max-lg:w-[360px] max-md:w-[290px] max-sm:w-full relative pb-6 max-sm:pb-15">
                  <h2 className="font-normal text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] max-sm:text-[22px] leading-[107%] tracking-[-3%] text-white">
                    Comes with a{" "}
                    <span className="text-[#EE1C25]">
                      built-in magnetic stand
                    </span>{" "}
                    for hands-free viewing and seamless convenience on the go
                  </h2>
                </div>
              </div>
            </motion.div>
          )}

          {currentStage === 6 && visibleStageContent === 6 && (
            <motion.div
              key="stage-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-center max-sm:items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-end w-full">
                <div className="w-[650px] max-2xl:w-[600px] max-xl:w-[500px] max-lg:w-[360px] max-md:w-[330px] max-sm:w-full relative max-sm:pb-10">
                  <h2 className="font-extrabold text-[40px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[22px] max-sm:text-[22px] leading-[107%] tracking-[-3%] text-white">
                    Smart <span className="text-[#EE1C25]">LED</span> indicator
                    shows how much power you've got left.
                  </h2>
                </div>
              </div>
            </motion.div>
          )}

          {currentStage === 7 && visibleStageContent === 7 && (
            <motion.div
              key="stage-7"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-start w-full">
                <div className="w-[600px] max-2xl:w-[550px] max-xl:w-[400px] max-lg:w-[300px] max-md:w-[250px] max-sm:w-full pb-[80px] max-sm:pb-[50px]">
                  <h2 className="font-extrabold italic text-[36px] max-xl:text-[30px] max-lg:text-[26px] max-sm:text-[22px] leading-[107%] tracking-[-3%] text-white">
                    <span className="text-[#EE1C25]">Sleek</span> and{" "}
                    <span className="text-[#EE1C25]">Stylish</span> form factor
                    that easily slips into your bag or pocket.
                  </h2>
                </div>
              </div>
            </motion.div>
          )}

          {currentStage === 8 && visibleStageContent === 8 && (
            <motion.div
              key="stage-8"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-start w-full">
                <div className="w-[600px] max-2xl:w-[550px] max-xl:w-[400px] max-lg:w-[300px] max-md:w-[250px] max-sm:w-full pb-[80px] max-sm:pb-[50px]">
                  <h2 className="font-extrabold italic text-[36px] max-xl:text-[30px] max-lg:text-[26px] max-sm:text-[22px] leading-[107%] tracking-[-3%] text-white">
                    <span className="text-[#EE1C25]">Sleek</span> and{" "}
                    <span className="text-[#EE1C25]">Stylish</span> form factor
                    that easily slips into your bag or pocket.
                  </h2>
                </div>
              </div>
            </motion.div>
          )}

          {currentStage === 9 && visibleStageContent === 9 && (
            <motion.div
              key="stage-9"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0, transition: animateTransition }}
              exit={{ opacity: 0, y: -20, transition: exitTransition }}
              className="banner_stage h-full flex items-center max-sm:items-end w-full absolute inset-0 max-w-[1600px] mx-auto py-20 max-sm:py-10 pointer-events-none px-5"
            >
              <div className="flex flex-wrap justify-between gap-5 max-sm:gap-2 w-full items-center max-sm:pb-10">
                <div className="w-[650px] max-2xl:w-[500px] max-xl:w-[450px] max-lg:w-[350px] max-md:w-[290px] max-sm:w-full text-white space-y-2 pl-[50px] max-lg:pl-[20px] max-md:hidden">
                  {headings.map((text, index) => (
                    <h2
                      key={index}
                      className={`font-black italic text-[32px] max-2xl:text-[30px] max-xl:text-[26px] max-lg:text-[24px] max-md:text-[22px] max-sm:text-[18px] uppercase leading-[107%] transition-all duration-500`}
                      style={{
                        opacity: index === activeIndex ? 1 : 0.1,
                        transform:
                          index === activeIndex ? "scale(1.2)" : "scale(1)",
                      }}
                    >
                      {text}
                    </h2>
                  ))}
                </div>

                <div className="w-[450px] max-xl:w-[350px] max-lg:w-[260px] max-md:w-[200px] max-sm:w-full">
                  <p className="text-[20px] max-xl:text-[18px] max-lg:text-[16px] max-md:text-[14px] leading-[130%] text-white">
                    Wireless charging made convenient on the move with Eveready
                    PB31 Powerbank. From fast charging to sleek design, every
                    detail of this powerbank is designed to offer performance,
                    reliability, and hassle-free operation. Explore its full
                    specs and see why it is your ultimate on-the-go companion.
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
