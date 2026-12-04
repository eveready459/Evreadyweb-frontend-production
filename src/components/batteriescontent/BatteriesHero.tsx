'use client';
import React, { useState, useEffect } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { motion, Variants } from 'framer-motion';
import Link from 'next/link';
import LexicalViewer from '../common/LexicalViewer';

type badge = {
  features: any;
};

type Slide = {
  title: string;
  subtitle: string;
  description?: string;
  productImage: {
    alt: string;
    url: string;
    filename: string;
  };
  bg: {
    alt: string;
    url: string;
    filename: string;
  };
  mobileBg: {
    alt: string;
    url: string;
    filename: string;
  };
  feacturesImage: {
    alt: string;
    url: string;
    filename: string;
  };
  badges: badge[];
  overlayText: string;
};

type content = {
  slides: Slide[];
};

export default function AlkalineSlider({ slides }: content) {
  const [width, setWidth] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    autoplay: false,
    autoplaySpeed: 5000,
    speed: 1000,
    waitForAnimate: true,
    fade: false,
    beforeChange: (_: number, next: number) => setCurrentSlide(next),
  };

  const fadeUp: Variants = {
    initial: { opacity: 0, y: 20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <section className="relative w-full appliances_slider">
      <div className="mb-2 px-[40px] py-3 absolute top-2 z-10 text-[12px] font-light text-[#C2C2C2] italic max-md:px-[20px]">
        <Link href="/" className="underline text-[12px] font-light text-[#C2C2C2] italic">Home</Link> &gt;
        <span className='underline text-[12px] font-light text-[#C2C2C2] italic'>Products</span> &gt;
        <span className='text-[12px] font-light text-[#C2C2C2] italic'>Batteries</span>
      </div>
      <Slider {...settings} className="relative lighting_banner">
        {slides?.map((slide: Slide, index: number) => (
          <div
            key={index}
            className="relative w-full h-[900px] batteries_h"
          >
            <div
              className="w-full h-full bg-cover bg-center flex items-start px-36 max-xl:px-10 max-md:px-5 pt-[70px]"
              style={{
                backgroundImage:
                  width >= 767
                    ? `url(${slide?.bg?.url})`
                    : `url(${slide?.mobileBg?.url})`,
              }}
            >
              <div className="text-white max-w-[70%] max-2xl:max-w-[80%] max-xl:max-w-[85%] max-lg:max-w-[100%] h-full flex flex-nowrap flex-col justify-between">
                <div className='flex flex-wrap flex-col justify-center max-md:justify-start h-full'>
                  <div>
                    <motion.h3 
                      initial={{ opacity: 0, x: -100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                      viewport={{ once: false, amount: 0.3 }}
                      className="text-[54px] max-xl:text-[44px] max-lg:text-[34px] leading-none tracking-[-3%] font-light italic uppercase mb-0">
                      {slide.title}
                    </motion.h3>

                    <motion.h2 
                      initial={{ opacity: 0, x: -100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
                      viewport={{ once: false, amount: 0.3 }}
                      className="text-[54px] max-xl:text-[44px] max-lg:text-[34px] leading-none tracking-[-3%] font-extrabold italic uppercase">
                      {slide.subtitle}
                    </motion.h2>

                    {slide.description && (
                      <motion.p 
                      initial={{ opacity: 0, x: -100 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                      viewport={{ once: false, amount: 0.3 }}
                      className="mt-2 text-[30px] max-xl:text-[26px] max-md:text-[18px] leading-[33px] max-lg:leading-[28px] max-md:leading-[18px] max-md:font-light">
                        {slide.description}
                      </motion.p>
                    )}
                  </div>

                  <motion.div 
                  initial={{ opacity: 0, x: -100 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
                  viewport={{ once: false, amount: 0.3 }}
                  className="flex items-end mt-10 max-xl:mt-5 mb-3">
                    <Image
                      src={slide.productImage?.url}
                      alt={slide.productImage?.alt}
                      width={400}
                      height={400}
                      className="z-10 max-w-[400px] max-2xl:max-w-[250px] max-xl:max-w-[200px] ml-[-70px] max-2xl:ml-[-50px] max-xl:ml-0"
                      priority
                    />
                  </motion.div>
                </div>

                {currentSlide === index && (
                  <motion.div
                    key={`features-${index}`}
                    variants={fadeUp}
                    initial="initial"
                    animate="animate"
                    className="flex gap-4 items-center pb-[90px] max-md:pb-[190px]"
                  >
                    <motion.div
                      variants={fadeUp}
                      initial="initial"
                      animate="animate"
                      className="flex flex-wrap gap-x-10 gap-y-3 items-center"
                    >
                      {slide.feacturesImage && (
                        <motion.div
                          variants={fadeUp}
                          initial="initial"
                          animate="animate"
                        >
                          <Image
                            src={slide.feacturesImage?.url}
                            alt={slide.feacturesImage?.alt}
                            width={71}
                            height={61}
                            priority
                          />
                        </motion.div>
                      )}
                      {slide?.badges?.map((badge: any, i: number) => (
                        <div key={i} className="text-sm text-white italic max-md:text-[11px]">
                          <LexicalViewer value={badge?.features} />
                        </div>
                      ))}
                    </motion.div>
                  </motion.div>
                )}

              </div>
            </div>
          </div>
        ))}
      </Slider>
      <div className="text-[12px] max-md:text-[8px] absolute right-[20px] bottom-[20px] text-white max-md:text-center max-md:left-[20px] max-md:bottom-25">
        {/* <p>#Claim as per NielseniQ Retail Index Data for the period MAT Sep 2023 in the Battery Category.</p> */}
        <p>{slides[currentSlide]?.overlayText}</p>
      </div>
    </section>
  );
}
