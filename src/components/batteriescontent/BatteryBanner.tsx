'use client';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

type content = {
  brand: {
    brandHeading1: string,
    brandDescription: string,
    brandBgCover: {
      filename: string,
      alt: string,
      url: string
    },
    brandMobileBgCover: {
      filename: string,
      alt: string,
      url: string
    }
    sideImage: {
      filename: string,
      alt: string
      url: string
    },
    note:string
  }
}

export default function BatteryBanner({ brand }: content) {
  return (
    <section className="relative w-full bg-black text-white">
      <div className="w-full mx-auto flex flex-row max-md:flex-col items-center justify-between px-30 max-xl:px-15 max-lg:px-10 py-26 max-xl:py-23 max-lg:py-15 max-md:pt-10 max-md:pb-120 max-sm:pb-90">
        <motion.div 
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
        viewport={{ once: false, amount: 0.5 }}
        className="max-w-[580px] max-xl:max-w-[500px] max-lg:max-w-[420px] max-md:max-w-full relative z-20 flex flex-col text-left justify-start items-left">
          {
            brand?.sideImage?.url &&
            <Image
              src={brand?.sideImage?.url}
              alt={brand?.sideImage?.alt}
              height={136}
              width={218}
              className="object-cover max-w-[200px] max-2xl:max-w-[150px] max-lg:max-w-[100px]"
              priority
              quality={100}
            />
          }
          <p className="mt-4 text-sm leading-6 max-md:leading-5 text-[#D9D9D9]">
            {brand?.brandDescription}
          </p>
        </motion.div>

        <div className="w-full md:w-1/2 md:mt-0 flex justify-end">
          {
            brand?.brandBgCover?.url &&
            <Image
              src={brand?.brandBgCover?.url}
              alt={brand?.brandBgCover?.alt}
              fill
              className="object-cover max-md:hidden"
              priority
              quality={100}
            />
          }

          {
            brand?.brandMobileBgCover?.url &&
            <Image
              src={brand?.brandMobileBgCover?.url}
              alt={brand?.brandMobileBgCover?.alt}
              fill
              className="object-cover max-md:block hidden"
              priority
              quality={100}
            />
          }
        </div>
        <div className="text-[10px] max-md:text-[8px] absolute right-[20px] bottom-[20px] max-md:bottom-[15px] text-[#d9d9d9] max-md:left-[20px] max-md:text-center">
          <p>{brand?.note}</p>
        </div>
      </div>
    </section>
  );
}