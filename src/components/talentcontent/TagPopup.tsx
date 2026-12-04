"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

type PopupProps = {
  data: any;
  activeTab: number;
  setActiveTab: (index: number) => void;
  setIsPopupOpen: (value: boolean) => void;
};

export default function TagPopup({
  data,
  activeTab,
  setActiveTab,
  setIsPopupOpen,
}: PopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const scrollAmount = 200;

  useEffect(() => {
    popupRef.current?.focus();
  }, []);

  useEffect(() => {
    tabRefs.current[activeTab]?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
    });
  }, [activeTab]);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;

    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateScrollButtons();

    el.addEventListener("scroll", updateScrollButtons);
    return () => el.removeEventListener("scroll", updateScrollButtons);
  }, []);

  const scrollLeft = () => {
    scrollRef.current?.scrollBy({ left: -scrollAmount, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current?.scrollBy({ left: scrollAmount, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4"
      >
        <motion.div
          ref={popupRef}
          id="popup-content"
          tabIndex={-1}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          className="bg-white text-black max-w-[1100px] w-full p-8 relative z-50 border-4 border-[#EE1C25] min-h-[400px] max-h-[80vh] overflow-hidden max-md:p-4 max-md:pt-10 flex flex-col"
        >
          <button
            onClick={() => setIsPopupOpen(false)}
            className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
              ✕
            </span>
          </button>

          <div className="relative max-md:px-8">
            <button
              onClick={scrollLeft}
              disabled={!canScrollLeft}
              className={`tab_prev w-[30px] h-[30px] absolute top-6 -left-8 max-md:-left-1 max-md:top-5 flex items-center justify-center z-10 max-lg:top-6 ${
                !canScrollLeft
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              <Image
                src="/images/arrow_left.svg"
                alt="Prev"
                width={8}
                height={8}
                priority
              />
            </button>

            <div
              ref={scrollRef}
              className="flex gap-8 mb-6 mt-4 px-2  overflow-x-auto whitespace-nowrap max-md:gap-4 hide-scrollbar scroll-smooth"
            >
              {data?.benefitItems.map((tab: any, index: number) => (
                <button
                  key={index}
                  ref={(el) => {
                    tabRefs.current[index] = el;
                  }}
                  onClick={() => setActiveTab(index)}
                  className={`uppercase font-extrabold italic text-[22px] max-lg:text-[20px] max-md:text-[14px] py-2 cursor-pointer border-b-2 border-transparent transition-all duration-300 hover:text-[#EE1C25] hover:border-[#EE1C25] ${
                    activeTab === index
                      ? "text-[#EE1C25] !border-[#EE1C25]"
                      : "text-[#A3A3A3]"
                  }`}
                >
                  {tab.benefitTitle}
                </button>
              ))}
            </div>

            <button
              onClick={scrollRight}
              disabled={!canScrollRight}
              className={`tab_next w-[30px] h-[30px] absolute top-6 -right-8 max-md:-right-1 max-md:top-5 flex items-center justify-center z-10 max-lg:top-6 ${
                !canScrollRight
                  ? "opacity-50 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
            >
              <Image
                src="/images/arrow_right.svg"
                alt="Next"
                width={8}
                height={8}
                priority
              />
            </button>
          </div>

          <div className="relative flex items-center justify-center min-h-[120px] max-md:min-h-[250px] max-md:overflow-auto">
            <AnimatePresence mode="wait">
              <motion.p
                key={activeTab}
                initial={{ x: 20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -50, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute top-0 left-0 w-full text-left text-black text-[18px] leading-[168%] tracking-[-2%] px-2 max-lg:text-[16px] max-md:text-[14px]"
              >
                {data?.benefitItems[activeTab].benefitDescription}
              </motion.p>
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
