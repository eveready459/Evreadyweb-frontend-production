"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import Breadcrumbs from "../common/Breadcrumbs";

export default function HeroInnovation({ data }: any) {
  return (
    <motion.div
      className="relative w-full"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Breadcrumbs Animation */}
      <motion.div
        className="absolute top-0 left-0 z-20 px-13 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]"
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: true }}
      >
        <Breadcrumbs />
      </motion.div>

      {/* Hero Image Animation */}
      <motion.div
        className="relative w-full h-[510px] max-md:h-[468px] bg-black overflow-hidden"
        initial={{ opacity: 0, scale: 1.05 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        viewport={{ once: true }}
      >
        {/* Desktop Image */}
        {
          data?.desktop?.url &&
          <Image
            src={data?.desktop?.url}
            alt={data?.desktop?.alt}
            fill
            className="object-cover max-md:hidden block"
            quality={100}
          />

        }
        {/* Mobile Image */}
        {
          data?.mobile?.url &&
        <Image
        src={data?.mobile?.url}
        alt={data?.mobile?.url}
        fill
        className="object-cover max-md:block hidden"
        quality={100}
        />
      }
      </motion.div>
    </motion.div>
  );
}
