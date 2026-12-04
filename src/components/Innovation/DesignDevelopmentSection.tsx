"use client";

import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export default function DesignDevelopmentSection({ data }: any) {
  return (
    <section className="w-full bg-black pt-16 pb-20 px-35 max-2xl:px-[55px] max-xl:px-[40px] max-sm:px-5 max-md:pt-20 max-md:flex-col flex justify-between relative overflow-hidden">
      <div className="relative z-10 w-full">
        {/* Headings */}
        <div className="flex flex-col justify-center w-full gap-1 mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center text-[70px] max-xl:text-[60px] max-sm:text-[40px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#ee1c25]
              bg-clip-text [-webkit-background-clip:text] [-moz-background-clip:text]
              [text-shadow:_0_-5px_4px_rgba(255,255,255,0.45),_0_-6px_34px_rgba(238,28,37,1)]"
          >
            {data?.headingOne}
          </motion.h2>

          <motion.h3
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
            className="text-center text-[70px] max-xl:text-[60px] max-sm:text-[35px] font-extrabold uppercase italic leading-[107%] tracking-[-3%] text-[#FFF]
              bg-clip-text [-webkit-background-clip:text] [-moz-background-clip:text]
              [text-shadow:_0_2px_34px_rgba(255,255,255,1),_0_0_12px_rgba(255,255,255,0.8)]"
          >
            {data?.headingTwo}
          </motion.h3>
        </div>

        {/* Content Section */}
        <div className="flex justify-between px-5 max-lg:px-0 max-lg:gap-5 max-md:flex-col max-sm:gap-10">
          {/* Left Side */}
          {
            data?.points.map((item: any, idx: number) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
                className="flex flex-col w-1/2 max-w-[540px] max-md:w-full"
              >
                <h4 className="text-left text-[32px] max-sm:text-[22px] font-extrabold leading-[150%] tracking-[-2%] text-[#FFF] mb-2">
                  {item?.name}
                </h4>
                <h6 className="text-left text-[30px] max-2xl:text-[25px] max-xl:text-[20px] max-sm:text-[18px] font-normal leading-[124%] tracking-[-4%] text-[#FFF] mb-4">
                  {item?.description}
                </h6>
                <p className="text-left text-[20px] max-2xl:text-[18px] max-xl:text-[16px] max-sm:text-[15px] font-normal leading-[124%] tracking-[-4%] text-[#FFF] mb-3">
                  {
                    item?.descriptionTwo
                  }
                </p>
                <p className="text-left text-[20px] max-2xl:text-[18px] max-xl:text-[16px] max-sm:text-[15px] font-normal leading-[124%] tracking-[-4%] text-[#FFF] mb-3">
                  {
                    item?.descriptionThree
                  }
                </p>

                <ul className="text-left text-[20px] max-2xl:text-[18px] max-xl:text-[16px] max-sm:text-[15px] font-normal leading-[124%] tracking-[-4%] text-[#FFF]">
                  {
                    item?.functions.map((id: any, value: number) => (
                      <li key={value} className="mb-1">{id?.functionPoints}</li>
                    ))
                  }
                </ul>
              </motion.div>

            ))
          }
        </div>
      </div>

      {/* Background Image */}
      <div className="max-md:w-full max-md:order-1 max-md:bg-[#000]">
        {
          data?.bgImage?.url &&
          <Image
            src={data?.bgImage?.url}
            alt={data?.bgImage?.alt}
            fill
            className="object-cover"
            priority
            quality={100}
          />
        }
      </div>
    </section>
  );
}
