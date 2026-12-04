"use client";
import Image from "next/image";
import React, { useState, useEffect, useRef } from "react";
import LexicalViewer from "@/components/common/LexicalViewer";import { motion, AnimatePresence } from "framer-motion";

type Reasons = {
  icon: {
    alt: string;
    filename: string;
    url: string;
  };
  image: {
    alt: string;
    filename: string;
    url: string;
  };
  points: {
    id: string;
    title: any;
    description: string;
  }[];
};

export default function UltimaReasons({
  chooseReasons,
}: {
  chooseReasons: any;
}) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [activeIndex, setActiveIndex] = useState<string | null>(null);
  const [reasons, setReasons] = useState<Reasons>(
    chooseReasons?.reasons[activeTab],
  );
  const Points = reasons?.points;
  const half = Math.ceil(Points.length / 2);
  const leftPoints = Points.slice(0, half);
  const rightPoints = Points.slice(half);

  const [activeMobilePoint, setActiveMobilePoint] = useState<string | null>(
    Points[0]?.id || null,
  );

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const buttonRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const el = buttonRefs.current[activeMobilePoint || ""];
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeMobilePoint]);

  useEffect(() => {
    setReasons(chooseReasons?.reasons[activeTab]);
    setActiveMobilePoint(
      chooseReasons?.reasons[activeTab]?.points[0]?.id || null,
    );
  }, [activeTab, chooseReasons]);

  return (
    <section className="bg-black text-white pt-8 relative overflow-hidden">
      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[50px] max-xl:text-[46px] max-lg:text-[34px] max-md:text-[26px] italic font-normal leading-[91%] tracking-[-1%] uppercase text-center mb-8 text-[#EE1C25] max-md:px-6"
        >
          <LexicalViewer value={chooseReasons?.heading} />
        </motion.h2>

        <div className="flex justify-center flex-col gap-4 mb-12 max-md:px-6">
          <div className="flex justify-center gap-4">
            {chooseReasons?.reasons.map((reason: any, idx: number) => (
              <button
                key={idx}
                onClick={() => setActiveTab(idx)}
                className={`px-6 py-3.5 rounded-tr-[30px] rounded-tl-[30px] font-semibold cursor-pointer border transition 
                  ${
                    activeTab === idx
                      ? "bg-[#EE1C25] border-[#EE1C25]"
                      : "bg-[#252525] border-[#EE1C25] text-white"
                  }`}
              >
                <Image
                  src={reason?.icon?.url}
                  alt={reason?.icon?.alt || ""}
                  width={150}
                  height={40}
                  priority
                />
              </button>
            ))}
          </div>

          <div className="flex justify-center -m-[17px]">
            <Image
              src={"/images/tab_devider.png"}
              alt="Divider"
              width={939}
              height={3}
              priority
            />
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex flex-wrap max-w-7xl mx-auto items-center gap-8 px-3">
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="flex-1/3 space-y-10 text-right"
          >
            {leftPoints.map((point: any) => (
              <div
                key={point.id}
                onMouseEnter={() => setActiveIndex(point.id)}
                onMouseLeave={() => setActiveIndex(null)}
                className="cursor-pointer relative"
              >
                <div className="text-[20px] leading-[98%] font-normal uppercase italic relative inline-block">
                  <LexicalViewer value={point?.title} />
                </div>

                {activeIndex === point.id && (
                  <div className="absolute top-0 right-[-140px] max-lg:right-[-110px] z-10">
                    <Image
                      priority
                      src="/images/dashlin.svg"
                      alt="circle-line"
                      width={120}
                      height={100}
                      quality={100}
                      className="w-[120px] max-lg:w-[100px]"
                    />
                  </div>
                )}

                <p
                  className={`text-[16px] max-xl:text-[14px] leading-[130%] text-gray-300 mt-2 transform transition-all duration-500
                    ${
                      activeIndex === point.id
                        ? "opacity-100 visible translate-x-0"
                        : "opacity-0 invisible -translate-x-[50px]"
                    }`}
                >
                  {point.description}
                </p>
              </div>
            ))}
          </motion.div>

          <motion.div className="flex-1/5 flex justify-center">
            {chooseReasons?.reasons[activeTab]?.image?.url && (
              <Image
                priority
                height={100}
                width={100}
                src={chooseReasons?.reasons[activeTab]?.image?.url}
                alt={chooseReasons?.reasons[activeTab]?.image?.alt}
                className="w-[156px] drop-shadow-2xl transition-transform duration-500"
              />
            )}
          </motion.div>

          <motion.div className="flex-1/3 space-y-10 text-left">
            {rightPoints.map((point: any) => (
              <div
                key={point.id}
                onMouseEnter={() => setActiveIndex(point.id)}
                onMouseLeave={() => setActiveIndex(null)}
                className="cursor-pointer relative"
              >
                <div className="text-[20px] leading-[98%] font-normal uppercase italic relative inline-block">
                  <LexicalViewer value={point?.title} />
                </div>

                {activeIndex === point.id && (
                  <div className="absolute top-0 left-[-140px] max-lg:left-[-110px] scale-x-[-1] z-10">
                    <Image
                      priority
                      src="/images/dashlin.svg"
                      alt="circle-line"
                      width={120}
                      height={100}
                      quality={100}
                      className="w-[120px] max-lg:w-[100px]"
                    />
                  </div>
                )}

                <p
                  className={`text-[16px] max-xl:text-[14px] leading-[130%] text-gray-300 mt-2 transform transition-all duration-500 
                    ${
                      activeIndex === point.id
                        ? "opacity-100 visible translate-x-0"
                        : "opacity-0 invisible translate-x-[50px]"
                    }`}
                >
                  {point?.description}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex flex-col items-center px-6 gap-6">
          <div ref={scrollContainerRef} className="w-full overflow-x-auto">
            <div className="flex gap-4 flex-nowrap min-w-max max-md:justify-between">
              {Points.map((point: any) => (
                <button
                  ref={(el) => {
                    buttonRefs.current[point.id] = el;
                  }}
                  key={point.id}
                  onClick={() => setActiveMobilePoint(point.id)}
                  className={`text-[14px] leading-[120%] font-semibold uppercase transition whitespace-nowrap shrink-0 text-left
                  ${
                    activeMobilePoint === point.id
                      ? "text-[#EE1C25]"
                      : "text-white"
                  }`}
                >
                  <LexicalViewer value={point?.title} />
                </button>
              ))}
            </div>
          </div>

          <div className="text-center text-[14px] text-gray-300 leading-[150%] min-h-[105px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeMobilePoint}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              >
                {
                  Points.find((p: any) => p.id === activeMobilePoint)
                    ?.description
                }
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex justify-center">
            {chooseReasons?.reasons[activeTab]?.image?.url && (
              <Image
                priority
                height={200}
                width={200}
                src={chooseReasons?.reasons[activeTab]?.image?.url}
                alt={chooseReasons?.reasons[activeTab]?.image?.alt}
                className="w-[140px] max-md:w-[110px] drop-shadow-2xl"
              />
            )}
          </div>
        </div>

        <p className="text-[12px] text-[#D9D9D9] text-center m-10 mb-0 flex justify-end">
          {chooseReasons?.note}
        </p>
      </div>

      <div className="absolute inset-0">
        {chooseReasons?.bgImage?.url && (
          <Image
            src={chooseReasons?.bgImage?.url}
            alt={chooseReasons?.bgImage?.alt}
            fill
            quality={100}
            className="object-cover max-md:!h-[750px]"
            priority
          />
        )}
      </div>
    </section>
  );
}
