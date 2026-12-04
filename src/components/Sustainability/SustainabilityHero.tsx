"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "../common/Breadcrumbs";

const SustainabilityHero = ({ data }: any) => {
  return (
    <div className="relative w-full">
      {/* Breadcrumbs */}
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>
      <div className="relative w-full h-[670px] max-xl:h-[600px] max-md:h-[550px] max-sm:h-[520px] bg-black">
        <div className="relative z-20 max-w-[1100] w-full mx-auto pt-45 max-xl:px-13 max-md:pt-25 max-md:px-[20px]">
          <h5 className="text-[66px] max-xl:text-[50px] max-xl:mb-26 max-lg:text-[35px] max-lg:mt-[35px] max-md:text-[45px] max-sm:text-[35px] max-md:text-center max-md:mb-65 max-md:mt-0 text-white font-light leading-[100%] tracking-[-3%] italic uppercase mb-15">{data?.titleOne}<br /> {data?.titleTwo} </h5>
          <h1 className="text-[106px] max-xl:text-[95px] max-lg:text-[78px] max-md:text-[64px] max-sm:text-[35px] max-md:text-center text-[#EE1C25] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-1">{data?.Heading}</h1>
          <p className="text-[14px] text-[#D9D9D9] font-normal leading-[150%] tracking-[-2%] max-md:text-center">{data?.description}</p>
        </div>

        {/* Desktop Image */}
        {
          data?.backgroundImage?.url &&
          <Image
            src={data?.backgroundImage?.url}
            alt={data?.backgroundImage?.alt}
            fill
            className="object-cover max-md:hidden block"
            quality={100}
          />
        }

        {/* Mobile Image */}
        {
          data?.backgroundImageMobile?.url &&
          <Image
            src={data?.backgroundImageMobile?.url}
            alt={data?.backgroundImageMobile?.alt}
            fill
            className="object-cover max-md:block hidden"
            quality={100}
          />
        }
      </div>
    </div>
  );
};

export default SustainabilityHero;
