"use client";
import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import Breadcrumbs from "@/components/common/Breadcrumbs";

const AppliancesAccessoriesHero = ({ data }: any) => {
  const settings = {
    dots: true,
    infinite: false,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };
  return (
    <div className="relative w-full appliances_slider">
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>
      <Slider {...settings} className="relative lighting_banner">
        {data.map((slide: any) => (
          <div key={slide.id}>
            <div className="relative w-full bg-black">
              {/* Background Image */}
              {
                slide?.bg?.url &&
                <Image
                  src={slide?.bg?.url}
                  alt={slide?.bg?.alt}
                  width={1600}
                  height={700}
                  className="object-cover max-md:!hidden w-full h-auto"
                  quality={100}
                />
              }
              {
                slide?.mobileBg?.url &&
                <Image
                  src={slide.mobileBg?.url}
                  alt={slide?.mobileBg?.alt}
                  width={402}
                  height={600}
                  className="object-cover max-md:!block !hidden w-full h-auto"
                  quality={100}
                />
              }
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
};

export default AppliancesAccessoriesHero;
