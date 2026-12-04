"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence, Variants } from "framer-motion";

export default function AlkalineUltimaBatteryBanner3D() {
  const imgRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentStage, setCurrentStage] = useState<number>(1);
  const [showUI, setShowUI] = useState<boolean>(false);
  const uiRefs = useRef<HTMLDivElement[]>([]);
  const activeStage = useRef<number>(1);
  
  useEffect(() => {
  if (typeof window !== "undefined") {
    window.history.scrollRestoration = "manual";
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });

    import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    });

    setCurrentStage(1);
    setShowUI(false);
    setTimeout(() => setShowUI(true), 500);
  }
}, []);


  const totalFrames = 40;
  const [currentFrame, setCurrentFrame] = useState(1);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentFrame((prev) => (prev >= totalFrames ? 1 : prev + 1));
    }, 150);
    return () => clearInterval(interval);
  }, []);

  const getFrameSrc = (frame: number) =>
    `/images/battery-img-frams/${frame}.png`;

  useEffect(() => {
    async function setupAnimation() {
      const { gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (!imgRef.current || !containerRef.current || !isLoaded) return;

      // Initial setup
      gsap.set(imgRef.current, {
        rotation: 90,
        opacity: 0,
        scale: 2,
        position: "absolute",
        right: 0,
        bottom: 0,
      });

      // Hide all UI initially
      uiRefs.current.forEach((el) => gsap.set(el, { opacity: 0 }));
      const mm = gsap.matchMedia();

      // Scroll Timeline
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
            if (progress < 0.30) newStage = 1;
            else if (progress < 0.55) newStage = 2;
            else if (progress < 0.80) newStage = 3;
            else newStage = 4;

            if (newStage !== activeStage.current) {
              hideStage(activeStage.current - 1);
              showStage(newStage - 1);
              activeStage.current = newStage;
              setCurrentStage(newStage);
              setShowUI(false);
              setTimeout(() => setShowUI(true), 500);
            }
          },
        },
      });

      // Desktop
      mm.add("(min-width: 1024px)", () => {
        gsap.to(imgRef.current, {
          rotation: 0,
          left: "33%",
          top: "28%",
          scale: 1,
          opacity: 1,
          duration: 3,
          ease: "power2.out",
          onComplete: () => {
            activeStage.current = 1;
            showStage(0);
            setTimeout(() => setShowUI(true), 500);
          },
        });
      });
      // Tablet
      mm.add("(min-width: 640px) and (max-width: 1023px)", () => {
        gsap.to(imgRef.current, {
          rotation: 0,
          left: "33%",
          top: "55%",
          scale: 1,
          opacity: 1,
          duration: 3,
          ease: "power2.out",
          onComplete: () => {
            activeStage.current = 1;
            showStage(0);
            setTimeout(() => setShowUI(true), 500);
          },
        });
      });
      // Mobile
      mm.add("(max-width: 639px)", () => {
        gsap.to(imgRef.current, {
          rotation: 0,
          left: "40%",
          top: "60%",
          scale: 1,
          opacity: 1,
          duration: 3,
          ease: "power2.out",
          onComplete: () => {
            activeStage.current = 1;
            showStage(0);
            setTimeout(() => setShowUI(true), 500);
          },
        });
      });

      // (Stage 2 – Desktop & Tablet)
      mm.add("(min-width: 640px)", () => {
        tl.to(imgRef.current, {
          rotation: 90,
          left: "45%",
          top: "50%",
          width: 137,
          height: 586,
          xPercent: -50,
          yPercent: -50,
          ease: "power1.inOut",
          duration: 4,
        });
      });
      // (Mobile)
      mm.add("(max-width: 639px)", () => {
        tl.to(imgRef.current, {
          rotation: 90,
          left: "10%",
          top: "50%",
          width: 137,
          height: 586,
          xPercent: -50,
          yPercent: -50,
          ease: "power1.inOut",
          duration: 4,
        });
      });

      // (Stage 3)
      mm.add("(min-width: 640px)", () => {
        tl.to(imgRef.current, {
          rotation: 0,
          left: "48%",
          top: "14%",
          width: 200,
          height: 500,
          xPercent: -50,
          yPercent: 50,
          ease: "power1.inOut",
          duration: 4,
        });
      });

      mm.add("(max-width: 639px)", () => {
        tl.to(imgRef.current, {
          rotation: 0,
          left: "65%",
          top: "14%",
          width: 200,
          height: 500,
          xPercent: -50,
          yPercent: 50,
          ease: "power1.inOut",
          duration: 4,
        });
      });

      // (Stage 4)
      mm.add("(min-width: 1540px)", () => {
        tl.to(imgRef.current, {
          rotation: 0,
          left: "28%",
          top: "8%",
          width: 110,
          height: 380,
          xPercent: 50,
          yPercent: 50,
          ease: "power1.inOut",
          duration: 4,
        });
      });
      // Small Desktop
      mm.add("(min-width: 1024px) and (max-width: 1539px)", () => {
        tl.to(imgRef.current, {
          rotation: 0,
          left: "27.5%",
          top: "8%",
          width: 100,
          height: 380,
          xPercent: 50,
          yPercent: 50,
          ease: "power1.inOut",
          duration: 4,
        });
      });
      // Tablet
      mm.add("(min-width: 768px) and (max-width: 1023px)", () => {
        tl.to(imgRef.current, {
          rotation: 0,
          left: "25%",
          top: "4%",
          width: 90,
          height: 380,
          xPercent: 50,
          yPercent: 50,
          ease: "power1.inOut",
          duration: 4,
        });
      });
      // Mobile
      mm.add("(min-width: 640px) and (max-width: 767px)", () => {
        tl.to(imgRef.current, {
          rotation: 0,
          left: "40%",
          top: "35%",
          width: 70,
          height: 300,
          xPercent: 50,
          yPercent: 50,
          ease: "power1.inOut",
          duration: 4,
        });
      });
      mm.add("(max-width: 639px)", () => {
        tl.to(imgRef.current, {
          rotation: 0,
          left: "34%",
          top: "30%",
          width: 70,
          height: 300,
          xPercent: 50,
          yPercent: 50,
          ease: "power1.inOut",
          duration: 4,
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

  // Content Animation variants
  const variantsStage12: Variants = {
    hidden: { opacity: 0, x: 150 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      x: -150,
      transition: { duration: 0.4, ease: "easeIn" as const },
    },
  };

  const variantsStage34: Variants = {
    hidden: { opacity: 0, y: 150 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      y: -150,
      transition: { duration: 0.4, ease: "easeIn" as const },
    },
  };

  

  return (
    <section className="bg-[url('/images/alkaline-batteries-3d-bg.png')] bg-cover bg-center bg-fixed relative overflow-hidden">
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
        <Link href="/products/batteries" className="underline">
          Batteries
        </Link>{" "}
        &gt;
        <span>Ultima Alkaline Batteries</span>
      </div>
      <div
        id="animation-section"
        ref={containerRef}
        className="relative h-screen w-full flex items-center justify-center overflow-hidden z-10 max-w-[1380px] mx-auto max-xl:px-3"
      >
        {/* Animated Battery Image */}
        <div
          ref={imgRef}
          className="absolute max-w-[700px] max-xl:max-w-[500px] max-sm:max-w-[300px] w-full z-10"
          style={{
            visibility: isLoaded ? "visible" : "hidden",
            position: "absolute",
            willChange: "transform, opacity",
          }}
        >
          <Image
            src={getFrameSrc(currentFrame)}
            alt="Battery 360 Rotation"
            width={250}
            height={604}
            priority
            quality={100}
            onLoad={() => setIsLoaded(true)}
            className={`relative z-10 max-md:w-[170px] max-sm:w-[80px] transition-opacity duration-500 ease-in-out ${
              isLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
          <AnimatePresence mode="wait">
            {showUI && (
              <>
                {/* ✅ Stage 1 */}
                {currentStage === 1 && (
                  <motion.div
                    key="ui-stage-1"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="alkaline_ui_element"
                  >
                    <div
                      ref={(el) => {
                        if (el) uiRefs.current[0] = el;
                      }}
                      className="absolute top-[-210px] max-sm:top-[-150px] left-[60px] max-md:left-[40px] max-sm:left-[15px] transform rotate-[10deg] w-[150px] max-sm:w-[70px] overflow-hidden"
                    >
                      <div className="mask-group">
                        <Image
                          src={"/images/hover_animation.gif"}
                          alt="siren"
                          priority
                          width={242}
                          height={506}
                          quality={100}
                          className="w-[150px] h-[250px] max-sm:h-[200px] object-cover masked-video"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* ✅ Stage 4 */}
                {currentStage === 4 && (
                  <motion.div
                    key="ui-stage-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="alkaline_ui_element"
                  >
                    <div
                      ref={(el) => {
                        if (el) uiRefs.current[3] = el;
                      }}
                    >
                      <div className="absolute top-[17px] left-[3px] right-0 bottom-0 transform w-[95%] max-2xl:w-[80px] max-lg:w-[70px] max-sm:w-[50px] overflow-hidden z-10">
                        <div className="mask-group">
                          <Image
                            src={"/images/hover_animation.gif"}
                            alt="siren"
                            priority
                            width={242}
                            height={506}
                            quality={100}
                            className="w-[300px] h-full object-cover masked-video"
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </>
            )}
          </AnimatePresence>
        </div>

        {/* UI Elements per Stage */}
        <AnimatePresence mode="wait">
          {showUI && (
            <>
              {/* ✅ Stage 4 */}
              {currentStage === 4 && (
                <motion.div
                  key="ui-stage-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.6, ease: "easeInOut" }}
                  className="alkaline_ui_element"
                >
                  <div
                    ref={(el) => {
                      if (el) uiRefs.current[3] = el;
                    }}
                  >
                    <div className="absolute top-[25%] max-md:top-[45%] max-sm:top-[50%] left-[27.5%] max-lg:left-[23.5%] max-md:left-[35%]">
                      <Image
                        src={"/images/alkaline_ui_glass.png"}
                        alt="siren"
                        priority
                        width={242}
                        height={506}
                        className="w-[242px] max-2xl:w-[220px] max-xl:w-[200px] max-lg:w-[200px] max-sm:w-[135px] "
                        quality={100}
                      />
                    </div>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </AnimatePresence>

        {/* Stage wise content */}
        <AnimatePresence mode="wait">
          {currentStage === 1 && (
            <motion.div
              key="stage1"
              variants={variantsStage12}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="alkaline_step_1 h-full relative flex items-center justify-center w-full max-lg:items-start max-lg:pt-[100px]"
            >
              <motion.div
                initial={{ opacity: 0, x: 150 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                className="flex justify-start w-full gap-[280px] max-xl:gap-[270px] alkaline_step_1_inner max-lg:flex-wrap max-lg:gap-[10px] max-sm:gap-[10px] max-lg:justify-center max-lg:text-center"
              >
                <div className="w-[400px] flex flex-col flex-wrap justify-center h-full text-white max-lg:text-center pt-15 max-lg:pt-0">
                  <div className="w-[280px] max-2xl:w-[250px] max-xl:w-[210px] ml-auto max-lg:absolute max-lg:top-[100px] max-lg:text-left max-lg:left-0 max-sm:static max-sm:mx-auto max-sm:text-center">
                  <h2 className="leading-[80%] font-light text-[56px] max-2xl:text-[50px] max-xl:text-[44px] max-lg:text-[28px] max-md:text-[24px] text-white">
                    India's
                  </h2>
                  <h1 className="font-black text-[77px] max-2xl:text-[66px] max-xl:text-[62px] max-lg:text-[50px] max-md:text-[34px] leading-[80%] tracking-[-3%] uppercase text-[#fff600]">
                    NO.1
                  </h1>
                  <h2 className="leading-[80%] font-bold text-[56px] max-2xl:text-[50px] max-xl:text-[44px] max-lg:text-[28px] max-md:text-[24px] uppercase text-white">
                    Battery<sup className="text-[18px] max-lg:text-[14px] top-[-25px] max-lg:top-[-10px]">#</sup>
                  </h2>
                </div>
                </div>

                <div className="w-[550px] flex flex-col flex-wrap justify-center h-full text-white pt-7 max-lg:pt-0">
                  <h2 className="font-light italic text-[56px] max-2xl:text-[50px] max-xl:text-[44px] max-lg:text-[28px] max-md:text-[24px] uppercase text-[#EE1C25]">
                    Eveready
                  </h2>
                  <h1 className="font-black text-[77px] max-2xl:text-[66px] max-xl:text-[62px] max-lg:text-[50px] max-md:text-[34px] leading-[85%] tracking-[-3%] uppercase">
                    Ultima <br />
                    Alkaline
                  </h1>
                  <p className="font-normal text-[26px] max-2xl:text-[24px] max-xl:text-[22px] max-lg:text-[20px] max-md:text-[14px] leading-[30px] max-md:leading-[20px] tracking-[0] mt-4">
                    Power That Goes the Distance.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                className="absolute right-0 bottom-[70px] max-sm:bottom-[130px] max-lg:hidden"
              >
                {/* <Image
                  src="/images/indias-1-battery.png"
                  alt="Image"
                  priority
                  className="object-cover ml-auto"
                  width={71}
                  height={61}
                  quality={100}
                /> */}
                <p className="font-normal text-[10px] leading-[150%] tracking-[-0.02em] text-right text-[#D9D9D9] mt-2">
                  #Claim as per NielseniQ Retail Index Data for the period MAT
                  Oct 2024 in the Battery Category.
                </p>
              </motion.div>
            </motion.div>
          )}

          {currentStage === 2 && (
            <motion.div
              key="stage2"
              variants={variantsStage12}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="alkaline_step_2 h-full relative flex items-center justify-center w-full"
            >
              <motion.div
                initial={{ opacity: 0, x: 150 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                className="flex justify-center w-full gap-[50px] flex-wrap"
              >
                <div className="w-full flex flex-col flex-wrap justify-center h-full text-white text-end mb-[180px]">
                  <Image
                    src="/images/alkaline-400-step-1.svg"
                    alt="d_size"
                    width={900}
                    height={300}
                    className="object-contain mx-auto max-w-[700px] max-2xl:max-w-[550px] max-md:max-w-[500px] max-sm:max-w-[300px]"
                    quality={100}
                  />
                </div>
                <div className="w-full flex flex-col flex-wrap justify-center h-full text-white text-center transform translate-y-[-80px]">
                  <h2 className="font-extrabold italic text-[40px] max-xl:text-[30px] max-lg:text-[26px] max-sm:text-[20px] leading-[85%] tracking-[-3%] uppercase text-[#EE1C25] max-w-[900px] mx-auto">
                    Power that outlasts and outperforms regular batteries<sup className="text-[20px] top-[-15px] max-xl:top-[-5px] max-md:top-0">*</sup>
                  </h2>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, ease: "easeOut", delay: 0.5 }}
                className="absolute right-0 bottom-[70px] max-sm:bottom-[130px]"
              >
                <p className="font-normal text-[10px] leading-[150%] tracking-[-0.02em] text-right text-[#D9D9D9]">
                  *400% longer lasting than IS 8144 : 2018 R6P standard for
                  motor/toy. Results may vary as per device or usage pattern.
                </p>
              </motion.div>
            </motion.div>
          )}

          {currentStage === 3 && (
            <motion.div
              key="stage3"
              variants={variantsStage34}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="alkaline_step_3 h-full relative flex items-start justify-center w-full"
            >
              <motion.div
                initial={{ opacity: 0, y: 150 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                className="flex justify-center w-full gap-[80px] flex-wrap pt-[100px]"
              >
                <div className="w-full flex flex-col flex-wrap justify-center h-full text-white text-center">
                  <h2 className="font-bold italic text-[97px] max-2xl:text-[87px] max-xl:text-[70px] max-lg:text-[50px] max-sm:text-[32px] leading-[85%] tracking-[-3%] uppercase [text-shadow:0_0_14px_#FFFFFF]">
                    Built for
                  </h2>
                  <h2 className="font-extrabold italic text-[97px] max-2xl:text-[87px] max-xl:text-[70px] max-lg:text-[50px] max-sm:text-[32px] leading-[85%] tracking-[-3%] uppercase text-[#EE1C25]">
                    High-Drain Devices
                  </h2>
                  <p className="font-normal text-[18px] max-2xl:text-[16px] max-sm:text-[14px] leading-[26px] max-sm:leading-[20px] tracking-[0] text-white max-w-[1000px] mx-auto">
                    Be it gaming consoles, smart remotes, or medical equipment - Eveready Ultima batteries are built to power your modern, high-drain devices with consistent, long-lasting power - no compromise, just unstoppable power.
                  </p>
                </div>

                <div className="w-full text-white max-w-[950px] mx-auto relative h-[400px] max-md:h-[290px]">
                  <Image
                    src="/images/usage_mouse.png"
                    alt="d_size"
                    width={98}
                    height={114}
                    className="object-contain w-[90px] max-md:w-[60px] h-auto absolute"
                    quality={100}
                  />
                  <Image
                    src="/images/usage_remote.png"
                    alt="d_size"
                    width={98}
                    height={114}
                    className="object-contain w-[170px] max-md:w-[120px] max-sm:w-[80px] h-auto absolute left-[100px] max-sm:left-[70px] top-[90px] max-sm:top-[50px]"
                    quality={100}
                  />
                  <Image
                    src="/images/usage_key.png"
                    alt="d_size"
                    width={98}
                    height={114}
                    className="object-contain w-[290px] max-md:w-[200px] h-auto absolute left-[-90px] max-md:left-0 bottom-[-50px]"
                    quality={100}
                  />
                  <Image
                    src="/images/usage_meter.png"
                    alt="d_size"
                    width={98}
                    height={114}
                    className="object-contain w-[90px] max-md:w-[60px] h-auto absolute right-[200px] max-md:right-[150px] max-sm:right-[75px]"
                    quality={100}
                  />
                  <Image
                    src="/images/usage_door.png"
                    alt="d_size"
                    width={98}
                    height={114}
                    className="object-contain w-[150px] max-md:w-[100px] max-sm:w-[70px] h-auto absolute right-0 top-[50px]"
                    quality={100}
                  />
                  <Image
                    src="/images/usage_car.png"
                    alt="d_size"
                    width={98}
                    height={114}
                    className="object-contain w-[180px] max-md:w-[120px] max-sm:w-[100px] h-auto absolute right-[200px] bottom-[-5px] max-md:bottom-[50px] max-lg:right-[100px] max-sm:right-[50px]"
                    quality={100}
                  />
                </div>
              </motion.div>
            </motion.div>
          )}

          {currentStage === 4 && (
            <motion.div
              key="stage4"
              variants={variantsStage34}
              initial="hidden"
              animate="visible"
              exit="exit"
              className="alkaline_step_4 h-full relative flex items-center justify-center w-full max-md:items-start max-md:pt-[150px] max-sm:pt-[120px]"
            >
              <motion.div
                initial={{ opacity: 0, y: 150 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.6 }}
                className="flex max-w-[1070px] relative mt-[100px] max-md:mt-0 w-full justify-between"
              >
                <div className="w-[225px] max-md:w-auto">
                  <h2 className="font-inter font-black text-[200px] max-2xl:text-[170px] max-lg:text-[120px] max-md:text-[80px] leading-[77%] tracking-[-0.03em] text-left uppercase text-transparent stroke-text custom_stroke_text">
                    10
                  </h2>
                </div>
                <div className="w-[600px] flex flex-col flex-wrap justify-center h-full text-white ml-[21%] max-xl:ml-[35%] max-md:ml-0">
                  <h2 className="font-inter font-black text-[200px] max-2xl:text-[170px] max-lg:text-[120px] max-md:text-[80px] leading-[77%] tracking-[-0.03em] text-left uppercase text-transparent stroke-text custom_stroke_text">
                    Year
                  </h2>
                  <h2 className="font-extrabold italic text-[97px] max-2xl:text-[70px] max-lg:text-[50px] max-md:text-[32px] leading-[85%] tracking-[-3%] uppercase text-[#EE1C25] ">
                    Shelf Life
                  </h2>
                  <p className="font-normal text-[18px] max-md:text-[14px] leading-[26px] max-md:leading-[20px] tracking-[0] mt-4 max-md:mt-2">
                    Eveready Ultima batteries have a long shelf life of up to 10 years when stored properly, providing dependable, ready-to-use power whenever you need it.
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {/* 🔹 UI Elements per Stage */}
      <AnimatePresence mode="wait">
        {showUI && (
          <>
            {/* ✅ Stage 2 */}
            {currentStage === 2 && (
              <motion.div
                key="ui-stage-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3, ease: "easeInOut" }}
                className="alkaline_ui_element"
              >
                <div
                  ref={(el) => {
                    if (el) uiRefs.current[1] = el;
                  }}
                  className="fixed left-0 right-0 top-1/2 transform -translate-y-1/2 max-sm:top-[47%]"
                >
                  <Image
                    src={"/images/alkaline_ui_stage_1.png"}
                    alt="siren"
                    priority
                    width={450}
                    height={700}
                    className="w-full h-[200px] max-sm:h-[150px]"
                    quality={100}
                  />
                </div>
              </motion.div>
            )}
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
