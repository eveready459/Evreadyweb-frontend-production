"use client";
import { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LexicalViewer from "@/components/common/LexicalViewer";

export default function ProfessionalLightingDecades({
  aboutVideoSlider,
  DecadesSection,
  aboutImageSlider,
}: any) {
  const videos = aboutVideoSlider;

  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover:true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
    
  };

  return (
    <>
      <section className="w-full bg-white py-16 px-13 max-md:px-5 flex justify-center richTextSection">
        <div className="w-full">
          <div className="w-full text-center mb-10">
            <h2 className="text-[70px] max-md:text-[35px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5 max-w-[800px] mx-auto">
              {DecadesSection?.sectionHeadingOne}
            </h2>
            <h3 className="text-[40px] max-md:text-[25px] font-light capitalize italic leading-[94%] tracking-[-4%] text-black">
              {DecadesSection?.sectionHeadingTwo}
            </h3>
            <div className="text-[20px] max-md:text-[15px] font-normal leading-[124%] tracking-[-4%] text-black mt-5">
              <LexicalViewer value={DecadesSection?.sectionDescription} />
            </div>
          </div>

          {/* Video Slider */}
          <Slider ref={sliderRef} {...settings}>
            {aboutImageSlider.map((video: any, index: number) => (
              <div key={index} className="px-3">
                <div className="relative group overflow-hidden">
                  {video?.thumbnail?.url && (
                    <Image
                      src={video.thumbnail.url}
                      alt={video.thumbnail.alt}
                      width={500}
                      height={393}
                      className="w-full h-[330px] max-2xl:h-[350px] max-lg:h-[330px] object-cover"
                    />
                  )}

                  <p className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white font-light text-sm px-2 py-3">
                    {video?.title}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>

      </section>
    </>
  );
}
