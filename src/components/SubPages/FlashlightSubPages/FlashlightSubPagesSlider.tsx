"use client";
import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import LexicalViewer from "@/components/common/LexicalViewer";
const fadeUp: Variants = {
  initial: { opacity: 0, y: 20, scale: 0.9 },
  hover: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};


export default function FlashlightSubPagesSlider({ data }: any) {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: false,
    centerMode: true,
    centerPadding: "40px",
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 5000,
    responsive: [
      {
        breakpoint: 1280,
        settings: {
          slidesToShow: 2,
          centerPadding: "80px",
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          centerPadding: "50px",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerPadding: "40px",
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };


  return (
    <section className="bg-white w-full">
      <div className="w-full flex flex-row gap-8 py-16 max-md:py-10 items-center max-lg:flex-wrap">
        {/* Left Section */}
        <div className="w-[25%] max-lg:w-full flex flex-col justify-between px-13 max-xl:px-5 max-lg:flex-nowrap max-lg:flex-row">
          <h2 className="text-[#EE1C25] font-normal text-[40px] max-xl:text-[30px] max-md:text-[26px] leading-[100%] tracking-[-3%] italic mb-6 max-lg:mb-0">
            {data?.heading}
          </h2>
          <div className="flex mt-4 max-lg:mt-0">
            <button
              onClick={() => sliderRef.current?.slickPrev()}
              className="w-[49px] h-[49px] border border-[#818181] flex items-center justify-center cursor-pointer"
            >
              <Image
                src={"/images/arrow_left.svg"}
                alt="arrow_left"
                width={6}
                height={6}
                priority
              />
            </button>
            <button
              onClick={() => sliderRef.current?.slickNext()}
              className="w-[49px] h-[49px] border border-[#818181] flex items-center justify-center cursor-pointer"
            >
              <Image
                src={"/images/arrow_right.svg"}
                alt="arrow_right"
                width={6}
                height={6}
                priority
              />
            </button>
          </div>
        </div>

        {/* Right Section (Slider) */}
        <div className="w-[75%] max-lg:w-full pr-10 max-lg:pr-0">
          <Slider {...settings} ref={sliderRef} className="max-md:flex flex-wrap justify-center">
            {data?.points?.map((item: any, index: number) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index > 3 ? 0 : index * 0.3 }}
                viewport={{ once: true, amount: 0.1 }}
                className="px-1 max-md:px-[2px] max-md:py-[2px] max-md:w-1/2"
              >
                <motion.div className="relative group overflow-hidden h-[360px] max-sm:h-[300px]" initial="initial" whileHover="hover">
                  {/* Background Images */}

                  {
                    item?.image?.url &&
                    <Image src={item?.image?.url} alt={item?.image?.alt} fill className="object-cover max-md:hidden" />
                  }

                  <div className="p-8 max-md:p-4">
                    <div className="text-[21px] max-lg:text-[20px] max-md:text-[15px] leading-[100%] tracking-[-2%] text-white  relative z-10 font-bold uppercase align-middle">
                      <LexicalViewer value={item?.heading} />
                    </div>
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute h-full w-full p-4 max-xl:p-4 top-0 z-30 max-lg:hidden opacity-0 group-hover:opacity-100 transition duration-500">
                    <motion.div
                      className="h-full text-white px-4 py-6 max-xl:px-4 max-xl:py-6 max-md:p-0 bg-white/80 backdrop-blur-md"
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="flex flex-col gap-4 h-full">
                        <div className="w-full flex flex-col justify-between h-full">
                          <div>
                            <div className="min-h-[160px]">
                              <motion.div variants={fadeUp} className="text-[21px] max-lg:text-[20px] max-md:text-[15px] leading-[100%] tracking-[-2%]  mb-2 text-[#ee1c25] uppercase align-middle">
                                <LexicalViewer value={item?.heading} />
                              </motion.div>
                              <motion.p variants={fadeUp} className="text-[14px] leading-[18px] font-normal mb-2 text-[#484848] scale-0 group-hover:scale-100">
                                {item.description}
                              </motion.p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
