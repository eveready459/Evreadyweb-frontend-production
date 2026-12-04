"use client";

import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const Slider = dynamic(() => import("react-slick"), { ssr: false });
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import LexicalViewer from "@/components/common/LexicalViewer";
export default function AwardsSection({ data }: any) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: false,
  };

  const imageMotionLeft = {
    hidden: { x: -100, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 1 } },
  };

  const imageMotionRight = {
    hidden: { x: 100, opacity: 0 },
    visible: { x: 0, opacity: 1, transition: { duration: 1 } },
  };

  return (
    <div className="py-16 bg-white max-lg:px-[20px] overflow-hidden">
      <div className="w-full mx-auto text-center">
        <h2 className="text-[56px] max-xl:text-[46px] max-lg:text-[36px] max-sm:text-[32px] text-[#EE1C25] font-light leading-[100%] tracking-[-3%] italic uppercase mb-6">
          {data?.headingOne}<br />
          {data?.headingTwo}
        </h2>
        <div className="w-full flex mx-auto items-center justify-center">
          <motion.div
            variants={imageMotionLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Image
              src="/images/award_left.png"
              alt=""
              width={106}
              height={278}
              className="object-cover"
              priority
              quality={100}
            />
          </motion.div>

          <div className="max-w-[600px] max-md:max-w-[500px] max-sm:max-w-full mx-4">
            <Slider {...settings}>
              {data?.points.map((slide: any, index: number) => (
                <div key={index} className="flex flex-col items-center">
                  <div className="flex items-center justify-center mb-4">
                    <div className="flex flex-col">
                      <p className="text-[20px] max-sm:text-[16px] text-[#000] font-bold leading-[165%] tracking-[0%] text-center mb-2">
                        {slide.heading}
                      </p>
                      <div className="max-w-[570px] max-sm:max-w-full max-sm:text-[15px] text-[16px] text-[#000] font-normal leading-[165%] tracking-[0%]">
                        <LexicalViewer value={slide?.description} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          <motion.div
            variants={imageMotionRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <Image
              src="/images/award_right.png"
              alt=""
              width={106}
              height={278}
              className="object-cover"
              priority
              quality={100}
            />
          </motion.div>
        </div>
      </div>

      {/* Tailwind-styled Slick Dots */}
      <style jsx global>{`
        .slick-dots {
          bottom: -24px;
          display: flex !important;
          gap: 8px;
          justify-content: center;
        }

        .slick-dots li button:before {
          content: '';
        }

        .slick-dots li button {
          width: 26px;
          height: 6px;
          padding: 0px !important;
          background-color: rgba(217, 217, 217, 1);
          transition: all 0.3s;
        }

        .slick-dots li.slick-active button {
          background-color: rgba(238, 28, 37, 1);
        }
      `}</style>
    </div>
  );
}
