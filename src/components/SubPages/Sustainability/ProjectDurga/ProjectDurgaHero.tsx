import React from "react";
import Image from "next/image";
import Breadcrumbs from "../../../common/Breadcrumbs";

type HeroSection = {
  data: {
    desktopImage: {
      url: string,
      alt: string
    },
    mobileImage: {
      url: string,
      alt: string
    },
  },
  overview: {
    title: string,
    summary: string
  }
}

const ProjectDurgaHero = ({ data, overview }: HeroSection) => {
  return (
    <section className="relative w-full">
      {/* Breadcrumbs */}
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>
      <div className="relative w-full h-[610px] max-lg:h-[400px] max-md:min-h-[760px] max-sm:min-h-[640px] bg-black">
        {
          data?.desktopImage?.url &&
          <Image
            src={data?.desktopImage?.url}
            alt={data?.desktopImage?.alt}
            priority
            fill
            quality={100}
            className="object-cover max-md:hidden"
          />
        }
        {
          data?.mobileImage?.url &&
          <Image
            src={data?.mobileImage?.url}
            alt={data?.mobileImage?.url}
            priority
            fill
            className="object-cover max-md:block hidden"
            quality={100}
          />
        }
        <div className="absolute left-0 right-0 bottom-[50px] max-lg:bottom-[40px] text-center max-w-[990px] mx-auto px-3 max-md:bottom-[100px]">
          <h1 className="text-[80px] max-xl:text-[70px] max-lg:text-[60px] max-md:text-[40px] max-sm:text-[35px] text-[#EE1C25] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-1">{overview?.title}</h1>
          <p className="text-[18px] max-xl:text-[16px] max-lg:text-[14px] text-[#D9D9D9] font-normal leading-[150%] tracking-[-2%]">{overview?.summary}</p>
        </div>
      </div>
    </section>
  );
};

export default ProjectDurgaHero;
