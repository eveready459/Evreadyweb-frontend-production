"use client";
import { motion, Variants, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function AboutAnimation({ data }: any) {
  const [activeIndex, setActiveIndex] = useState(0);

  const sections = data;

  const variants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.5, ease: "easeIn" as const },
    },
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sections.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [sections.length]);

  return (
    <section className="w-full bg-black text-white flex items-center justify-center py-16 px-6 max-md:px-5">
      <div className="max-w-[1183px] w-full flex gap-8 max-lg:flex-col">
        <div className="flex flex-col w-[320px] text-right space-y-4">
          {sections.map((section: any, idx: any) => (
            <h2
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`text-[40px] max-md:text-[30px] text-right font-extrabold leading-[94%] italic tracking-[-4%] cursor-pointer transition-transform duration-500 origin-right uppercase ${activeIndex === idx
                ? "scale-165 text-[#EE1C25]"
                : "text-[#FFF] hover:text-[#FFF]"
                }`}
            >
              {section.aboutTitle}
            </h2>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            className="relative flex-1 pl-3 text-[18px] max-md:text-[15px] leading-[124%] tracking-[-4%] font-light max-md:px-0"
            initial="hidden"
            animate="visible"
            exit="exit"
            variants={variants}
          >
            <p>{sections[activeIndex].aboutDescriptio}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
