'use client';
import React, { useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import LexicalViewer from "@/components/common/LexicalViewer";
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import Breadcrumbs from '../common/Breadcrumbs';

type Content = {
  data: any;
};
const LightingBannerSection = ({ data }: Content) => {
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

  const fadeUp: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  React.useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);

    handleResize();

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);


  return (
    <section className="relative w-full appliances_slider">
      <div className="mb-2 px-[40px] py-3 absolute top-2 z-10 text-[12px] font-light text-[#C2C2C2] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>

      <Slider {...settings} className="relative lighting_banner">
        {data?.map((slide: any, index: number) => (
          <div key={index} className="relative w-full h-[773px] max-2xl:h-[600px] max-xl:h-[510px] max-md:h-[700px]">
            <div
              className="w-full h-full bg-cover bg-center flex items-center px-36 max-xl:px-10 max-md:px-5"
              style={{ backgroundImage: width >= 767 ? `url(${slide?.bg?.url})` : `url(${slide?.mobileBg?.url})` }}
            >
              <div className="flex flex-row items-center w-full">

                {/* Left Content */}
                <div className="text-[#fff] w-full max-w-[700px] space-y-4 relative pb-15 max-md:pb-20">
                  <motion.h3
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[24px] max-lg:text-[18px] leading-[37px] tracking-[-3%] font-light italic mb-0 text-[#fff] max-md:text-[18px] max-md:leading-[20px] max-md:mb-3">
                    {slide?.title}
                  </motion.h3>

                  <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                    viewport={{ once: false, amount: 0.4 }}
                    className="text-[54px] max-xl:text-[44px] max-lg:text-[34px] leading-none tracking-[-3%] font-light italic uppercase text-[#fff] mb-0">
                    {slide?.subtitle}
                  </motion.h1>

                  <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                    viewport={{ once: false, amount: 0.4 }}
                    className="text-[54px] max-xl:text-[44px] max-lg:text-[34px] leading-none tracking-[-3%] font-extrabold italic uppercase text-[#fff]">
                    {slide?.highlight}
                  </motion.h1>

                  <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
                    viewport={{ once: false, amount: 0.4 }}
                    className="flex items-end mt-10 mb-6">
                    <Image
                      src={`${slide?.productImage?.url}`}
                      alt={slide?.productImage?.alt}
                      width={296}
                      height={273}
                      className="z-10 max-w-[250px] max-2xl:max-w-[175px] max-xl:max-w-[140px] max-md:max-w-[200px]"
                    />
                  </motion.div>

                  {currentSlide === index && (
                    <motion.div
                      key={`badges-${currentSlide}`}
                      variants={fadeUp}
                      initial="initial"
                      animate="animate"
                      className="flex flex-wrap gap-x-13 gap-y-3 absolute bottom-0 max-md:-bottom-[70px] max-md:gap-x-0 max-md:gap-y-0 max-md:w-full"
                    >
                      {slide?.badges?.map((feature: any, i: number) => (
                        <div
                          key={i}
                          className="text-[14px] leading-[150%] tracking-[-2%] text-[#fff] italic flex flex-col max-md:text-[11px] max-md:w-1/3 max-md:p-2"
                        >
                          <LexicalViewer value={feature?.features} />
                        </div>
                      ))}
                    </motion.div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default LightingBannerSection;
