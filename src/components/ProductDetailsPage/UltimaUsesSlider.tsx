"use client";
import Slider from "react-slick";
import Image from "next/image";
import { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LexicalViewer from "@/components/common/LexicalViewer";import { motion } from 'framer-motion';

const CustomPrev = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] absolute bottom-[80px] left-[calc(50%-49px)] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-lg:right-auto max-lg:left-[calc(50%-49px)] max-lg:-translate-x-[50%] z-20 max-lg:-bottom-10 max-md:-bottom-20 max-md:top-auto max-md:left-[calc(55%-49px)]"
  >
    <Image
      src={"/images/arrow_left.svg"}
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
    className="w-[49px] h-[49px] absolute bottom-[80px] right-[calc(50%-49px)] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-lg:right-[calc(50%-49px)] max-lg:-translate-x-[50%] z-20 max-lg:-bottom-10 max-md:-bottom-20 max-md:top-auto max-md:right-[calc(45%-49px)]"
  >
    <Image
      src={"/images/arrow_right.svg"}
      alt="arrow_right"
      width={6}
      height={6}
      priority
    />
  </button>
);

export default function UltimaUsesSlider({
  batteryUsages,
}: {
  batteryUsages: any;
}) {

  const [activeIndex, setActiveIndex] = useState(0);

  const thumbSettings = {
    slidesToShow: 5,
    swipeToSlide: true,
    focusOnSelect: true,
    variableWidth: false,
    autoplay: false,
    infinite: true,
    centerMode: true,
    nextArrow: <CustomNext />,
    prevArrow: <CustomPrev />,
    onInit: () => {
      const length = batteryUsages?.items.length || 1;
      setActiveIndex((0 - 1 + length) % length);
    },
    beforeChange: (_: number, next: number) => {
      const length = batteryUsages?.items.length || 1;
      const newIndex = (next - 1 + length) % length;
      setActiveIndex(newIndex);
    },
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1023, settings: { slidesToShow: 3, variableWidth: false, centerMode: true } },
      { breakpoint: 767, settings: { slidesToShow: 2, variableWidth: false, centerMode: true } },
    ],
  };

  return (
    <div className="w-full mx-auto pt-40 max-lg:pt-20 pb-14 max-md:pb-25 overflow-hidden ultima_uses_slider relative before:content-[''] before:bg-black before:inline-block before:absolute before:top-0 before:left-0 before:right-0 before:w-full before:h-1/2 max-lg:before:h-[62%] max-md:before:h-[65%]">
      <div className="absolute right-0 top-[85px] max-w-[55%] ml-auto pr-[100px] max-xl:pr-[50px] max-lg:relative max-lg:max-w-full max-lg:top-0 max-lg:px-5 max-lg:text-center max-md:mb-10">
        <motion.h2 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-[50px] max-xl:text-[46px] max-lg:text-[34px] max-md:text-[26px] italic font-normal leading-[91%] tracking-[-1%] uppercase mb-0 text-[#EE1C25] max-lg:mb-5">
          <LexicalViewer value={batteryUsages?.heading} />
        </motion.h2>
        <motion.p 
        initial={{ opacity: 0, x: 100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-[#DFDFDF] text-[18px] max-xl:text-[16px] max-md:text-[14px] leading-[168%] max-md:leading-[148%] tracking-[-0.02em]">
          {batteryUsages?.description || "From grooming to gaming..."}
        </motion.p>
      </div>
      <Slider {...thumbSettings} className="alkaline-going-slider">
        {batteryUsages?.items.map((slide: any, i: number) => (
          <div key={i} className="px-5 max-xl:px-3 max-md:px-1">
            <div className="flex items-center justify-center h-[550px] max-xl:h-[500px] max-lg:h-[400px] max-md:h-auto">
              <div
                className={`relative transition-all duration-500 ease-in-out ${activeIndex === i
                  ? "w-[320px] max-2xl:w-[280px] max-xl:w-[320px] max-lg:w-full max-md:w-full h-[400px] max-2xl:h-[350px] max-xl:h-[400px] max-lg:h-[280px] max-md:h-[200px] z-10"
                  : "w-[220px] max-2xl:w-[160px] max-xl:w-[220px] max-lg:w-full max-md:w-full h-[220px] max-2xl:h-[160px] max-xl:h-[220px] max-lg:h-[280px] max-md:h-[200px] opacity-100"
                  }`}
              >
                {
                  slide?.image?.url &&
                  <Image
                    src={slide.image?.url}
                    alt={slide.image?.alt}
                    fill
                    className="object-cover"
                    quality={100}
                  />
                }
                <p
                  className={`absolute bottom-6 left-3 text-[26px] max-xl:text-[20px] max-md:text-[12px] font-normal uppercase leading-[89%] tracking-[-3%] italic text-white transition-all duration-500 ease-in-out max-md:opacity-100 ${activeIndex === i
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                    }`}
                >
                  {slide.title}
                </p>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
