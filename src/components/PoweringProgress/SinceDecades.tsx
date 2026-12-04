'use client';
import Image from 'next/image';
import React from 'react';
import { motion } from 'framer-motion';


export default function SinceDecades({ data }: any) {
  return (
    <section className="relative w-full bg-white overflow-hidden">
      <div className="w-full mx-auto flex flex-row max-md:flex-col items-center justify-between px-20 max-xl:px-15 max-lg:px-10 max-md:px-3 pt-20 pb-10 max-lg:pt-15 max-md:pt-10">

        <div className="flex flex-wrap items-center">
          <div className="w-1/3 max-md:w-full">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
              viewport={{ once: false, amount: 0.5 }}
              className="relative">
              {
                data?.bgImage?.url &&
                <Image
                  src={data?.bgImage?.url}
                  alt={data?.bgImage?.alt}
                  
                  width={160}
                  height={280}
                  className="object-cover absolute !w-[160px] max-2xl:!w-[140px] max-xl:!w-[120px] max-lg:!w-[85px] !h-auto right-[-50px] max-2xl:right-[-90px] max-lg:right-[-25px] max-md:right-auto max-md:left-[200px] ml-auto top-[-40px] max-md:top-[-30px]"
                  priority
                  quality={100}
                />
              }
              <h3 className='font-normal italic text-[56px] max-xl:text-[36px] max-lg:text-[30px] max-md:text-[26px] leading-[89%] tracking-[-0.03em] uppercase text-black relative'>{data?.decadesHeading}</h3>
              <h2 className='font-extrabold italic text-[96px] max-2xl:text-[86px] max-xl:text-[76px] max-lg:text-[48px] max-md:text-[34px] leading-[77%] tracking-[-0.03em] uppercase text-[#EE1C25] relative'>{data?.decadesSubHeading}</h2>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: false, amount: 0.5 }}
            className="w-2/3 max-md:w-full px-25 max-2xl:pl-30 max-xl:pr-0 max-lg:pl-10 max-md:pl-0 max-md:mt-5 relative max-2xl:pr-0">
            <p className="text-[18px] max-xl:text-[16px] max-lg:text-[14px] leading-[150%] max-md:leading-5 text-black">
              {data?.decadesDescription}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}