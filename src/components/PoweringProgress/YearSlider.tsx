"use client";

import Image from "next/image";
import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LexicalViewer from "@/components/common/LexicalViewer";
const CustomPrev = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] absolute top-1/2 left-2 border border-white flex items-center justify-center text-white cursor-pointer max-lg:right-auto max-lg:left-[calc(50%-49px)] max-lg:-translate-x-[50%] z-20 max-lg:top-auto max-lg:-bottom-10 max-md:-bottom-20 max-md:top-auto max-md:left-[calc(55%-49px)]"
  >
    <Image src={"/images/arrow_left_white.svg"} alt="arrow_left" width={6} height={6} priority />
  </button>
);

const CustomNext = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] absolute top-1/2 right-2 border border-white flex items-center justify-center text-white cursor-pointer max-lg:right-[calc(50%-49px)] max-lg:-translate-x-[50%] z-20 max-lg:top-auto max-lg:-bottom-10 max-md:-bottom-20 max-md:top-auto max-md:right-[calc(45%-49px)]"
  >
    <Image src={"/images/arrow_right_white.svg"} alt="arrow_right" width={6} height={6} priority />
  </button>
);

export default function YearSlider({ data }: any) {
  const dotsRef = useRef<HTMLUListElement | null>(null);

  const settings = {
    dots: true,
    infinite: false,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    nextArrow: <CustomNext />,
    prevArrow: <CustomPrev />,
    customPaging: (i: number) => (
      <div className="text-[16px] max-2xl:text-[14px] cursor-pointer px-2">{data?.list?.[i].year}</div>
    ),
    dotsClass:
      "slick-dots custom-dots !flex gap-3 mt-6 text-white justify-start overflow-x-auto !px-3 hide-scrollbar",
    appendDots: (dots: React.ReactNode) => (
      <ul ref={dotsRef} className="flex gap-3 overflow-x-auto hide-scrollbar">
        {dots}
      </ul>
    ),
    afterChange: () => {
      if (!dotsRef.current) return;

      const activeDot = dotsRef.current.querySelector(".slick-active") as HTMLLIElement;
      if (activeDot) {
        const parent = dotsRef.current;
        const left = activeDot.offsetLeft - parent.clientWidth / 2 + activeDot.clientWidth / 2;
        parent.scrollTo({ left, behavior: "smooth" });
      }
    },
  };

  return (
    <section className="relative w-full overflow-hidden min-h-[620px]">
      {data?.bgDesktopImage?.url && (
        <Image src={data?.bgDesktopImage?.url} alt={data?.bgDesktopImage?.alt} fill className="object-cover" priority quality={100} />
      )}
      {data?.bgMobileImage?.url && (
        <Image src={data?.bgMobileImage?.url} alt={data?.bgMobileImage?.alt} fill className="object-cover" priority quality={100} />
      )}

      <div className="relative w-full mx-auto h-full pt-20 pb-10 max-lg:pt-15 max-md:pt-10 timelineSlider">
        <Slider {...settings}>
          {data?.list.map((item: any, idx: number) => (
            <div key={idx} className="relative">
              <div className="max-w-[700px] max-2xl:max-w-[600px] mx-auto text-center relative z-10 min-h-[250px] max-lg:min-h-[210px] max-sm:min-h-[160px] max-md:px-2">
                <h2 className="font-extrabold italic text-[120px] max-lg:text-[100px] max-sm:text-[60px] leading-[0.94] tracking-[-0.04em] uppercase text-[#303030] custom_strock">
                  {item.title}
                </h2>
                <div className="font-normal text-[25px] max-xl:text-[22px] max-lg:text-[20px] max-sm:text-[16px] leading-[124%] tracking-[-0.04em] text-white">
                  <LexicalViewer value={item?.desc} />
                </div>
              </div>

              {item?.DesktopImage?.url && (
                <Image
                  src={item?.DesktopImage?.url}
                  alt={item?.DesktopImage?.alt}
                  width={1000}
                  height={1000}
                  className="object-cover powering-progress-slide"
                  priority
                  quality={100}
                />
              )}
              {item?.MobileImage?.url && (
                <Image
                  src={item?.MobileImage?.url}
                  alt={item?.MobileImage?.alt}
                  width={1000}
                  height={1000}
                  className="object-cover powering-progress-slide"
                  priority
                  quality={100}
                />
              )}
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
