'use client';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

export default function MobileAccessoriesBanner({ data }: any) {
  return (
    <section className="relative w-full bg-black text-white">
      <div className="w-full mx-auto flex flex-row max-md:flex-col items-center justify-between px-30 max-xl:px-15 max-lg:px-10 max-md:px-5 py-34 max-2xl:py-27 max-xl:py-23 max-lg:py-8">

        {/* Left content */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.5 }}
          viewport={{ once: false, amount: 0.5 }}
          className="max-w-[580px] max-xl:max-w-[500px] max-lg:max-w-[420px] max-md:max-w-full relative z-20 flex flex-col text-left justify-start items-left"
        >
          <h2 className="text-[#C2C2C2] text-[54px] max-xl:text-[35px] max-lg:text-[34px] italic font-light leading-[50px] max-md:leading-[34px] tracking-[-3%] uppercase">{data?.brandHeading1}</h2>

          <p className="mt-4 text-[#D9D9D9] text-[14px] font-light leading-[150%] tracking-[-2%]">
            {data?.brandDescription}
          </p>
        </motion.div>

        {/* Right side images */}
        <div className="w-full md:w-1/2 md:mt-0 flex justify-end mb_acc_battery">
          {data?.brandBgCover?.url && (
            <Image
              src={data?.brandBgCover?.url}
              alt={data?.brandBgCover?.alt}
              fill
              className="object-cover"
              priority
              quality={100}
            />
          )}

          {data?.brandMobileBgCover?.url && (
            <Image
              src={data?.brandMobileBgCover?.url}
              alt={data?.brandMobileBgCover?.alt}
              fill
              className="object-cover max-md:block hidden"
              priority
              quality={100}
            />
          )}
        </div>
      </div>
    </section>
  );
}
