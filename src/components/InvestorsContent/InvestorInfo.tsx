"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

export default function InvestorInfo({ data }: any) {

  return (
    <div className="bg-black text-white px-[70px] max-xl:px-[20px] overflow-hidden pt-20 max-md:pt-10">
      <div className="relative z-10">
        <motion.h2
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[54px] max-xl:text-[46px] max-lg:text-[34px] text-white uppercase leading-[105%] tracking-[-1%] font-light italic"
        >
          {data?.heading}
        </motion.h2>
      </div>
      <div className="flex max-lg:flex-wrap gap-8 items-center mt-10 relative">
        <div className="w-1/2 max-lg:w-full relative flex flex-wrap gap-[10px] flex-col z-10 max-lg:pt-[260px]">
          {
            data?.points.map((val: any, index: number) => (
              <motion.div
                key={`${index}-${val?.heading}`}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
                className="border border-[#656565] bg-[#FFFFFF1A] shadow-[0px_0px_127.6px_0px_#00000063] p-5 w-full flex flex-wrap gap-[10px] flex-col">
                <Link href={val?.headingLinkPath} target="_self" className="text-white font-semibold text-[26px] max-lg:text-[22px] max-md:text-[18px] leading-[100%] tracking-[0] capitalize hover:underline hover:text-[#EE1C25]">
                  {val?.heading}
                </Link>
                {
                  val?.subPoints.length !== 0 &&
                  <ul className="space-y-2">
                    {
                      val?.subPoints.map((value: any, index: number) => (
                        <li key={`${index}-${value?.heading}-${value?.url}`}>
                          <Link
                            href={value?.url}
                            target="_self"
                            className="font-normal text-[20px] max-lg:text-[16px] max-md:text-[14px] leading-[100%] tracking-[0] transition duration-300 hover:text-[#EE1C25] hover:underline"
                          >
                            {value?.heading}
                          </Link>
                        </li>
                      ))
                    }
                  </ul>
                }
              </motion.div>
            ))
          }
        </div>

        <div className="w-1/2 max-lg:w-full">
          {
            data?.infoBgImage?.url &&
            <Image
              src={data?.infoBgImage?.url}
              alt={data?.infoBgImage?.alt}
              width={800}
              height={600}
              quality={100}
              className="object-cover absolute top-1/2 -translate-y-1/2 max-xl:right-0 max-lg:right-auto max-xl:max-w-[500px] max-lg:top-30 max-lg:left-1/2 max-lg:-translate-x-1/2 max-lg:max-w-[400px]"
            />
          }
        </div>
      </div>
    </div>
  );
}
