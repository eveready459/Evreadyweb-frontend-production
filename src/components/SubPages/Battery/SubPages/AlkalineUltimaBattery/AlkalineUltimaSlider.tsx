"use client";
import React, { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import LexicalViewer from "@/components/common/LexicalViewer";import { motion } from 'framer-motion';

const CustomPrev = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] absolute -bottom-[60px] z-10 max-md:top-full left-[calc(50%-49px)] border border-[#818181] flex items-center justify-center text-white cursor-pointer"
  >
    <Image
      src={"/images/arrow_left_white.svg"}
      alt="arrow_left"
      width={6}
      height={6}
      priority
    />
  </button>
);

const CustomNext = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] absolute -bottom-[60px] z-10 max-md:top-full right-[calc(50%-49px)] border border-[#818181] flex items-center justify-center text-white cursor-pointer"
  >
    <Image
      src={"/images/arrow_right_white.svg"}
      alt="arrow_right"
      width={6}
      height={6}
      priority
    />
  </button>
);

export default function AlkalineUltimaSlider({
  batteryFeatures,
}: {
  batteryFeatures: any;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  const features =
    batteryFeatures?.features?.length === 5
      ? [...batteryFeatures.features, ...batteryFeatures.features]
      : batteryFeatures?.features;

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: "0px",
    nextArrow: <CustomNext />,
    prevArrow: <CustomPrev />,
    focusOnSelect: true,
    afterChange: (current: number) =>
      setActiveIndex(current % batteryFeatures?.features?.length),
    responsive: [
      { breakpoint: 1023, settings: { slidesToShow: 3, centerPadding: "0px" } },
    ],
  };

  return (
    <section className="bg-black text-white pt-12 py-20">
      <div className="text-center mb-8 max-md:mb-0 max-lg:px-5">
        <motion.h2
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[50px] max-xl:text-[46px] max-lg:text-[34px] max-md:text-[26px] font-normal leading-[100%] tracking-[-3%] italic text-center text-[#EE1C25] max-w-[740px] mx-auto">
          <LexicalViewer value={batteryFeatures?.heading} />
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#DFDFDF] text-[18px] max-lg:text-[16px] max-md:text-[14px] font-normal leading-[168%] max-md:leading-[168%] tracking-[-2%] text-center max-w-[780px] mx-auto mt-4">
          {batteryFeatures?.description}
        </motion.p>
      </div>
      <div className="w-full py-12 relative">
        <div className="absolute pointer-events-none w-full top-[134px] max-md:top-[120px]">
          <div className="w-full h-[2px] bg-red-600 " />
        </div>

        <div className="w-full px-12 max-xl:px-5 max-md:px-0">
          <Slider {...settings}>
            {features?.map((item: any, idx: number) => {
              const isCenter =
                idx % batteryFeatures?.features?.length === activeIndex;

              return (
                <div
                  key={item.id || idx}
                  className={`py-8 px-3 slick-slide ${isCenter
                    ? "slick-active slick-center slick-current"
                    : "slick-active"
                    }`}
                >
                  <div className="group flex flex-col items-center text-center transform transition-transform duration-500 ">
                    <div className="flex items-center justify-center mb-4">
                      <img
                        src={item.icon?.url}
                        alt={item.icon?.alt || ""}
                        className={`w-[94px] h-[94px] max-md:w-[70px] max-md:h-[70px] transition-transform duration-300 ${isCenter ? "scale-160 max-sm:scale-120" : "group-hover:scale-160"
                          }`}
                      />
                    </div>
                    <h3
                      className={`text-[25px] max-xl:text-[18px] max-md:text-[14px] font-normal leading-[100%] tracking-[-3%] mt-6 uppercase italic min-h-[60px] benchmark_title ${isCenter ? "text-[#EE1C25]" : "text-white"
                        }`}
                    >
                      <LexicalViewer value={item?.title} />
                    </h3>
                    {isCenter && item.description && (
                      <motion.p
                        initial={{ opacity: 0, x: 100 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                        viewport={{ once: false, amount: 0.3 }}
                        className="text-[16px] max-lg:text-[14px] w-[580px] max-md:w-[480px] max-sm:w-[320px] leading-[158%] max-lg:leading-[128%] tracking-[-2%] font-normal text-center text-[#dfdfdf] mt-4 max-md:mt-15 min-h-[120px] max-lg:min-h-[80px]">
                        {item.description}
                      </motion.p>
                    )}
                  </div>
                </div>
              );
            })}
          </Slider>
        </div>
      </div>
    </section>
  );
}
