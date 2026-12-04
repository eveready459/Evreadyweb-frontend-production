"use client";
import Image from "next/image";
import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Content = {
  data: any;
};

export default function SustainabilityProductSection({ data }: Content) {
  const [activeTab, setActiveTab] = useState(data?.smart[0].heading);
  const prevIndexRef = useRef(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  // ⭐ NEW: store all button refs safely
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const currentIndex = data?.smart.findIndex(
    (tab: any) => tab.heading === activeTab
  );

  const currentTab = data?.smart[currentIndex];

  useEffect(() => {
      if (typeof window === "undefined") return;
  
      const hash = window.location.hash;
  
      if (hash === "#products") {
        setTimeout(() => {
          const element = document.getElementById("products");
          if (!element) return;
  
          const offset = 80;
          const elementPosition =
            element.getBoundingClientRect().top + window.scrollY;
  
          window.scrollTo({
            top: elementPosition - offset,
            behavior: "smooth",
          });
        }, 300);
      }
    }, []);

  const handleTabClick = (tab: any, index: number) => {
    const newDirection = index > prevIndexRef.current ? "right" : "left";
    setDirection(newDirection);
    prevIndexRef.current = index;
    setActiveTab(tab.heading);

    // ⭐ Auto-scroll active button into view
    tabRefs.current[index]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  const imageVariants = {
    initial: (direction: string) => ({
      x: direction === "right" ? 410 : -410,
      opacity: 1,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5 },
    },
    exit: (direction: string) => ({
      x: direction === "right" ? -410 : 410,
      opacity: 1,
      transition: { duration: 0.3 },
    }),
  };

  const contentVariants = {
    initial: (direction: string) => ({
      x: direction === "right" ? 30 : -30,
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
      transition: { duration: 0.5, delay: 0.2 },
    },
    exit: (direction: string) => ({
      x: direction === "right" ? -30 : 30,
      opacity: 0,
      transition: { duration: 0.2 },
    }),
  };

  return (
    <>
      <section className="w-full bg-white" id="products">
        <div className="grid grid-cols-1 md:grid-cols-3">

          {/* LEFT CONTENT SECTION */}
          <div className="lg:col-span-2 max-lg:col-span-full max-lg:order-2 max-md:pb-5">
            <div className="grid md:grid-cols-2 gap-10 max-2xl:gap-6 items-center overflow-hidden h-full">

              {/* CONTENT */}
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`content-${activeTab}`}
                  custom={direction}
                  variants={contentVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="pl-20 max-xl:pl-6 max-md:px-5 max-md:order-2 max-xl:py-5"
                >
                  <motion.h3
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-[#2E2E2E] text-[30px] max-xl:text-[26px] font-extrabold italic mb-5 leading-none"
                  >
                    {currentTab?.heading}
                  </motion.h3>

                  <motion.h5
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-[#2E2E2E] text-[20px] max-xl:text-[16px] font-semibold  mb-5 leading-none"
                  >
                    {currentTab?.subHeading}
                  </motion.h5>

                  <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-[#505050] text-[16px]"
                  >
                    <ul className="list-disc pl-5">
                      {currentTab?.points?.map((val: any, index: number) => (
                        <li key={index}>
                          {val.description}

                          {val.enableSubPoints && val.SubPoints?.length > 0 && (
                            <ul className="list-disc pl-5 font-bold mb-4">
                              {val.SubPoints.map(
                                (item: any, subIndex: number) => (
                                  <li key={subIndex}>{item.subPoints}</li>
                                )
                              )}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </motion.div>
              </AnimatePresence>

              {/* IMAGE */}
              <div className="w-full h-full max-xl:w-full overflow-hidden ml-[-20px] max-2xl:ml-[-12px] max-lg:ml-0 max-md:order-1">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={`img-${activeTab}`}
                    custom={direction}
                    variants={imageVariants}
                    initial="initial"
                    animate="animate"
                    exit="exit"
                    className="h-full"
                  >
                    {currentTab?.image?.url && (
                      <Image
                        src={currentTab.image.url}
                        alt={currentTab.image.alt}
                        width={403}
                        height={400}
                        className="w-full h-full object-cover max-md:max-h-[350px] object-bottom sustain_animate_img"
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>
          </div>

          {/* RIGHT TABS SECTION */}
          <div className="lg:col-span-1 max-lg:col-span-full bg-[#2E2E2E] text-white py-14 px-17 max-2xl:px-8 max-xl:pb-0 max-xl:px-3 max-md:px-5 ml-[-20px] max-2xl:ml-[-12px] max-lg:ml-0 max-lg:order-1">

            <motion.h2
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[23px] italic text-white max-lg:text-center"
            >
              {data?.sustainabilityHeadingOne}
            </motion.h2>

            <motion.h2
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="text-[56px] max-xl:text-[46px] font-extrabold italic uppercase text-white mb-5 max-lg:text-center"
            >
              {data?.sustainabilityHeadingTwo}
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col max-lg:flex-row max-lg:overflow-auto hide-scrollbar"
            >
              {data?.smart.map((tab: any, index: number) => (
                <button
                  key={index}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  onClick={() => handleTabClick(tab, index)}
                  className={`text-left text-[20px] max-2xl:text-[18px] max-xl:text-[14px] relative py-[18px] max-lg:px-5 whitespace-nowrap transition-all duration-300 cursor-pointer ${activeTab === tab.heading
                    ? "career_active_tab text-[#BBBBBB]"
                    : "hover_tab text-[#BBBBBB]"
                    }`}
                >
                  <div className="flex gap-5 max-lg:gap-2 px-4 max-lg:px-0 max-lg:flex-row-reverse">
                    <Image
                      src="/images/arrow_small.svg"
                      alt="arrow_small"
                      width={16}
                      height={16}
                      className={`opacity-0 lg:opacity-100 rotate-180 ${activeTab === tab.heading ? "max-lg:opacity-100" : ""
                        } max-lg:rotate-90`}
                    />
                    {tab.heading}
                  </div>
                </button>
              ))}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
