'use client';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';

type content = {
  data: any
}
export default function HomeElectricalsBanner({ data }: content) {  
  return (
    <section className="relative w-full bg-black text-white">
      <div className="w-full mx-auto flex flex-row items-center justify-between max-2xl:py-24 px-4 py-27 !h-[477px] max-md:pt-10 max-md:pb-60">
        <div className="max-w-[600px] mx-auto relative z-20 flex flex-col text-left justify-start items-center px-4 py-10 max-md:py-0 max-md:px-0">
          <motion.h2 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[54px] max-xl:text-[35px] max-lg:text-[30px] max-md:text-[26px] leading-[50px] max-xl:leading-[40px] max-md:leading-[30px] tracking-[-3%] w-full font-normal italic text-white uppercase">
            {data?.brandHeading1}
          </motion.h2>
          <motion.p 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="mt-4 text-[14px] leading-[150%] tracking-[-2%] font-normal text-white ">
            {data?.brandDescription}
          </motion.p>
        </div>

        <div className="w-full md:w-1/2 mt-6 md:mt-0 flex justify-end">
          {
            data?.brandBgCover?.url &&
            <Image
              src={`${data?.brandBgCover?.url}`}
              alt={data?.brandBgCover?.alt}
              fill
              className="object-cover max-md:hidden"
            />
          }
          {
            data?.brandMobileBgCover?.url &&
            <Image
              src={`${data?.brandMobileBgCover?.url}`}
              alt={data?.brandMobileBgCover?.alt}
              fill
              className="max-md:block hidden"
            />
          }
        </div>
      </div>
    </section>
  )
}
