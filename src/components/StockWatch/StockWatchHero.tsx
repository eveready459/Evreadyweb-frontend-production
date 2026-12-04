"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Breadcrumbs from "../common/Breadcrumbs";

const StockWatchHero = () => {
  return (
    <div className="relative w-full">
      {/* Breadcrumbs */}
      <div className="absolute top-0 left-0 z-[99] px-13 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>

      <div className="relative w-full h-[510px] max-md:h-[522px] bg-black">
        <div className="relative z-20 w-full h-full flex flex-col justify-center py-18 max-md:pt-6 px-13 max-sm:px-8 text-left">
          {/* Animated Title */}
          <motion.h6
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[90px] max-xl:text-[80px] max-md:text-[80px] max-sm:text-[70px] text-[#EE1C25] font-extrabold leading-[85%] tracking-[-1%] italic uppercase"
          >
            Share<br />Price
          </motion.h6>

          {/* Animated Subtitle */}
          <motion.h5
            initial={{ opacity: 0, y: -30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            viewport={{ once: true, amount: 0.3 }}
            className="text-[30px] max-md:text-[26px] max-sm:text-[22px] text-[#FFF] font-semibold leading-[100%] tracking-[0%] mb-[-10px] max-xl:mb-1"
          >
            Reflecting Progress, Driving Trust
          </motion.h5>
        </div>

        {/* Background Image */}
        <Image
          src="/images/stock_watch_hero.jpg"
          alt="Stock Watch"
          fill
          className="object-cover max-md:hidden block"
          quality={100}
        />
        <Image
          src="/images/stock_watch_hero_mob.jpg"
          alt="Stock Watch"
          fill
          className="object-cover max-md:block hidden"
          quality={100}
        />
      </div>
    </div>
  );
};

export default StockWatchHero;
