"use client";
import Image from 'next/image';
import React from 'react';
import { motion } from "framer-motion";
import Breadcrumbs from '../common/Breadcrumbs';

type Content = {
  data: {
    headingOne: string,
    primaryHeading: string,
    secondaryHeading: string,
    backgroundImage: {
      url: string
      alt: string
    },
    backgroundImageMobile: {
      url: string
      alt: string
    },
  }
}

export default function BannerSection({ data }: Content) {
  return (
    <section className="relative w-full h-auto bg-cover bg-center">
      <div className="w-full h-full bg-black/40 absolute top-0 left-0 z-0"></div>
      <div className="relative w-full z-10 flex flex-col items-center justify-between">
        <div className="text-white w-full relative z-10 mb-8 px-10 py-3 max-md:px-5">
          <Breadcrumbs />
          <div className="py-50 max-2xl:py-35 max-xl:py-25 max-lg:py-17 max-md:pt-10 max-md:pb-70">
            <motion.h1
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
              className="text-[26px] font-light italic leading-[100%] uppercase max-xl:text-[22px] max-lg:text-[20px] max-md:text-[18px]"
            >
              {data?.headingOne}
            </motion.h1>
            <motion.h2
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
              viewport={{ once: false, amount: 0.3 }}
              className="text-[56px] font-light italic leading-[100%] uppercase max-xl:text-[46px] max-lg:text-[36px] max-md:text-[30px]"
            >
              {data?.primaryHeading}<br />
              <span className="font-extrabold text-white uppercase">{data?.secondaryHeading}</span><br />
            </motion.h2>
          </div>
        </div>
        <div className="w-full">
          {
            data?.backgroundImage?.url &&
            <Image
              src={data?.backgroundImage?.url}
              alt={data?.backgroundImage?.alt}
              fill
              className="object-cover max-md:hidden block"
              priority
              quality={100}
            />
          }
          {
            data?.backgroundImageMobile?.url &&
            <Image
              src={data?.backgroundImageMobile?.url}
              alt={data?.backgroundImageMobile?.alt}
              fill
              className="object-cover max-md:block hidden"
              priority
              quality={100}
            />
          }
        </div>
      </div>
    </section>
  );
}
