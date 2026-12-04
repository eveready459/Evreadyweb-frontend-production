'use client';
import React, { useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import Link from 'next/link';
import Breadcrumbs from '../common/Breadcrumbs';

type Content = {
  data: any;
};

const FlashlightBannerSection = ({ data }: Content) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [width, setWidth] = useState(0);


  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 1000,
    fade: false,
    beforeChange: (_: number, next: number) => setCurrentSlide(next)
  };

  React.useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <section className="relative w-full appliances_slider">
      <div className="mb-2 px-10 py-3 absolute top-2 z-10 text-[12px] font-light text-[#C2C2C2] italic max-md:px-5">
        <Breadcrumbs />
      </div>

      <Slider {...settings} className="relative lighting_banner">
        {data?.map((slide: any, index: number) => {
          const imageUrl = width > 767 ? slide?.bg?.url : slide?.mobileBg?.url;
          return (
            <div key={index} className="relative w-full h-[850px] flashlight_banner">
              <div
                className="w-full h-full bg-cover bg-center flex items-center px-36 max-xl:px-10 max-md:px-5"
                style={{
                  backgroundImage: `url(${imageUrl})`,
                }}
              >
              </div>
              <Link href={slide?.url} className='text-[0px] absolute inset-0 z-10'>Details page</Link>
            </div>
            
          )
        })}
      </Slider>
    </section >
  );
};

export default FlashlightBannerSection;
