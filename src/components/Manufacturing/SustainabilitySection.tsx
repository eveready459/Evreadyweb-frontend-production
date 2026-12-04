"use client";
import { motion } from "framer-motion";

export default function SustainabilitySection({data}:any) {
  return (
    <section className="w-full bg-[#F8F8F8] py-12 px-13 max-lg:px-[20px] overflow-hidden">
      <div className="w-full flex gap-13 max-md:gap-2 items-center flex-wrap md:flex-nowrap">
        {/* Animated Heading */}
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-[54px] max-xl:text-[44px] max-lg:text-[34px] max-sm:text-[30px] text-[#EE1C25] font-extrabold leading-[94%] tracking-[-4%] italic uppercase"
        >
          {data?.heading}
        </motion.h2>

        {/* Animated Paragraph */}
        <motion.p
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: true }}
          className="text-[20px] max-xl:text-[18px] max-lg:text-[16px] text-[#000] font-normal leading-[124%] tracking-[-4%]"
        >
          {data?.description}
        </motion.p>
      </div>
    </section>
  );
}
