"use client";
import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

export default function CentralLaboratory({ data }: any) {
  const sliderRef = useRef<Slider>(null);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0); // track active slide

  const labImages = [
    {
      src: "/images/laboratory_slide_01.jpg",
      alt: "Atomic Absorption Spectrophotometer",
      caption: "Atomic Absorption Spectrophotometer",
    },
    {
      src: "/images/laboratory_slide_02.png",
      alt: "Flame Photometer",
      caption: "Flame Photometer",
    },
    {
      src: "/images/laboratory_slide_03.png",
      alt: "Electrode Breaking Strength",
      caption: "Electrode Breaking Strength",
    },
    {
      src: "/images/laboratory_slide_01.jpg",
      alt: "Atomic Absorption Spectrophotometer",
      caption: "Atomic Absorption Spectrophotometer",
    },
  ];

  const updateDotClasses = () => {
    const dots = document.querySelectorAll(".slick-dots li");
    dots.forEach((dot, index) => {
      if (dot.classList.contains("slick-active")) {
        if (isAutoplay) dot.classList.add("active-autoplay-dot");
        else dot.classList.remove("active-autoplay-dot");
      }
    });
  };

  useEffect(() => {
    updateDotClasses();
  }, [isAutoplay, activeIndex]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    arrows: false,
    slidesToShow: 2,
    centerMode: true,
    centerPadding: "150px",
    slidesToScroll: 1,
    autoplay: isAutoplay,
    autoplaySpeed: 3000,
    beforeChange: (current: number, next: number) => setActiveIndex(next),
    responsive: [
            { breakpoint: 1199, settings: { slidesToShow: 3, centerPadding: "0px" } },
            { breakpoint: 1024, settings: { slidesToShow: 2, centerPadding: "0px" } },
            { breakpoint: 767, settings: { slidesToShow: 1, centerPadding: "0px" } },
            { breakpoint: 575, settings: { slidesToShow: 1, centerPadding: "0px" } },
        ],
    appendDots: (dots: React.ReactNode) => (
      <div className="mt-6 flex justify-center items-center gap-4">
        {/* Play/Pause Button */}
        <button
          className="p-0 cursor-pointer max-sm:flex-1"
          onClick={() => {
            if (!isAutoplay) sliderRef.current?.slickPlay();
            else sliderRef.current?.slickPause();
            setIsAutoplay(!isAutoplay);
          }}
        >
          <Image
            src={isAutoplay ? "/images/slider_pause.svg" : "/images/slider_play.svg"}
            alt={isAutoplay ? "Pause" : "Play"}
            width={44}
            height={44}
          />
        </button>

        {/* Dots */}
        <ul className="flex justify-center h-9 rounded-full items-center bg-[#7A7A7A] px-3 py-2 max-sm:overflow-auto max-sm:justify-start max-lg:w-[85%] max-sm:w-[85%] hide-scrollbar">
          {dots}
        </ul>
      </div>
    ),
    customPaging: (i: number) => (
      <div
        className={`w-[11px] h-[11px] max-sm:w-[9px] max-sm:h-[9px] rounded-full transition ${activeIndex === i && isAutoplay ? "bg-[#EE1C25] active-autoplay" : "bg-white"
          }`}
      />
    ),
  };

  return (
    <section className="w-full bg-black pt-16 pb-26 pl-35 max-2xl:pl-[55px]  max-lg:pr-[55px] max-sm:px-[20px] flex justify-center overflow-hidden">
      <div className="w-full max-w-[1400px]">
        {/* Top Section */}
        <div className="flex flex-row flex-wrap mb-12">
          <div className="flex flex-col w-full max-xl:w-full max-lg:w-full max-lg:text-center">
            <motion.h2
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-[70px] max-2xl:text-[60px] max-xl:text-[50px] max-sm:text-[28px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5"
            >
              {data?.headingOne}
            </motion.h2>
            <motion.h3
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-[40px] max-2xl:text-[35px] max-sm:text-[22px] font-light uppercase italic leading-[94%] tracking-[-4%] text-white"
            >
              {data?.headingTwo}
            </motion.h3>
          </div>

          <div className="w-full max-lg:w-full mt-6 max-sm:mt-2.5">
            <motion.p
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
              className="flex flex-col space-y-4 text-[20px] max-sm:text-[16px] font-normal leading-[124%] tracking-[-4%] text-white mb-5 max-lg:text-center"
            >
              {data?.description}
            </motion.p>
          </div>
        </div>

        {/* Slider */}
        <div className="slider-wrapper">
          <Slider ref={sliderRef} {...settings}>
            {data?.points?.map((item: any, index: number) => (
              <div key={index} className="px-3 max-xl:px-2 max-sm:px-0">
                <div className="relative group overflow-hidden">
                  {
                    item?.image?.url &&
                    <Image
                      src={item.image?.url}
                      alt={item.image?.alt}
                      width={500}
                      height={393}
                      className="w-full h-[300px] max-sm:h-[230px] object-cover"
                      quality={100}
                    />
                  }
                  <p className="bg-black bg-opacity-70 text-white font-light text-[20px] max-lg:text-[15px] max-sm:text-[14px] max-sm:pl-0 px-2 py-3">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>

      {/* Slick Dots Styling */}
      <style jsx global>{`
        .slick-slider {
          width: 100%;
        }
        .slick-list {
          overflow: hidden;
        }
        .slick-track {
          display: flex !important;
          gap: 10px;
        }
        .slick-slide {
          height: auto !important;
        }
          .slick-dots { display: flex; justify-content: center; align-items: center; gap:10px; bottom: -50px !important; }
        .slick-dots li {
          margin: 0 1px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
          
        .slick-dots li button {
          padding: 0;
          width: 100%;
          height: 100%;
        }
        .slick-dots li button:before {
          content: none !important;
        }
        .active-autoplay-dot{
        width:96px !important;
        transition: all 0.3s ease;
        }
        .active-autoplay {
          width:96px !important;
          transition: all 0.3s ease;
        }
      `}</style>
    </section>
  );
}
