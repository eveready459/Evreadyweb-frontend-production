"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

const StockPerformance = () => {
  return (
    <section className="w-full pt-16 pb-5 px-13 max-lg:px-[20px]">
      <div className="w-full max-w-[1160px] mx-auto">
        {/* Animated Heading */}
        <div className="text-center mb-2">
          <motion.h2
            className="text-[#EE1C25] text-[30px] max-sm:text-[26px] font-light italic leading-[140%] tracking-[-3%] uppercase"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            STOCK PERFORMANCE
          </motion.h2>
        </div>

        {/* Two Animated Stock Cards */}
        <div className="flex gap-6 max-md:flex-col max-md:gap-2">
          {/* Left Card (BSE) */}
          <motion.div
            className="w-1/2 max-md:w-full"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between flex-col items-center bg-white p-6 rounded-lg shadow-lg my-5">
              <div className="flex items-start justify-between w-full">
                <div className="flex flex-col">
                  <span className="text-[#151515] text-[26px] max-xl:text-[21px] font-bold leading-[124%] tracking-[-4%]">
                    Eveready Industries India Ltd.
                  </span>
                  <span className="text-[#000] text-[18px] font-normal leading-[124%] tracking-[-4%]">
                    BOM: 531508
                  </span>
                </div>
                <Image
                  src="/images/bse_logo2.svg"
                  alt="BSE Logo"
                  width={72}
                  height={31}
                  className="object-cover"
                  quality={100}
                />
              </div>
              <div className="flex flex-col justify-start w-full">
                <div className="flex gap-2 items-center max-lg:flex-col max-lg:items-start max-lg:gap-0 max-lg:mb-4">
                  <span className="text-[#EE1C25] text-[50px] font-bold leading-[124%] tracking-[-4%]">
                    390.10
                  </span>
                  <span className="text-[#009805] text-[18px] font-normal leading-[124%] tracking-[-4%]">
                    -6.20 (1.56%) today
                  </span>
                </div>
                <span className="text-[#000] text-[18px] max-lg:text-[16px] font-normal leading-[124%] tracking-[-4%]">
                  26, September 11:43 AM IST Disclaimer
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right Card (NSE) */}
          <motion.div
            className="w-1/2 max-md:w-full"
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
            viewport={{ once: true }}
          >
            <div className="flex justify-between flex-col items-center bg-white p-6 rounded-lg shadow-lg my-5">
              <div className="flex items-start justify-between w-full">
                <div className="flex flex-col">
                  <span className="text-[#151515] text-[26px] max-xl:text-[21px] font-bold leading-[124%] tracking-[-4%]">
                    Eveready Industries India Ltd.
                  </span>
                  <span className="text-[#000] text-[18px] font-normal leading-[124%] tracking-[-4%]">
                    NSE: Eveready Ind
                  </span>
                </div>
                <Image
                  src="/images/nse_logo2.svg"
                  alt="NSE Logo"
                  width={72}
                  height={31}
                  className="object-cover"
                  quality={100}
                />
              </div>
              <div className="flex flex-col justify-start w-full">
                <div className="flex gap-2 items-center max-lg:flex-col max-lg:items-start max-lg:gap-0 max-lg:mb-4">
                  <span className="text-[#EE1C25] text-[50px] font-bold leading-[124%] tracking-[-4%]">
                    390.10
                  </span>
                  <span className="text-[#009805] text-[18px] font-normal leading-[124%] tracking-[-4%]">
                    -6.20 (1.56%) today
                  </span>
                </div>
                <span className="text-[#000] text-[18px] max-lg:text-[16px] font-normal leading-[124%] tracking-[-4%]">
                  26, September 11:43 AM IST Disclaimer
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default StockPerformance;
