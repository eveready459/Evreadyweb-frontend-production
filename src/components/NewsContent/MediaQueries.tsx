"use client";
import React from "react";
import { motion } from "framer-motion";

export default function MediaQueries({mediaQueries}:any) {
  return (
    <motion.section
      className="w-full bg-white pt-16 pb-8 px-6 text-center"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true, amount: 0.3 }} // animates only once when 30% is visible
    >
      {/* Heading */}
      <motion.h2
        className="text-[50px] max-xl:text-[44px] max-lg:text-[38px] max-md:text-[32px] max-sm:text-[26px] text-[#EE1C25] font-light leading-[100%] tracking-[-3%] italic mb-6"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
        viewport={{ once: true }}
      >
        {mediaQueries?.heading}
      </motion.h2>

      {/* Name */}
      <motion.h3
        className="text-[30px] max-xl:text-[26px] max-sm:text-[20px] text-black font-bold leading-[100%] tracking-[-3%] mb-2"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
        viewport={{ once: true }}
      >
        {mediaQueries?.queryName}
      </motion.h3>

      {/* Role */}
      <motion.p
        className="text-[20px] max-xl:text-[18px] max-sm:text-[16px] text-black font-normal leading-[100%] tracking-[-3%] mb-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: true }}
      >
        {mediaQueries?.queryDesignation}
      </motion.p>

      {/* Contact Info */}
      <motion.div
        className="flex flex-col md:flex-row gap-2 md:gap-6 justify-center items-center text-[20px] max-xl:text-[18px] text-black font-normal leading-[168%] tracking-[-2%]"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
        viewport={{ once: true }}
      >
        <p className="flex gap-1">
          <span className="font-bold italic">Contact No.:</span>
          <span>{mediaQueries?.queryContactNo}</span>
        </p>
        <p className="flex gap-1">
          <span className="font-bold italic">Email:</span>
          <a
            href={"mailto:"+mediaQueries?.queryEmail}
            className="text-black hover:text-[#EE1C25] transition"
          >
            {mediaQueries?.queryEmail}
          </a>
        </p>
      </motion.div>
    </motion.section>
  );
}
