"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const TagPopup = dynamic(() => import("./TagPopup"));

type Content = {
  data: any;
};

export default function OurPeople({ data }: Content) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    document.body.style.overflow = isPopupOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isPopupOpen]);

  return (
    <section className="bg-black text-white relative overflow-hidden">
      <div className="relative flex h-full flex-wrap">
        <div className="px-10 pt-25 max-2xl:pt-15 max-w-[820px] max-xl:max-w-[590px] relative z-10 flex-1 max-md:px-[20px] max-md:py-10 max-md:order-2">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[50px] font-normal italic uppercase leading-[105%] tracking-[-1%] text-[#EE1C25] mb-4 max-xl:text-[40px] max-lg:text-[30px] max-md:text-[26px] max-xl:mt-10 max-md:mt-0">
            {data?.sectionHeading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[18px] font-normal leading-[168%] tracking-[-2%]text-white max-w-[1000px] max-lg:text-[16px] max-md:text-[14px]">
            {data?.sectionDescription}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="mt-6 flex flex-wrap gap-3 mb-16 max-w-[500px] max-md:gap-2 max-md:mb-12">
            {data?.benefitItems.map((item: any, index: number) => (
              <button
                key={index}
                onClick={() => {
                  setActiveTab(index);
                  setIsPopupOpen(true);
                }}
                className="bg-[#373737] text-white px-3 py-[4px] max-md:px-2 rounded text-[18px] leading-[168%] tracking-[-2%] cursor-pointer max-md:text-[18px] transition-all duration-300 hover:bg-[#EE1C25]"
              >
                {item?.benefitTitle}
              </button>
            ))}
          </motion.div>
          {/* <motion.p
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: false, amount: 0.3 }}
            className="italic text-[18px] leading-[168%] tracking-[-2%] font-normal text-white mt-15 mb-5 max-md:text-[14px] max-md:mt-10">
            Note: {data?.note}
          </motion.p> */}
        </div>
        <div className="max-md:w-full max-md:order-1">
          {data?.sectionBgImage?.url && (
            <Image
              src={data?.sectionBgImage?.url}
              alt={data?.sectionBgImage?.alt}
              fill
              className="w-full !h-full object-cover top-0 bottom-0 right-0 max-md:hidden block"
              priority
            />
          )}
          {
            data?.sectionMobileBgImage?.url && (
              <Image
                src={data?.sectionMobileBgImage?.url}
                alt={data?.sectionMobileBgImage?.alt}
                fill
                className="w-full !h-full object-cover max-md:block hidden !static"
                priority
              />
            )
          }
        </div>
      </div>

      {isPopupOpen && (
        <TagPopup
          data={data}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          setIsPopupOpen={setIsPopupOpen}
        />
      )}
    </section>
  );
}
