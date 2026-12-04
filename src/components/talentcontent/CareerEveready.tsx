"use client";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import GalleryPopup from "./GalleryPopup";
import ScrollLink from "../common/ScroolLink";

type Content = {
  data: any;
};

export default function CareerEveready({ data }: Content) {
  const [activeTab, setActiveTab] = useState(data?.careerPaths[0].title);
  const [showPopup, setShowPopup] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const prevIndexRef = useRef(0);
  const [direction, setDirection] = useState<"left" | "right">("right");

  const currentIndex = data?.careerPaths.findIndex(
    (tab: any) => tab.title === activeTab
  );
  const currentTab = data?.careerPaths[currentIndex];

  const handleTabClick = (tab: any, index: number) => {
    const newDirection = index > prevIndexRef.current ? "right" : "left";
    setDirection(newDirection);
    prevIndexRef.current = index;
    setActiveTab(tab.title);
  };

  useEffect(() => {
    document.body.style.overflow = showPopup ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [showPopup]);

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
      <section className="w-full bg-white">
        <div className="grid grid-cols-1 md:grid-cols-3">
          <div className="lg:col-span-1 max-lg:col-span-full bg-[#2E2E2E] text-white py-14 max-2xl:py-10 px-17 max-2xl:px-10 max-xl:px-5 max-xl:py-5 max-md:px-[20px] max-md:pt-10 max-md:pb-0 max-lg:pb-0 min-h-[561px] max-xl:min-h-[540px] max-lg:min-h-auto">
            <motion.h2 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[26px] font-light italic uppercase text-[#EE1C25] leading-[100%] tracking-[-3%] mb-1 max-xl:text-[20px] max-xl:text-center">
              {data?.sectionHeading}
            </motion.h2>
            <motion.h2 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[56px] font-extrabold italic uppercase text-[#C2C2C2] leading-[100%] tracking-[-3%] mb-5 max-xl:text-[40px] max-lg:text-[30px] max-md:text-[36px] max-xl:text-center">
              {data?.sectionSubheading}
            </motion.h2>
            <motion.div 
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex flex-col max-lg:flex-row max-lg:overflow-auto hide-scrollbar">
              {data?.careerPaths.map((tab: any, index: number) => (
                <button
                  key={index}
                  onClick={() => handleTabClick(tab, index)}
                  className={`text-left text-[20px] font-light relative text-[#BBBBBB] py-[18px] cursor-pointer max-xl:text-[16px] max-md:text-[14px] max-lg:whitespace-nowrap max-lg:px-5 max-lg:py-2 max-w-[90%] transition-all duration-300 ${
                    activeTab === tab.title
                      ? "career_active_tab text-[#BBBBBB] max-w-[100%]"
                      : "hover_tab hover:text-[#BBBBBB] hover:font-semibold hover:max-w-[100%]"
                  }`}
                >
                  <div className="flex gap-1.5 justify-between px-4 max-md:leading-[15px] max-lg:px-0 transition-all duration-300 max-lg:flex-wrap max-lg:justify-center max-lg:gap-0">
                    {tab.title}
                    <Image
                      src="/images/arrow_small.svg"
                      alt="arrow_small"
                      width={16}
                      height={16}
                      className={`opacity-0 lg:opacity-100 ${activeTab === tab.title ? "max-lg:opacity-100" : ""} max-lg:rotate-90 transition-opacity duration-300`}
                      priority
                    />
                  </div>
                  <Image
                    src="/images/shadow-line.png"
                    alt="shadow_line"
                    width={346}
                    height={1}
                    className="absolute top-0 max-lg:w-full max-md:hidden"
                    priority
                  />
                  <Image
                    src="/images/shadow-line-mobile.png"
                    alt="shadow_line"
                    width={1}
                    height={50}
                    className="absolute top-0 right-0 max-md:block hidden h-full"
                    priority
                  />
                </button>
              ))}
            </motion.div>
          </div>

          <div className="lg:col-span-2 max-lg:col-span-full">
            <div className="grid md:grid-cols-2 gap-6 items-center max-xl:gap-3 overflow-hidden h-full">
              <div className="w-[410px] max-xl:w-full h-full max-md:h-[300px] overflow-hidden">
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
                    {currentTab?.backgroundImage?.url && (
                      <Image
                        src={currentTab?.backgroundImage?.url}
                        alt={currentTab?.backgroundImage?.alt}
                        width={403}
                        height={400}
                        className="w-full h-full object-cover"
                        priority
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={`content-${activeTab}`}
                  custom={direction}
                  variants={contentVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="pr-20 max-md:px-[20px] max-md:py-10 max-xl:pr-[20px]"
                >
                  <motion.h3 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="text-[#2E2E2E] text-[30px] font-extrabold italic leading-[100%] tracking-[0] mb-5 max-xl:text-[20px]">
                    {currentTab?.title}
                  </motion.h3>
                  <motion.p 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="text-[#505050] text-[16px] font-normal leading-[165%] tracking-[0] mb-8 max-xl:text-[14px]">
                    {currentTab?.description}
                  </motion.p>
                  <motion.div 
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="mt-6 flex gap-4">
                    <ScrollLink
                      buttonUrl={currentTab?.primaryButtonLink}
                      buttonText={currentTab?.primaryButtonText}
                      className={
                        "btn_red !text-[16px] !font-semibold !capitalize max-md:!text-[12px]"
                      }
                    />
                    {currentTab?.enableGalleryButton && (
                      <button
                        className="btn_red_outline !text-[16px] !font-semibold !capitalize max-md:!text-[12px]"
                        onClick={() => setShowPopup(true)}
                      >
                        View Gallery
                      </button>
                    )}
                  </motion.div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      <GalleryPopup
        show={showPopup}
        onClose={() => setShowPopup(false)}
        media={currentTab?.gallery}
        activeIndex={activeIndex}
        setActiveIndex={setActiveIndex}
      />
    </>
  );
}
