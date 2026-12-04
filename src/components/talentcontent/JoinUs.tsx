"use client";
import { useState } from "react";
import Image from "next/image";
import ScrollLink from "../common/ScroolLink";
import { AnimatePresence, motion } from "framer-motion";

type Content = {
  data: any;
};

export default function JoinUs({ data }: Content) {
  const [activeTab, setActiveTab] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);

  const isForward = activeTab > prevIndex;
  const direction = isForward ? 1 : -1;

  const {
    headingPrimary,
    headingSecondary,
    description,
    ctaText,
    ctaTargetId,
  } = data?.roleItems[activeTab];

  return (
    <section className="bg-black text-white w-full relative">
      <div className="flex items-center justify-end relative overflow-hidden">
        <div className="w-[710px] relative z-10 pt-25 pb-40 pr-20 max-xl:w-[590px] max-xl:px-10 max-md:px-[20px] max-md:pt-10">
          <motion.h2
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[54px] font-extrabold italic leading-[105%] tracking-[-1%] text-[#FFF] mb-2 max-xl:text-[40px] max-lg:text-[30px] max-md:text-[26px] max-md:font-normal max-md:mb-7"
          >
            {headingPrimary}
          </motion.h2>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 30 * direction }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 * direction }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="min-h-[365px] max-md:min-h-[300px] max-sm:min-h-[430px]"
            >
              <motion.h3
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
                className="text-[30px] font-extrabold italic leading-[100%] tracking-[0] text-[#FFF] mb-4 max-xl:text-[22px]  max-lg:text-[20px]"
              >
                {headingSecondary}
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                viewport={{ once: false, amount: 0.3 }}
                className="text-[16px] font-normal leading-[165%] tracking-[0] text-[#FFF] mb-6 max-md:text-[14px] max-md:mb-10"
              >
                {description}
              </motion.p>
              <ScrollLink
                buttonUrl={ctaTargetId}
                buttonText={ctaText}
                className={
                  "btn_red !text-[16px] !font-semibold !inline-flex max-md:!text-[12px]"
                }
              />
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="max-md:hidden block">
          {data?.desktopBackground?.url && (
            <Image
              src={data?.desktopBackground?.url}
              alt={data?.desktopBackground?.alt}
              fill
              className="w-full h-full object-cover top-0 right-0"
            />
          )}
        </div>
        <div className="max-md:block hidden">
          {data?.mobileBackground?.url && (
            <Image
              src={data?.mobileBackground?.url}
              alt={data?.mobileBackground?.alt}
              fill
              className="w-full h-full object-cover top-0 right-0"
            />
          )}
        </div>
      </div>

      <div className="absolute bottom-0 left-auto w-full z-20 right-auto flex items-end justify-center gap-3 max-2xl:gap-2 max-xl:unset flex-nowrap overflow-auto max-xl:justify-start px-5">
        {data?.roleItems?.map((tab: any, index: number) => (
          <button
            key={index}
            onClick={() => {
              setPrevIndex(activeTab);
              setActiveTab(index);
            }}
            className={`flex flex-col items-center justify-center cursor-pointer px-4 py-2 w-[130px] min-w-[130px] text-center rounded-t-[30px] border border-red-600 bg-black transition-all duration-300 ease-in-out group ${
              activeTab === index
                ? "h-[115px] bg-red-600 text-white"
                : "h-[85px] text-white hover:h-[115px] hover:bg-red-600 group-hover:h-[115px]"
            }`}
            style={{ transitionProperty: "height, background-color, color" }}
          >
            <div
              className={`relative transition-all duration-300 ease-in-out ${activeTab === index
                ? "opacity-100 mb-1 w-12 h-12 max-md:w-8 max-md:h-8"
                : "opacity-0 h-0 w-0 mb-0 group-hover:opacity-100 group-hover:h-12 group-hover:w-12 group-hover:mb-1"
                }`}
            >{
                tab?.icon?.url &&
                <Image
                  src={tab?.icon?.url}
                  alt={tab?.icon?.alt}
                  width={48}
                  height={48}
                />
              }
            </div>
            <span className="text-[15px] font-normal leading-tight max-md:text-[12px]">
              {tab.title}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
}
