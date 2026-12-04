"use client";
import Slider from "react-slick";
import Image from "next/image";
import { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

const CustomPrev = ({ onClick, setDirection }: any) => (
  <button
    onClick={() => {
      setDirection("prev");
      onClick();
    }}
    className="w-[49px] h-[49px] max-sm:w-[36px] max-sm:h-[36px] absolute top-1/2 max-md:top-[40%] max-md:-translate-x-[40%] left-[20px] max-md:left-[40px] rounded-full border border-white flex items-center justify-center text-white cursor-pointer z-20"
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

const CustomNext = ({ onClick, setDirection }: any) => (
  <button
    onClick={() => {
      setDirection("next");
      onClick();
    }}
    className="w-[49px] h-[49px] max-sm:w-[36px] max-sm:h-[36px] absolute top-1/2 max-md:top-[40%] max-md:-translate-x-[40%] right-[20px] max-md:right-0 rounded-full border border-white flex items-center justify-center text-white cursor-pointer z-20"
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

export default function LegacyPower({ legacy }: { legacy: { heading: string, legacyCards: { description: string, image: { url: string, alt: string } }[] } }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<"next" | "prev">("next");
  const CustomNextArrow = <CustomNext setDirection={setDirection} />;
  const CustomPrevArrow = <CustomPrev setDirection={setDirection} />;
  const thumbSettings = {
    slidesToShow: 3,
    swipeToSlide: true,
    focusOnSelect: true,
    autoplay: false,
    infinite: true,
    centerMode: true,
    centerPadding: '0px',
    nextArrow: CustomNextArrow,
    prevArrow: CustomPrevArrow,
    beforeChange: (current: number, next: number) => setActiveIndex(next),
    responsive: [
      {
        breakpoint: 1536, // covers 1024 – 1535 px as well
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 1023,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 639,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <div className="w-full mx-auto py-20 max-md:pb-10 overflow-hidden relative bg-black">
      {/* Heading + Text */}
      <div className="w-full text-center mb-8">
        <motion.h2
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[70px] max-2xl:text-[60px] max-xl:text-[46px] max-lg:text-[34px] max-md:text-[26px] italic font-normal leading-[91%] tracking-[-1%] uppercase mb-0 text-[#EE1C25]"
        >
          {legacy?.heading}
        </motion.h2>
      </div>

      {/* Slider */}
      <Slider {...thumbSettings} className="legacy_slider_section">
        {legacy?.legacyCards.map((slide: { description: string, image: { url: string, alt: string } }, i: number) => (
          <div key={i} className="h-full">
            <div className="flex items-end justify-center h-full px-3 transition-all duration-500">
              <Image
                src={slide.image.url}
                alt={slide.image.alt}
                width={641}
                height={494}
                className={`object-cover w-full transition-all duration-500 ${activeIndex === i ? "opacity-100" : "opacity-40"
                  }`}
                quality={100}
              />
            </div>
          </div>
        ))}
      </Slider>
      <div className="w-full max-w-[1000px] mx-auto mt-8 max-lg:px-5">
        <motion.p
          key={activeIndex}
          initial={{
            opacity: 0,
            x: direction === "next" ? 80 : -80, // 👈 Animate from button side
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          exit={{
            opacity: 0,
            x: direction === "next" ? -80 : 80, // 👈 Exit opposite side
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="font-normal not-italic text-[18px] max-md:text-[14px] leading-[125%] tracking-[-0.03em] text-white text-center"
        >
          {legacy?.legacyCards[activeIndex]?.description}
        </motion.p>


      </div>
    </div>
  );
}
