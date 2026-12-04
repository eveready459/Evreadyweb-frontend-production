"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Breadcrumbs from "../common/Breadcrumbs";

const MediaGalleryHero = ({ data }:
  { data: { headingOne: string, titleOne: string, titleTwo: string, desktopImage: { url: string, alt: string }, mobileImage: { url: string, alt: string } } }) => {
  return (
    <>
      <div className="relative w-full">
        {/* Breadcrumbs */}
        <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
          <Breadcrumbs />
        </div>

        <div className="relative w-full h-[627px] max-md:h-[600px] max-sm:h-[600px] bg-black">
          <div className="relative z-20 max-w-[1100px] w-full mx-auto pt-18 max-lg:pt-24 text-center px-10">
            {/* Top small heading */}
            <motion.h1
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-[39px] max-md:text-[26px] max-sm:text-[24px] text-[#FFF] font-light leading-[100%] tracking-[-3%] italic uppercase mb-0 max-md:mb-0"
            >
              {data?.headingOne}
            </motion.h1>
            <motion.h5
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="text-[39px] max-md:text-[26px] max-sm:text-[24px] text-[#FFF] font-light leading-[100%] tracking-[-3%] italic uppercase mb-[-5px] max-md:mb-0"
            >
              {data?.titleOne}
            </motion.h5>

            {/* Main POWERING text */}
            <motion.h2
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
              className="custom_strock1 text-[#3f3f3f] text-[106px] max-xl:text-[96px] max-lg:text-[75px] max-md:text-[60px] max-sm:text-[44px] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-[-10px] max-md:mb-0"
            >
              {data?.titleTwo}
            </motion.h2>
          </div>

          {/* Desktop Image */}
          {
            data?.desktopImage?.url &&
            <Image
              src={data?.desktopImage?.url}
              alt={data?.desktopImage?.alt}
              fill
              className="object-cover max-md:hidden block"
              quality={100}
            />
          }

          {/* Mobile Image */}
          {
            data?.mobileImage?.url &&
            <Image
              src={data?.mobileImage?.url}
              alt={data?.mobileImage?.alt}
              fill
              className="object-cover max-md:block hidden"
              quality={100}
            />
          }
        </div>
      </div>
      <style jsx>{`
        :global(.outlineText) {
          color: transparent;
          -webkit-text-stroke: 2px #ee1c25;
          text-stroke: 2px #ee1c25;
          }
      `}</style>
    </>
  );
};

export default MediaGalleryHero;
