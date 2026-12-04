"use client";

import Image from "next/image";
import React from "react";
import Slider from "react-slick";
import LexicalViewer from "@/components/common/LexicalViewer";import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from 'framer-motion';

type Content = {
  features: any;
};

export default function HeroStats({ features }: Content) {
  const length = features?.length;
  const settings = {
    dots: false,
    arrows: false,
    infinite: length > 3 ? true : false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1199,
        settings: {
          slidesToShow: 2,
          autoplay: true,
          infinite: length > 2 ? true : false,
        },
      },
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          autoplay: true,
          infinite: length > 1 ? true : false,
        },
      },
    ],
  };
  return (
    <section className="bg-black py-12 px-5 mt-[-1px] home-banner-slider max-md:py-10">
      <Slider {...settings}>
        {features.map((item: any, index: number) => (
          <div key={index} className="px-2">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: index * 0.6 }}
              viewport={{ once: false, amount: 0.3 }}
              className="px-2"
            >
              <div className="flex items-center gap-4 h-[180px] max-2xl:h-[140px] max-lg:h-[130px] max-sm:h-[110px] bg-gradient-to-r from-[#EE1C2540] to-transparent px-6 max-md:px-4 py-5 rounded-md" >
                <div className="w-[60px] h-[60px] flex-shrink-0 max-md:w-[40px] max-md:h-[40px]">
                  {
                    item?.mediaFile?.mediafile?.url &&
                    <Image
                      src={item?.mediaFile?.mediafile?.url}
                      alt={item?.mediaFile?.mediafile?.alt || "icon"}
                      width={60}
                      height={60}
                      priority
                    />
                  }
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className="text-white text-[20px] font-bold italic uppercase leading-snug max-lg:text-[20px] max-md:text-[16px] max-md:leading-[1.1]">
                    {item?.mediaFile?.title}
                  </h3>
                  <div className="text-[#909090] text-[16px] italic font-medium leading-snug max-lg:text-[14px] max-md:leading-[1.1]">
                    <LexicalViewer value={item?.mediaFile?.description} />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
