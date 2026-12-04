"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Breadcrumbs from "../common/Breadcrumbs";

const EvereadyNetworkHero = ({ data }: any) => {
  return (
    <div className="relative w-full">
      {/* Breadcrumbs */}
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>

      <div className="relative w-full h-[698px] max-md:h-[400px] max-sm:h-[350px] bg-black">
        <div className="relative z-20 max-w-[1100px] w-full mx-auto pt-18 text-center">
          {/* Top small heading */}
          <motion.h5
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-[40px] max-md:text-[26px] max-sm:text-[22px] text-[#EE1C25] font-normal leading-[94%] tracking-[-4%] italic uppercase mb-[-10px] max-md:mb-0"
          >
            {data?.headingOne}
          </motion.h5>

          {/* Main POWERING text */}
          <motion.h2
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            className="custom_strock1 text-[#000] text-[150px] max-xl:text-[120px] max-lg:text-[100px] max-md:text-[85px] max-sm:text-[50px] font-extrabold leading-[94%] tracking-[-4%] italic uppercase mb-[-10px] max-md:mb-0"
          >
            {data?.headingTwo}
          </motion.h2>

          {/* Bottom text */}
          <motion.h6
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
            className="text-[70px] max-xl:text-[50px] max-md:text-[30px] text-[#FFF] font-extrabold leading-[94%] tracking-[-4%] italic uppercase"
          >
            {data?.headingThree}
          </motion.h6>
        </div>

        {/* Background Image */}
        {
          data?.backgroundImage?.url &&
          <Image
            src={data?.backgroundImage?.url}
            alt={data?.backgroundImage?.alt}
            fill
            className="object-cover"
            quality={100}
          />
        }
      </div>
    </div>
  );
};

export default EvereadyNetworkHero;
