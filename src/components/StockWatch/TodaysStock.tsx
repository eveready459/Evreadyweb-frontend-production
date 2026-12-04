"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export default function TodaysStock() {
  return (
    <section className="w-full pt-13 px-13 max-lg:px-[20px]">
      {/* Animated Heading */}
      <div className="text-center mb-6">
        <motion.h5
          className="text-[#EE1C25] text-[36px] max-md:text-[28px] font-light italic leading-[140%] tracking-[-3%] uppercase"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          EVEREADY'S: TODAY'S STOCK WATCH
        </motion.h5>
      </div>

      {/* Animated Table Container */}
      <motion.div
        className="overflow-x-auto"
        initial={{ opacity: 0, y: 60 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
      >
        <table className="w-full max-w-[1160px] mx-auto border-collapse rounded-t-2xl overflow-hidden max-sm:whitespace-nowrap">
          <thead>
            <tr className="bg-[#EE1C25] border-b border-[#FFF] text-white text-[18px] max-md:text-[16px] font-bold leading-[124%] tracking-[-4%]">
              <th className="text-left py-3 px-4 rounded-tl-2xl border-r border-[#FFF]">
                Detailed Quotes
              </th>
              <th className="text-center py-3 px-4 border-r border-[#FFF]">
                <Image
                  src="/images/bse_logo.png"
                  alt="BSE"
                  width={93}
                  height={52}
                  className="object-cover mx-auto"
                  quality={100}
                />
              </th>
              <th className="text-center py-3 px-4 rounded-tr-2xl">
                <Image
                  src="/images/nse_logo.png"
                  alt="NSE"
                  width={93}
                  height={52}
                  className="object-cover mx-auto"
                  quality={100}
                />
              </th>
            </tr>
          </thead>

          <tbody className="bg-[#0A0A0A] text-white text-[18px] max-md:text-[16px] font-normal leading-[124%] tracking-[-4%]">
            {/* Rate */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Rate
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                390.75
                <br />
                <span>26, September 11:43 AM</span>
              </td>
              <td className="py-5 px-4 text-left">
                390.75
                <br />
                <span>26, September 11:43 AM</span>
              </td>
            </tr>

            {/* Today's Change */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Today's Change
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                <div className="flex gap-1 items-center">
                  <span>+6.45 (+1.63%)</span>
                  <Image
                    src="/images/market_up.svg"
                    alt="Up"
                    width={35}
                    height={35}
                    className="object-cover"
                    quality={100}
                  />
                </div>
              </td>
              <td className="py-5 px-4 text-left">
                <div className="flex gap-1 items-center">
                  <span>+6.45 (+1.63%)</span>
                  <Image
                    src="/images/market_up.svg"
                    alt="Up"
                    width={35}
                    height={35}
                    className="object-cover"
                    quality={100}
                  />
                </div>
              </td>
            </tr>

            {/* Open */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Open
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                390.05
              </td>
              <td className="py-5 px-4 text-left">390.05</td>
            </tr>

            {/* Prev Close */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Prev Close
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                396.30
              </td>
              <td className="py-5 px-4 text-left">396.30</td>
            </tr>

            {/* Volume */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Volume
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                8,814
              </td>
              <td className="py-5 px-4 text-left">8,814</td>
            </tr>

            {/* Today's Range */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Today’s Range
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                387.60 - 395.50
              </td>
              <td className="py-5 px-4 text-left">387.60 - 395.50</td>
            </tr>

            {/* 52-Week Range */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                52-Week Range
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                272.80 - 479.80
              </td>
              <td className="py-5 px-4 text-left">272.80 - 479.80</td>
            </tr>

            {/* Buy(Size) */}
            <tr className="border-b border-[#FFF] hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Buy(Size)
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                (×)
              </td>
              <td className="py-5 px-4 text-left">390.8 (×468)</td>
            </tr>

            {/* Sell(Size) */}
            <tr className="hover:bg-[#505050]">
              <td className="py-5 px-4 text-left font-bold border-r border-[#FFF]">
                Sell(Size)
              </td>
              <td className="py-5 px-4 text-left border-r border-[#FFF]">
                (×)
              </td>
              <td className="py-5 px-4 text-left">3090.4 (×12)</td>
            </tr>
          </tbody>
        </table>
      </motion.div>
    </section>
  );
}
