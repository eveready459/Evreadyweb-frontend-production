"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function EmergencyBulbBanner() {
  const bulbRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentStage, setCurrentStage] = useState<number>(1);
  const activeStage = useRef<number>(1);
  const [showUI, setShowUI] = useState<boolean>(false);
  const [activeIndex, setActiveIndex] = useState<string | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const uiRefs = useRef<HTMLDivElement[]>([]);

  const pointsLeft = [
    {
      id: "1",
      title: (
        <>
          Stays On During <br /> Power Cuts
        </>
      ),
      description:
        "Automatically switches to battery mode, ensuring uninterrupted lighting even when the power goes out.",
      icon: "/images/power-cut-ic.svg",
    },
    {
      id: "2",
      title: <>B22 Base</>,
      description:
        "Compatible with standard B22 holders, ensuring easy, hassle-free installation in any room.",
      icon: "/images/bayonet-ic.svg",
    },
    {
      id: "3",
      title: <>Energy Efficient</>,
      description:
        "The bulb provides bright and cool daylight (6500K) while consuming minimal power.",
      icon: "/images/digiled-ic.svg",
    },
  ];

  const pointsRight = [
    {
      id: "4",
      title: (
        <>
          Upto 3 Hour
          <br /> Battery Backup
        </>
      ),
      description:
        "The emergency bulb offers up to 3 hours of reliable battery backup during power cuts for uninterrupted illumination.",
      icon: "/images/battery-time-ic.svg",
    },
    {
      id: "5",
      title: (
        <>
          Li-On <br /> Battery
        </>
      ),
      description:
        "Features a built-in Li-ion battery for easy recharging, ideal for emergencies",
      icon: "/images/li-on-battery-ic.svg",
    },
    {
      id: "6",
      title: <>Fast Charging</>,
      description:
        "Rapid charging for reliable backup during emergencies.",
      icon: "/images/fast-charging-ic.svg",
    },
  ];

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.history.scrollRestoration = "manual";
      window.scrollTo(0, 0);

      setCurrentStage(1);
      activeStage.current = 1;
      setShowUI(false);
      setTimeout(() => setShowUI(true), 500);

      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
      });
    }
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        if (window.innerWidth <= 1023) {
          setActiveIndex(pointsLeft[0].id);
        } else {
          setActiveIndex(null);
        }
        setIsMobile(window.innerWidth <= 1023);
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }
  }, []);

  useEffect(() => {
    async function setupAnimation() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!bulbRef.current || !containerRef.current || !isLoaded) return;

      gsap.set(bulbRef.current, {
        rotation: 0,
        opacity: 0,
        scale: 2,
        position: "absolute",
        bottom: 0,
        right: 0,
      });

      uiRefs.current.forEach((el) => gsap.set(el, { opacity: 0 }));

      const mm = gsap.matchMedia();

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=400%",
          scrub: 1.5,
          pin: true,
          anticipatePin: 1,
          onUpdate: (self) => {
            const progress = self.progress;
            let newStage = 1;
            if (progress < 0.25) newStage = 1;
            else if (progress < 0.5) newStage = 2;
            else if (progress < 0.75) newStage = 3;
            else newStage = 4;

            if (newStage !== activeStage.current) {
              hideStage(activeStage.current - 1);
              showStage(newStage - 1);
              activeStage.current = newStage;
              setCurrentStage(newStage);
              setShowUI(false);
              setTimeout(() => setShowUI(true), 1500);
            }
          },
        },
      });

      // Stage Animations for Bulb
      mm.add("(min-width: 1280px)", () => {
        gsap.to(bulbRef.current, {
          rotation: 0,
          left: "40%",
          top: "0%",
          scale: 1.3,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
          onComplete: () => {
            activeStage.current = 1;
            showStage(0);
            setTimeout(() => setShowUI(true), 2000);
          },
        });
      });
      mm.add("(min-width: 1024px) and (max-width: 1279px)", () => {
        gsap.to(bulbRef.current, {
          rotation: 0,
          left: "25%",
          top: "0%",
          scale: 1,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
          onComplete: () => {
            activeStage.current = 1;
            showStage(0);
            setTimeout(() => setShowUI(true), 2000);
          },
        });
      });
      mm.add("(min-width: 640px) and (max-width: 1023px)", () => {
        gsap.to(bulbRef.current, {
          rotation: 0,
          left: "50%",
          top: "50%",
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
          onComplete: () => {
            activeStage.current = 1;
            showStage(0);
            setTimeout(() => setShowUI(true), 2000);
          },
        });
      });

      mm.add("(max-width: 639px)", () => {
        gsap.to(bulbRef.current, {
          rotation: 0,
          left: "50%",
          top: "55%",
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          opacity: 1,
          duration: 1.8,
          ease: "power2.out",
          onComplete: () => {
            activeStage.current = 1;
            showStage(0);
            setTimeout(() => setShowUI(true), 2000);
          },
        });
      });

      // Stage 2
      mm.add("(min-width: 1280px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "0%",
          top: "0%",
          scale: 0.8,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(min-width: 1024px) and (max-width: 1279px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "-10%",
          top: "0%",
          scale: 0.6,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "40%",
          top: "40%",
          xPercent: -50,
          yPercent: -50,
          scale: 0.6,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "60%",
          top: "65%",
          xPercent: -50,
          yPercent: -50,
          scale: 0.6,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(max-width: 639px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "60%",
          top: "65%",
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          ease: "power1.inOut",
          duration: 2,
        });
      });

      // Stage 3
      mm.add("(min-width: 1280px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "0%",
          top: "0%",
          scale: 0.8,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(min-width: 1024px) and (max-width: 1279px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "-10%",
          top: "0%",
          scale: 0.6,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "40%",
          top: "40%",
          xPercent: -50,
          yPercent: -50,
          scale: 0.6,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "60%",
          top: "65%",
          xPercent: -50,
          yPercent: -50,
          scale: 0.6,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(max-width: 639px)", () => {
        tl.to(bulbRef.current, {
          rotation: 45,
          left: "60%",
          top: "65%",
          xPercent: -50,
          yPercent: -50,
          scale: 1,
          ease: "power1.inOut",
          duration: 2,
        });
      });

      // Stage 4
      mm.add("(min-width: 1024px)", () => {
        tl.to(bulbRef.current, {
          rotation: 0,
          left: "50%",
          top: "50%",
          xPercent: -50,
          yPercent: -50,
          scale: 0.9,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(min-width: 640px) and (max-width: 1023px)", () => {
        tl.to(bulbRef.current, {
          rotation: 0,
          left: "50%",
          top: "55%",
          scale: 0.9,
          ease: "power1.inOut",
          duration: 2,
        });
      });
      mm.add("(max-width: 639px)", () => {
        tl.to(bulbRef.current, {
          rotation: 0,
          left: "50%",
          top: "65%",
          scale: 1,
          ease: "power1.inOut",
          duration: 2,
        });
      });

      function showStage(index: number) {
        const el = uiRefs.current[index];
        if (!el) return;
        gsap.to(el, { opacity: 1, duration: 0.8, ease: "power2.out" });
      }
      function hideStage(index: number) {
        const el = uiRefs.current[index];
        if (!el) return;
        gsap.to(el, { opacity: 0, duration: 0.6, ease: "power2.inOut" });
      }

      return () => {
        ScrollTrigger.getAll().forEach((st) => st.kill());
      };
    }

    setupAnimation();
  }, [isLoaded]);

  return (
    <section className="bg-[url('/images/emergency-bulb-banner.png')] bg-cover bg-center bg-fixed relative overflow-hidden">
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
        <Link href="/products/lighting" className="underline">
          lighting
        </Link>{" "}
        &gt;
        <span>Emergency Bulb</span>
      </div>
      <div
        ref={containerRef}
        className="relative h-screen max-2xl:h-[730px] max-md:h-[600px] max-sm:h-screen w-full flex items-center justify-center max-w-[1600px] mx-auto px-5"
      >
        {/* 🔹 Animated Bulb Image */}
        <div
          ref={bulbRef}
          className="absolute z-10 w-full max-w-[970px] max-xl:max-w-[910px] bottom-0 right-0 max-md:right-auto"
          style={{
            visibility: isLoaded ? "visible" : "hidden",
            position: "absolute",
            willChange: "transform, opacity",
          }}
        >
          <Image
            src="/images/animated-bulb.png"
            alt="Emergency Bulb"
            width={1200}
            height={820}
            onLoad={() => setIsLoaded(true)}
            priority
            quality={100}
            className="object-cover w-full relative z-20 emergencyBulbImg mx-auto"
          />

          {/* Rotating Circles (Stage 2/3) */}
          <AnimatePresence>
            {showUI && (currentStage === 2 || currentStage === 3) && (
              <motion.div
                key="rotating-circles"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.6, ease: "easeInOut" }}
                className="w-[700px] max-2xl:w-[600px] max-md:w-[500px] max-sm:w-[250px] h-[700px] max-2xl:h-[600px] max-md:h-[500px] max-sm:h-[250px] absolute left-[140px] top-[85px] max-2xl:left-[190px] max-2xl:top-[120px] max-xl:left-[165px] max-xl:top-[95px] max-lg:left-[90px] max-lg:top-[45px] max-sm:left-[58px] max-sm:top-[20px]"
              >
                <motion.div
                  className="absolute top-0 left-0 w-full h-full"
                  animate={{ rotate: -360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 20,
                    ease: "linear",
                  }}
                >
                  <Image
                    src="/images/bulb-bg-rotational-img-1.png"
                    alt="rotational"
                    priority
                    width={900}
                    height={900}
                    className="object-cover"
                    quality={100}
                  />
                </motion.div>

                <motion.div
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] max-2xl:w-[500px] max-md:w-[370px] max-sm:w-[220px] h-[600px] max-2xl:h-[500px] max-md:h-[370px] max-sm:h-[220px] stageCricle2"
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 15,
                    ease: "linear",
                  }}
                >
                  <Image
                    src="/images/bulb-bg-rotational-img-2.png"
                    alt="rotational"
                    priority
                    width={770}
                    height={770}
                    className="object-cover"
                    quality={100}
                  />
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Stage Content Switching */}
        <AnimatePresence mode="wait">
          {currentStage === 1 && (
            <motion.div
              key="stage1"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6 }}
              className="banner_step_1 h-full relative flex items-center w-full max-lg:pt-[70px]"
            >
              <div className="max-w-[600px] max-xl:max-w-[560px] max-lg:max-w-full flex flex-col flex-wrap justify-center h-full text-white max-lg:items-center max-lg:justify-start max-lg:pt-[70px] max-md:pt-[45px] max-sm:pt-[50px] max-lg:text-center max-lg:mx-auto">
                <motion.p
                  initial={{ opacity: 0, x: -150 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut", delay: 0.3 }}
                  className="font-normal italic text-[26px] max-lg:text-[22px] max-sm:text-[18px] leading-[107%] tracking-[-0.03em] uppercase mb-2"
                >
                  Eveready NEO 9W Emergency LED Bulb
                </motion.p>
                <motion.h1
                  initial={{ opacity: 0, x: -150 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                  className="font-bold italic text-[97px] max-xl:text-[70px] max-lg:text-[50px] max-sm:text-[32px] leading-[85%] tracking-[-3%] uppercase [text-shadow:0_0_14px_#FFFFFF] emerg_title1"
                >
                  More Than Just A{" "}
                  <span className="text-[#EE1C25] block [text-shadow:0_0_14px_#EE1C25]">
                    BULB
                  </span>
                </motion.h1>
                <motion.h3
                  initial={{ opacity: 0, x: -150 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
                  className="font-normal italic text-[47px] max-xl:text-[30px] max-lg:text-[26px] max-sm:text-[22px] leading-[107%] tracking-[-3%] uppercase mt-2 emerg_title2"
                >
                  Backup You Can Trust
                </motion.h3>
              </div>
              {/* <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                className="absolute right-0 bottom-[70px] max-sm:bottom-[170px]"
              >
                <Image
                  src="/images/charge-img.svg"
                  alt="Image"
                  priority
                  className="object-cover"
                  width={85}
                  height={126}
                  quality={100}
                />
              </motion.div> */}
            </motion.div>
          )}

          {currentStage === 2 && (
            <motion.div
              key="stage2"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6 }}
              className="banner_step_2 h-full relative flex items-center justify-end text-white max-md:justify-center max-md:items-start max-md:pt-[110px] w-full"
            >
              <div className="max-w-[600px] max-xl:max-w-[460px] max-lg:max-w-[300px] max-md:max-w-full max-md:text-center text-left relative ml-auto max-md:mx-auto">
                <motion.h2
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                  className="font-normal italic text-[80px] max-xl:text-[70px] max-lg:text-[50px] max-sm:text-[32px] leading-[87%] tracking-[-3%] uppercase"
                >
                  This one{" "}
                  <strong className="font-extrabold">
                    STAYS{" "}
                    <span className="text-[#00FF1E] relative after:content-[''] after:absolute after:top-1/2 after:right-[-30px] max-sm:after:right-[-20px] after:-translate-y-1/2 after:w-[129px] max-lg:after:w-[100px] after:h-[70.5px] max-lg:after:h-[45px] after:bg-[url('/images/on-after-ic.svg')] after:bg-no-repeat after:bg-center after:bg-contain">
                      ON
                    </span>
                  </strong>
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                  className="mt-3 text-[24px] max-lg:text-[20px] italic leading-[107%] font-normal pl-[120px] max-lg:pl-10 max-md:pl-0"
                >
                  {/* <strong className="block text-[36px] max-lg:text-[26px] font-semibold mb-1">
                    2200 mAh
                  </strong> */}
                  Built-in Rechargeable <br /> Lithium-ion Battery
                </motion.p>
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut", delay: 0.8 }}
                  className="absolute right-[135px] max-lg:right-0 -top-[40px]"
                >
                  <Image
                    src={"/images/stage-2-thunder.svg"}
                    alt="About Graphic"
                    priority
                    width={166}
                    height={310}
                    className="object-cover max-lg:max-w-[110px]"
                    quality={100}
                  />
                </motion.div>
              </div>
            </motion.div>
          )}

          {currentStage === 3 && (
            <motion.div
              key="stage3"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.6 }}
              className="banner_step_3 h-full relative flex items-center justify-end text-white max-md:justify-center max-md:items-start max-md:pt-[110px] w-full"
            >
              <div className="max-w-[740px] max-2xl:max-w-[600px] max-xl:max-w-[460px] max-lg:max-w-[300px] max-md:max-w-full max-md:text-center text-left relative">
                <motion.h3
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                  className="font-normal italic text-[47px] max-xl:text-[30px] max-lg:text-[26px] max-sm:text-[22px] leading-[107%] tracking-[-3%] uppercase"
                >
                  Technology That Lights Up
                </motion.h3>
                <motion.h2
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                  className="font-bold italic text-[97px] max-xl:text-[70px] max-lg:text-[50px] max-sm:text-[32px] leading-[85%] tracking-[-3%] uppercase [text-shadow:0_0_14px_#FFFFFF] emerg_title1"
                >
                  When It{" "}
                  <span className="text-[#EE1C25] block [text-shadow:0_0_14px_#EE1C25] pl-[100px] max-lg:pl-[50px] max-md:pl-0">
                    Matters
                  </span>
                </motion.h2>
                <motion.div
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                  className="relative font-bold text-[37px] max-2xl:text-[32px] max-xl:text-[27px] max-lg:text-[19px] max-sm:text-[18px] text-white mt-[30px] mb-[10px] pl-[70px] max-xl:pl-0 max-md:flex max-md:justify-center max-md:mt-3"
                >
                  {/* <p className="absolute opacity-[40%] transform rotate-[-2deg] translate-y-[5px]">
                    EVEREADY FOR EMERGENCIES
                  </p>
                  <p className="absolute opacity-[40%] transform rotate-[2deg] translate-y-[-5px]">
                    EVEREADY FOR EMERGENCIES
                  </p> */}
                  <p className="relative text-white">EVEREADY FOR EMERGENCIES</p>
                </motion.div>
                <motion.p
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                  className="mt-3 text-[20px] max-xl:text-[18px] max-lg:text-[16px] max-sm:text-[14px] leading-[156%] max-sm:leading-[136%] font-normal pl-[70px] max-xl:pl-0"
                >
                  These rechargeable bulbs deliver consistent and stable light during power cuts enabling you to continue your work uninterrupted
                </motion.p>
              </div>
            </motion.div>
          )}

          {currentStage === 4 && (
            <motion.div
              key="stage4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="banner_step_4 h-full relative text-white pt-[130px] max-md:pt-[110px] w-full"
            >
              <div className="max-w-[800px] max-xl:max-w-[700px] w-full text-left relative mx-auto mb-10 max-md:mb-5">
                <motion.h2
                  initial={{ opacity: 0, x: -100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                  className="font-bold italic text-[97px] max-2xl:text-[87px] max-xl:text-[70px] max-lg:text-[50px] max-sm:text-[32px] max-xl:text-center leading-[85%] tracking-[-3%] uppercase [text-shadow:0_0_14px_#FFFFFF] emerg_title1"
                >
                  Innovative
                </motion.h2>
                <motion.h2
                  initial={{ opacity: 0, x: 100 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                  className="font-bold italic text-[97px] max-2xl:text-[87px] max-xl:text-[70px] max-lg:text-[50px] max-sm:text-[32px] leading-[85%] tracking-[-3%] uppercase text-[#EE1C25] block [text-shadow:0_0_14px_#EE1C25] text-end max-lg:text-center emerg_title1"
                >
                  Lighting
                </motion.h2>
                <motion.h3
                  initial={{ opacity: 0, y: 100 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                  className="font-normal italic text-[47px] max-2xl:text-[37px] max-xl:text-[32px] max-lg:text-[26px] max-sm:text-[22px] leading-[107%] tracking-[-3%] uppercase text-end max-lg:text-center emerg_title2"
                >
                  Technology That Lights Up
                </motion.h3>
              </div>
              <div className="max-lg:hidden w-full flex flex-wrap justify-between gap-[500px] max-xl:gap-[450px] max-lg:gap-[250px] relative z-10">
                <div className="flex-1/4 space-y-5 text-right">
                  {pointsLeft.map((point) => (
                    <motion.div
                      key={point.id}
                      onMouseEnter={() => setActiveIndex(point.id)}
                      onMouseLeave={() => setActiveIndex(null)}
                      className="cursor-pointer relative flex gap-[15px] stage4_hover"
                      initial={{ opacity: 0, x: -100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                        delay: 0.6,
                      }}
                    >
                      <div className="w-[calc(100%-45px)]">
                        <div className="text-[20px] max-xl:text-[18px] max-lg:text-[16px] leading-[98%] font-bold uppercase italic text-[#DFDFDF]">
                          {point.title}
                        </div>

                        <p
                          className={`text-[16px] max-2xl:text-[14px] max-xl:text-[12px] leading-[148%] text-[#DFDFDF] mt-2 transform transition-all duration-500
                                                        ${activeIndex === point.id ? "opacity-100 visible" : "opacity-0 invisible"}`}
                        >
                          {point.description}
                        </p>
                      </div>
                      <div className="flex-1">
                        <Image
                          src={point.icon}
                          alt="Icon"
                          priority
                          width={33}
                          height={33}
                          className="object-cover w-[23px] max-lg:w-[20px]"
                          quality={100}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="flex-1/4 space-y-5 text-left">
                  {pointsRight.map((point) => (
                    <motion.div
                      key={point.id}
                      onMouseEnter={() => setActiveIndex(point.id)}
                      onMouseLeave={() => setActiveIndex(null)}
                      className="cursor-pointer relative flex gap-[15px] stage4_hover"
                      initial={{ opacity: 0, x: 100 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                        delay: 0.6,
                      }}
                    >
                      <div className="flex-1">
                        <Image
                          src={point.icon}
                          alt="Icon"
                          priority
                          width={33}
                          height={33}
                          className="object-cover w-[23px] max-lg:w-[20px]"
                          quality={100}
                        />
                      </div>
                      <div className="w-[calc(100%-45px)]">
                        <div className="text-[20px] max-xl:text-[18px] max-lg:text-[16px] leading-[98%] font-bold uppercase italic text-[#DFDFDF]">
                          {point.title}
                        </div>

                        <p
                          className={`text-[16px] max-xl:text-[14px] max-lg:text-[12px] leading-[148%] text-[#DFDFDF] mt-2 transform transition-all duration-500
                                                      ${activeIndex === point.id ? "opacity-100 visible" : "opacity-0 invisible"}`}
                        >
                          {point.description}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              <div className="lg:hidden flex flex-col items-center gap-6 relative z-10">
                {/* Tabs */}
                <div className="w-full overflow-x-auto">
                  <div className="flex gap-4 flex-nowrap min-w-max items-start">
                    {[...pointsLeft, ...pointsRight].map((point) => (
                      <button
                        key={point.id}
                        onClick={() => setActiveIndex(point.id)}
                        className={`text-[14px] leading-[120%] font-semibold uppercase transition whitespace-nowrap shrink-0 text-left custom_yab
                                        ${activeIndex === point.id ? "text-[#EE1C25]" : "text-white"}`}
                      >
                        {point.title}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <div className="text-center text-[14px] text-gray-300 leading-[150%] min-h-[105px]">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                  >
                    {[...pointsLeft, ...pointsRight].find(
                      (p) => p.id === activeIndex
                    )?.description || ""}
                  </motion.div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
