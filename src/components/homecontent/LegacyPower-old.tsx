"use client";
import Slider from "react-slick";
import Image from "next/image";
import { useState } from "react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

const CustomPrev = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] absolute top-1/2 left-[20px] rounded-full border border-white flex items-center justify-center text-white cursor-pointer max-lg:right-auto max-lg:left-[calc(50%-49px)] max-lg:-translate-x-[50%] z-20 max-lg:top-auto max-lg:-bottom-15 max-md:-bottom-20 max-md:top-auto max-md:left-[calc(55%-49px)]"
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
    className="w-[49px] h-[49px] absolute top-1/2 right-[20px] rounded-full border border-white flex items-center justify-center text-white cursor-pointer max-lg:right-[calc(50%-49px)] max-lg:-translate-x-[50%] z-20 max-lg:top-auto max-lg:-bottom-15 max-md:-bottom-20 max-md:top-auto max-md:right-[calc(45%-49px)]"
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

const slides = [
  {
    image: { url: "/images/legacy_power_01.png", alt: "Slide 1" },
    label: "OG Power Since Day One",
    discription: "For over a century, Eveready has lit up the moments that matter. From the iconic “Give Me Red” to lighting up millions of homes, we power India boldly, brightly, and responsibly. Generations know us. The future ones will too."
  },
  {
    image: { url: "/images/legacy_power_02.png", alt: "Slide 2" },
    label: "Always Ahead of the Curve",
    discription: "The future is moving fast, and so are we. Eveready is geared up to launch smarter, connected, and more sustainable power solutions. From siren torches and lithium batteries to wireless power banks, our next-gen products are built to keep you ahead, no matter where tomorrow takes you."
  },
  {
    image: { url: "/images/legacy_power_03.png", alt: "Slide 3" },
    label: "Innovation Is Our superpower",
    discription: "From high-performance flashlights to long-lasting batteries and cutting-edge lighting solutions, Eveready designs tech that powers your every move. We blend style, performance, and next-level tech to keep you switched on – whether you are at home, on the road, or chasing your next adventure."
  },
];

export default function LegacyPowerOld() {
  const [activeIndex, setActiveIndex] = useState(0);

  const thumbSettings = {
    slidesToShow: 3,
    swipeToSlide: true,
    focusOnSelect: true,
    variableWidth: false,
    autoplay: false,
    infinite: true,
    centerMode: true,
    nextArrow: <CustomNext />,
    prevArrow: <CustomPrev />,
    onInit: () => {
      const length = slides.length || 1;
      setActiveIndex((0 - 1 + length) % length);
    },
    beforeChange: (_: number, next: number) => {
      const length = slides.length || 1;
      const newIndex = (next - 1 + length) % length;
      setActiveIndex(newIndex);
    },
    responsive: [
      
      {
        breakpoint: 1023,
        settings: { slidesToShow: 3, variableWidth: false, centerMode: true },
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: 1, variableWidth: false, centerMode: true },
      },
    ],
  };

  return (
    <div className="w-full mx-auto pt-30 max-xl:pt-20 pb-14 max-lg:pb-20 max-md:pb-25 overflow-hidden ultima_uses_slider relative bg-black">
      {/* Heading + Text */}
      <div className="max-w-[60%] mb-[-75px] ml-auto pr-[100px] max-xl:pr-[50px] max-lg:relative max-lg:max-w-full max-lg:top-0 max-lg:px-5 max-lg:mb-3">
        <motion.h2
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[70px] max-2xl:text-[60px] max-xl:text-[46px] max-lg:text-[34px] max-md:text-[26px] italic font-normal leading-[91%] tracking-[-1%] uppercase mb-0 text-[#EE1C25]"
        >
          A LEGACY OF POWER.
        </motion.h2>
      </div>

      {/* Slider */}
      <Slider {...thumbSettings} className="legacy_slider">
        {slides.map((slide, i) => (
          <div key={i} className="h-full">
            <div className="flex items-end justify-center h-full max-lg:px-2">
              <div className="flex max-md:gap-5 max-sm:flex-wrap items-end relative transition-all duration-500 ease-in-out w-[220px] max-lg:w-[160px] max-md:w-full h-[560px] max-lg:h-auto active-w">
                <Image
                  src={slide.image.url}
                  alt={slide.image.alt}
                  fill
                  className="object-cover !static !w-full !h-auto"
                  quality={100}
                />
                <div className="absolute max-md:static left-[112%] top-35 opacity-0 invisible w-[600px] max-md:w-[530px] legacy_cont max-lg:top-[-150px] max-md:top-[-55%] max-lg:left-0 max-sm:pb-[20px]">
                  <h3 className="font-medium italic text-[44px] max-xl:text-[36px] max-lg:text-[26px] max-md:text-[22px] leading-[125%] tracking-[-0.03em] text-white transition-all duration-500">
                    {slide.label}
                  </h3>
                  <p className="font-normal not-italic text-[16px] max-md:text-[14px] leading-[125%] tracking-[-0.03em] text-white">
                    {slide.discription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}
