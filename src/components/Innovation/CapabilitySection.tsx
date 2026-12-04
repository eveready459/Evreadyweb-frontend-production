"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export default function CapabilitySection({ data }: any) {
  return (
    <section id="research" className="bg-[#D7D7D7] pt-18 pb-34 max-lg:pb-15 px-35 max-2xl:px-20 max-xl:px-10 max-md:px-3 w-full overflow-hidden">
      <div className="w-full flex flex-row gap-12 items-start max-lg:flex-wrap">
        {/* Left Image Section */}
        <div className="relative flex flex-col items-center">
          {/* Main Image - Left to Right Animation */}
          <motion.div
            initial={{ opacity: 0, x: -150 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            viewport={{ once: true, amount: 0.3 }}
            className="w-[363px] max-sm:w-[230px] h-[586px] max-sm:h-[350px] overflow-hidden shadow-md mb-6 relative"
          >
            {
              data?.leftImage?.url &&
              <Image
                src={data?.leftImage?.url}
                alt={data?.leftImage?.alt}
                fill
                className="object-cover w-full h-full"
                quality={100}
              />
            }
          </motion.div>

          {/* Bottom Right Overlay Logo - Bottom to Top Animation */}
          <motion.div
            className="absolute -right-50 max-md:-right-40 max-sm:-right-26 -bottom-15 w-[360px] h-[360px] max-md:w-[200px]  max-md:h-[200px] rounded-full overflow-hidden shadow-lg"
            initial={{ scale: 0, rotate: -180 }}
            whileInView={{ scale: 1, rotate: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
          >
            {
              data?.rightImage?.url &&
              <Image
                src={data?.rightImage?.url}
                alt={data?.rightImage?.alt}
                fill
                className="object-cover w-full h-full"
                quality={100}
              />
            }
          </motion.div>
        </div>

        {/* Right Content Section */}
        <div className="mt-10 max-lg:mt-14">
          {/* h3 */}
          <motion.h1
            className="text-[70px] max-2xl:text-[60px] max-xl:text-[43px] max-sm:text-[26px] max-2xl:mb-[10px] font-light uppercase italic leading-[94%] tracking-[-4%] text-[#070707] mb-2 max-md:text-[40px]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
            viewport={{ once: true }}
          >
            {data?.headingOne} <span className="a font-extrabold text-[#EE1C25]">{data?.headingTwo}</span>
          </motion.h1>

          {/* h2 */}
          {/* <motion.h2
            className="text-[70px] max-2xl:text-[60px] max-xl:text-[43px] max-2xl:mb-[30px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5 max-md:text-[40px]"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: true }}
          >
            {data?.headingTwo}
          </motion.h2> */}

          {
            data?.descriptionPoints?.map((item: any, idx: number) => (
              <motion.p
                className="text-[20px] max-xl:text-[18px] max-md:text-[16px] text-[#4B4B4B] font-normal leading-[124%] tracking-[-4%] mb-6 max-md:mb-3 pl-39 max-lg:pl-0"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: "easeOut", delay: 0.5 }}
                viewport={{ once: true }}
                key={idx}
              >
                {item?.points}
              </motion.p>
            ))
          }
        </div>
      </div>
    </section>
  );
}
