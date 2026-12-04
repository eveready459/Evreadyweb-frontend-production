"use client";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { motion } from 'framer-motion';

const ProductSubCategoriesDetails = ({ batteryTypes }: { batteryTypes: any }) => {
  const { title, subtitle, description, types } = batteryTypes || {};
  return (
    <section className="w-full bg-white py-10 px-12 max-lg:px-5 max-md:px-3 relative">
      <div className="text-center mb-8">
        {title &&
          <motion.h2
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[#676767] text-[50px] max-xl:text-[46px] max-lg:text-[34px] max-md:text-[26px] italic leading-none font-normal uppercase">
            {title}
          </motion.h2>
        }
        {
          subtitle &&
          <motion.h2
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[#EE1C25] text-[50px] max-xl:text-[46px] max-lg:text-[34px] max-md:text-[26px] italic leading-none font-normal uppercase">
            {subtitle}
          </motion.h2>
        }
        {
          description &&
          <motion.p
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[#484848] text-[18px] max-lg:text-[16px] max-md:text-[14px] font-normal leading-[165%] text-center px-28 pt-2 tracking-[0] mb-10 max-lg:px-0 max-md:leading-[1.2]"
          >
            {description}
          </motion.p>
        }
      </div>

      <div className="flex gap-4 flex-wrap">
        {types?.map((battery: any, idx: number) => (
          <div
            key={battery?.id || idx}
            className="w-[calc(50%-0.5rem)] max-lg:w-full min-h-[350px] max-lg:min-h-auto bg-black bg-[url('/images/bgblack.png')] bg-no-repeat bg-cover bg-center flex"
          >
            <div className="flex flex-wrap items-center gap-5 max-md:gap-2 group p-[30px] max-md:px-5 w-full">
              <div className="w-3/5">
                <div className="">
                  {battery?.durationIcon?.url &&
                    <Image
                      src={battery?.durationIcon?.url}
                      alt={battery?.durationIcon?.alt}
                      height={100}
                      width={100}
                      priority
                      className="max-md:max-w-[80px]"

                    />
                  }
                </div>

                <div className="mt-3">
                  <p className="text-white">
                    {battery?.name &&
                      <span className="text-[22px] max-xl:text-[20px] max-lg:text-[16px] max-md:text-[14px] font-bold top-8 leading-0 max-md:inline-block max-md:leading-[16px]">
                        {battery?.name}
                      </span>
                    }
                    <br />
                    {
                      battery?.description &&
                      <span className="text-[18px] max-lg:text-[16px] max-md:text-[12px] max-sm:text-[11px] font-normal mt-3 max-md:mt-0 block line-clamp-2 leading-snug min-h-[45px]">
                        {battery?.description}
                      </span>
                    }
                  </p>
                </div>

                <div className="flex w-full mt-6 gap-10 max-md:gap-3">
                  {
                    battery.features.map((feature: any, fIdx: number) => (
                      <div key={fIdx}>
                        {
                          feature?.icon?.url &&
                          <Image height={32} width={32} priority src={feature.icon?.url} alt={feature.icon?.alt} />
                        }
                        <p className="text-sm max-md:text-[12px] max-sm:text-[11px] font-bold text-white pt-2">
                          {feature.text}
                        </p>
                      </div>
                    ))
                  }
                </div>

                <div className="pt-8 max-md:pt-5">
                  <Link target={"_self"} href={battery?.url}>
                    <button
                      type="button"
                      className={`h-[56px] max-xl:h-[50px] w-[186px] max-xl:w-[170px] text-center justify-center items-center leading-[38px] btn_red max-md:leading-[1] max-md:!px-[10px] max-md:!py-[13px] max-md:w-[100px] max-md:!text-[12px] max-md:h-[42.4px] bg-[#EE1C25] hover:bg-black cursor-pointer`}
                    >
                      {battery?.button}
                    </button>
                  </Link>
                </div>
              </div>

              <div className="flex-1">
                {battery?.image?.url &&
                  <Image
                    height={250}
                    width={250}
                    priority
                    src={battery?.image?.url}
                    alt={battery?.image?.alt}
                    className="w-full transform transition-transform duration-500 group-hover:scale-115"
                  />
                }
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductSubCategoriesDetails;
