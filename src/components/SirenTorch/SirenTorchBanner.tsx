"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MultiPurposeTorch from "./MultiPurposeTorch";

export default function SirenTorchBanner() {
  const [videoSrc, setVideoSrc] = useState(
    "/videos/360-rotate-torch-video-new_02.webm"
  );
  const [currentStage, setCurrentStage] = useState<number>(1);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const activeStage = useRef<number>(1);
  const [isLoaded, setIsLoaded] = useState(false);
  const [animateVideo, setAnimateVideo] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.2;
    }
  }, [videoSrc]);

  useEffect(() => {
    if (currentStage === 2) {
      const timer = setTimeout(() => {
        setAnimateVideo(true);
      }, 500);
      return () => clearTimeout(timer);
    } else {
      setAnimateVideo(false);
    }
  }, [currentStage]);

  // Torch color change
  const handleColorClick = (color: string) => {
    switch (color) {
      case "red":
        setVideoSrc("/videos/360-rotate-torch-video-new_02.webm");
        break;
      case "blue":
        setVideoSrc("/videos/360-rotate-torch-video-new-sky-blue.webm");
        break;
      case "green":
        setVideoSrc("/videos/360-rotate-torch-video-new-lime-green.webm");
        break;
      default:
        setVideoSrc("/videos/360-rotate-torch-video-new_02.webm");
    }
  };

  useEffect(() => {
    let ctx: gsap.Context | null = null;
    let ScrollTriggerModule: any = null;

    async function setupAnimation() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      ScrollTriggerModule = ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      if (!containerRef.current) return;

      ScrollTrigger.getAll().forEach((st) => st.kill());

      ctx = gsap.context(() => {
        gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "+=900%",
            scrub: 1,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              const progress = self.progress;
              let newStage = 1;

              if (progress < 0.15) newStage = 1;
              else if (progress < 0.3) newStage = 2;
              else newStage = 3;

              if (newStage !== activeStage.current) {
                activeStage.current = newStage;
                setCurrentStage(newStage);
              }
            },
          },
        });
      }, containerRef);

      ScrollTrigger.refresh();
    }

    const timeout = setTimeout(setupAnimation, 300);

    return () => {
      clearTimeout(timeout);
      if (ctx) ctx.revert();
      if (ScrollTriggerModule) {
        ScrollTriggerModule.getAll().forEach((st: any) => st.kill());
      }
    };
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);

      setCurrentStage(1);
      activeStage.current = 1;

      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
      });
    }
  }, []);

  const renderCommonStageUI = () => {
    if (currentStage === 1) return null;
    return (
      <div className="w-full absolute top-1/4 left-0 px-40 max-lg:px-0 text-left pointer-events-none">
        <h2 className="font-extrabold italic text-[90px] max-xl:text-[65px] max-md:text-[45px] max-sm:text-[34px] leading-[105%] tracking-[-0.04em] uppercase text-[#8888881A]">
          Siren
        </h2>
        <h3 className="font-extrabold italic text-[300px] max-xl:text-[200px] max-md:text-[130px] max-sm:text-[90px] leading-[105%] tracking-[-0.04em] uppercase text-[#8888881A] mt-[-55px] max-xl:mt-[-25px] max-sm:mt-[-15px] ml-[-30px] max-xl:ml-[-20px] max-sm:ml-[-10px]">
          Torch
        </h3>
      </div>
    );
  };

  return (
    <section className="relative overflow-hidden bg-[#141414]">
      {/* Breadcrumb */}
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Link href="/" className="underline">
          Home
        </Link>{" "}
        &gt;
        <Link href="/products" className="underline">
          Products
        </Link>{" "}
        &gt;
        <Link href="/lighting" className="underline">
          Flashlight
        </Link>{" "}
        &gt;
        <span>Siren Torch</span>
      </div>

      <div
        ref={containerRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden"
      >
        <AnimatePresence mode="wait">
          {/* Stage 1 */}
          {currentStage === 1 && (
            <motion.div
              key="stage1"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-[url('/images/siren-tourch-banner.jpg')] bg-cover bg-center"
            >
              <div className="h-full flex flex-wrap items-end justify-center w-full max-w-[1600px] mx-auto gap-[20px]">
                <div className="w-full text-center relative z-10">
                  <h1>
                    <motion.span
                      initial={{ opacity: 0, x: -100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: 0.3,
                      }}
                      className="font-thin italic text-[80px] max-2xl:text-[60px] max-xl:text-[60px] max-lg:text-[30px] max-sm:text-[24px] leading-[89%] tracking-[-0.03em] uppercase text-[#C2C2C2] block"
                    >
                      EVEREADY{" "}
                      <span className="font-light text-[#EE1C25]">
                        Siren Torch
                      </span>
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: 0.3,
                      }}
                      className="font-black italic text-[200px] max-2xl:text-[160px] max-xl:text-[140px] max-lg:text-[80px] max-sm:text-[60px] leading-[80%] tracking-[-0.03em] uppercase text-[#fff] mt-[-20px] max-xl:mt-[-10px] max-lg:mt-0 opacity-70"
                    >
                      Safety
                    </motion.span>
                    <motion.span
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: "easeOut",
                        delay: 0.3,
                      }}
                      className="font-black italic text-[100px] max-2xl:text-[80px] max-xl:text-[80px] max-lg:text-[50px] max-sm:text-[32px] leading-[120%] tracking-[-0.03em] text-[#fff] mt-[-20px] max-lg:mt-[-10px] max-sm:mt-0 opacity-70 block"
                    >
                      Now in Your Hands
                    </motion.span>
                  </h1>
                  {/* <motion.h2
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    className="font-black italic text-[210px] max-2xl:text-[160px] max-xl:text-[140px] max-lg:text-[80px] max-sm:text-[60px] leading-[89%] tracking-[-0.03em] uppercase text-[#fff] mt-[-20px] max-xl:mt-[-10px] max-lg:mt-0 opacity-70"
                  >
                    Safety
                  </motion.h2> */}
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                  className="relative w-full flex items-center justify-center"
                >
                  <div className="absolute bottom-[40%] left-1/2 transform -translate-x-1/2">
                    <Image
                      src={"/images/tourch-light-default.png"}
                      alt="siren"
                      priority
                      width={850}
                      height={580}
                      className="object-cover"
                      quality={100}
                    />
                    <motion.div
                      className="absolute bottom-20 left-[51%] transform -translate-x-1/2 z-20 w-full"
                      animate={{ opacity: [0.5, 0, 0.5] }}
                      transition={{ repeat: Infinity, duration: 1.5 }}
                    >
                      <Image
                        src={"/images/tourch-light-animate.png"}
                        alt="siren"
                        priority
                        width={1000}
                        height={1700}
                        className="object-cover"
                        quality={100}
                      />
                    </motion.div>
                  </div>
                  <Image
                    src={"/images/siren-tourch-stage-1.png"}
                    alt="siren"
                    priority
                    width={405}
                    height={345}
                    className="object-cover relative z-10"
                    quality={100}
                  />
                </motion.div>
              </div>
            </motion.div>
          )}

          {/* Stage 2 */}
          {currentStage === 2 && (
            <motion.div
              key="stage2"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -150 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center text-white bg-[#141414]"
            >
              <div className="h-full flex items-end justify-between flex-wrap w-full max-w-[1600px] mx-auto pb-[70px]">
                <div className="relative w-full flex items-end justify-between max-sm:flex-wrap max-sm:flex-col-reverse max-sm:items-start max-sm:gap-5 px-5">
                  <div className="max-w-[440px] max-md:max-w-[70%] max-sm:max-w-full">
                    <h2 className="font-normal italic text-[56px] max-lg:text-[36px] max-md:text-[30px] max-sm:text-[26px] leading-[89%] tracking-[-0.03em] uppercase text-[#D9D9D9] mb-5 max-md:mb-3">
                      India’s 1<sup className="lowercase">st</sup>{" "}
                      <strong className="font-extrabold block">
                        Siren Torch
                      </strong>
                    </h2>
                    <p className="font-normal text-[14px] leading-[150%] tracking-[-0.02em] text-[#D9D9D9]">
                      Building on a century of trust and innovation, Eveready brings you a revolutionary product built for your personal safety. More than just a flashlight - the Eveready siren torch with a safety alarm is your personal self-defence tool to protect you in any emergency.
                    </p>
                  </div>
                  <div className="max-w-[440px]">
                    <div className="flex flex-wrap items-center gap-5 max-lg:justify-end">
                      <div>
                        <p className="font-normal text-[26px] max-lg:text-[22px] leading-[0.89] tracking-[-0.03em] text-[#D9D9D9]">
                          <strong className="font-extrabold">Colors</strong>{" "}
                          Options
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          className="border-2 border-white rounded-full h-[50px] w-[50px] max-lg:h-[40px] max-lg:w-[40px] text-[0px] overflow-hidden cursor-pointer group p-[5px] transition-all duration-500 hover:p-0"
                          onClick={() => handleColorClick("red")}
                        >
                          <span className="rounded-full bg-[#f03226] inline-block w-full h-full">
                            Color code
                          </span>
                        </button>
                        <button
                          className="border-2 border-white rounded-full h-[50px] w-[50px] max-lg:h-[40px] max-lg:w-[40px] text-[0px] overflow-hidden cursor-pointer group p-[5px] transition-all duration-500 hover:p-0"
                          onClick={() => handleColorClick("blue")}
                        >
                          <span className="rounded-full bg-[#83B8DA] inline-block w-full h-full">
                            Color code
                          </span>
                        </button>
                        <button
                          className="border-2 border-white rounded-full h-[50px] w-[50px] max-lg:h-[40px] max-lg:w-[40px] text-[0px] overflow-hidden cursor-pointer group p-[5px] transition-all duration-500 hover:p-0"
                          onClick={() => handleColorClick("green")}
                        >
                          <span className="rounded-full bg-[#B3D43F] inline-block w-full h-full">
                            Color code
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Video Section */}
                <div>
                  <div className="absolute top-1/2 max-sm:top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[980px] max-xl:max-w-[600px] w-full text-center flex justify-center items-center z-10">
                    <Image
                      src={"/images/360-rotate-torch-bg.svg"}
                      alt="siren"
                      priority
                      width={883}
                      height={228}
                      className="object-cover"
                      quality={100}
                    />
                  </div>

                  <div className="absolute z-10 top-[44%] max-sm:top-[35%] left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-[1000px] max-2xl:max-w-[850px] max-xl:max-w-[600px] max-sm:max-w-[360px] w-full text-center flex justify-center items-center">
                    <AnimatePresence mode="wait">
                      <motion.video
                        ref={videoRef}
                        key={videoSrc}
                        src={videoSrc}
                        width="883"
                        height="228"
                        autoPlay
                        loop
                        muted
                        playsInline
                        initial={{ opacity: 1, rotate: 90, scale: 2 }}
                        animate={{
                          opacity: 1,
                          rotate: animateVideo ? 0 : 90,
                          scale: animateVideo ? 1 : 2,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.8, ease: "easeInOut" }}
                        className="transform w-full h-auto"
                      />
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {/* Stage 3 */}
          {currentStage === 3 && (
            <motion.div
              key="stage3"
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="absolute inset-0 flex flex-col items-center justify-center text-white bg-[#946262]"
            >
              <MultiPurposeTorch />
            </motion.div>
          )}
        </AnimatePresence>

        {renderCommonStageUI()}
      </div>
    </section>
  );
}
