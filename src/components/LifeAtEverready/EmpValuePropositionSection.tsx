'use client';
import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import { motion } from 'framer-motion';
import CardSlider from "../common/CardSlider";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const EmpValuePropositionSection = ({data}:any) => {
  const sliderRef = React.useRef<any>(null);

  const settings = {
    centerMode: false,
    dots: false,
    arrows: false,
    infinite: data?.values.length > 3,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: false,
    responsive: [
      { breakpoint: 1280, settings: { slidesToShow: 3 } },
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 2 } },
      { breakpoint: 575, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section id="" className="mb-10 mt-72 max-xl:mt-56 max-lg:mt-10 max-sm:mt-5 px-2 max-md:pb-10">
      <div className="relative w-full pb-10 pl-8 max-lg:pl-5 max-md:pl-4 max-sm:pl-0 bg-white max-xl:pt-10">
        <div className="flex items-center justify-between mb-8 max-md:flex-col max-md:items-start max-md:gap-4">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
            viewport={{ once: false, amount: 0.3 }}
            className="text-[50px] max-xl:text-[42px] max-lg:text-[34px]  font-normal italic leading-[105%] tracking-[-1%] text-[#EE1C25] uppercase"
          >
            {data?.sectionHeading}
          </motion.h2>

          <div className="flex max-md:self-end pr-10 max-xl:pr-3 max-md:absolute max-md:bottom-[-30px] max-md:left-1/2 max-md:-translate-x-1/2 max-md:pr-0">
            <button
              onClick={() => sliderRef.current?.slickPrev()}
              className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer"
            >
              <Image src="/images/arrow_left.svg" alt="prev" width={6} height={6} />
            </button>
            <button
              onClick={() => sliderRef.current?.slickNext()}
              className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer"
            >
              <Image src="/images/arrow_right.svg" alt="next" width={6} height={6} />
            </button>
          </div>
        </div>

        <div className="w-full">
          <Slider ref={sliderRef} {...settings}>
            {data?.values.map((slide:any, idx:number) => (
              <div key={idx} className="px-2">
                <CardSlider
                  imageSrc={slide?.icon?.url}
                  imageAlt={slide?.icon?.alt}
                  title={slide.title}
                  description={slide.description}
                />
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default EmpValuePropositionSection;
