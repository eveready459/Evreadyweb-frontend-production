'use client';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';


export default function DiversifiedBanner({ data }: any) {
  return (
    <section className="relative w-full bg-black text-white overflow-hidden">
      <div className="w-full mx-auto flex flex-row max-md:flex-col items-center justify-between px-20 max-xl:px-15 max-lg:px-5 max-md:px-0 py-26 max-2xl:py-15 max-lg:py-7 max-md:pt-10 max-md:pb-0 max-sm:pb-0 max-sm:relative">

        <div className="w-full md:w-1/2 md:mt-0 flex justify-end">
          {
            data?.productsDesktopBgImage?.url &&
            <Image
              src={data?.productsDesktopBgImage?.url}
              alt={data?.productsDesktopBgImage?.alt}
              fill
              className="object-cover max-md:hidden"
              priority
              quality={100}
            />
          }
          {
            data?.productsMobileBgImage?.url &&
            <Image
              src={data?.productsMobileBgImage?.url}
              alt={data?.productsMobileBgImage?.alt}
              width={767}
              height={696}
              className="object-cover max-md:block hidden"
              priority
              quality={100}
            />
          }
        </div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
          viewport={{ once: false, amount: 0.5 }}
          className="max-w-[680px] max-2xl:max-w-[640px] max-xl:max-w-[500px] max-lg:max-w-[360px] max-md:max-w-full relative max-md:absolute max-md:top-10 max-md:px-3 z-20 flex flex-col text-left justify-start items-left">

          <motion.h2
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[70px] max-xl:text-[50px] max-lg:text-[34px] leading-[50px] max-xl:leading-[40px] max-md:leading-[30px] tracking-[-3%] w-full font-extrabold italic text-[#EE1C25] uppercase">
            {data?.productsHeading}
          </motion.h2>
          <motion.h3
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[36px] max-xl:text-[32px] max-lg:text-[28px] max-md:text-[26px] leading-[50px] max-xl:leading-[40px] max-md:leading-[30px] tracking-[-3%] w-full font-normal italic text-[#EE1C25] uppercase">
            {data?.productSubHeading}
          </motion.h3>
          <p className="mt-4 text-[18px] max-xl:text-[14px] leading-[150%] max-md:leading-5 text-[#D9D9D9] max-md:mt-0">
            {data?.productDescription}
          </p>
        </motion.div>
      </div>
    </section>
  );
}