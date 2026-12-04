"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider: any = dynamic(() => import("react-slick"), { ssr: false });

type MediaImage = {
  alt: string;
  url: string;
};

type ContentItem = {
  contentPoints: string;
};

type SecondContentPoint = {
  SecondContentSubPoints: string;
};

type Content = {
  desciption: string;
  image: {
    alt: string;
    url: string;
  };
  content: ContentItem[];
  enableSecondContent?: boolean;
  SecondContent?: {
    SecondContentImage?: {
      alt: string;
      url: string;
    };
    SecondContentPoints?: SecondContentPoint[];
  };
  images?: {
    mediaImages: MediaImage;
  }[];
};

export default function OurEventSection({ data }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const mainSliderRef = useRef<any>(null);
  const popupSliderRef = useRef<any>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [slidesToShow, setSlidesToShow] = useState(4);

  const [viewData, setViewData] = useState<Content>();

  useEffect(() => {
    const updateSlides = () => {
      const w = window.innerWidth;
      if (w < 639) setSlidesToShow(1);
      else if (w < 768) setSlidesToShow(2);
      else if (w < 1199) setSlidesToShow(3);
      else setSlidesToShow(4);
    };
    updateSlides();
    window.addEventListener("resize", updateSlides);
    return () => window.removeEventListener("resize", updateSlides);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const showArrows = data?.points?.length > slidesToShow;

  const settings = {
    dots: false,
    arrows: false,
    infinite: showArrows,
    speed: 600,
    slidesToShow,
    slidesToScroll: 1,
    autoplay: showArrows,
    autoplaySpeed: 5000,
    responsive: [
      { breakpoint: 1199, settings: { slidesToShow: 3 } },
      { breakpoint: 1030, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 1 } },
    ],
  };

  const popupSettings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToShow: 3,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 576, settings: { slidesToShow: 1 } },
    ],
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 1023);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <section className="relative w-full mx-auto px-12 py-15 max-lg:px-5 max-md:px-3">
        <div className="relative max-sm:pb-15">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
              className="text-[50px] max-lg:text-[40px] max-md:text-[35px] max-sm:text-[28px] max-sm:text-center text-[#ee1c25] font-light leading-[100%] tracking-[-3%] italic uppercase mb-2"
            >
              {data?.heading}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              viewport={{ once: true }}
              className="text-[18px] max-lg:text-[16px] max-xl:text-[16px] max-md:text-[15px] max-sm:text-[14px] max-sm:text-center text-black font-normal leading-[120%] tracking-[-3%] capitalize"
            >
              {data?.desciption}
            </motion.p>
          </div>

          <div className="pt-5">
            <Slider ref={mainSliderRef} {...settings}>
              {data?.points?.map((img: any, idx: number) => (
                <div key={idx} className="px-2">
                  <div
                    className="relative w-full bg-white flex flex-col justify-center items-center overflow-hidden"
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                  >
                    <div className="relative w-full h-[400px] max-md:h-[350px]">
                      {img?.image?.url && (
                        <Image
                          src={img.image.url}
                          alt="Events"
                          fill
                          className="w-full object-cover transition-transform duration-500 hover:scale-110"
                          quality={100}
                        />
                      )}
                      <div className="px-3 py-3.5 h-[94px] max-md:h-auto w-full absolute bottom-0 z-10 bg-[#FFFFFFCC] backdrop-blur-[6px]">
                        <h3 className="text-[16px]">{img.desciption}</h3>
                      </div>
                    </div>

                    <motion.button
                      type="button"
                      onClick={() => {
                        (setIsOpen(true), setViewData(img));
                      }}
                      initial={{ y: "100%", opacity: 0 }}
                      animate={{
                        y: isMobile
                          ? "0%"
                          : hoveredIndex === idx
                            ? "0%"
                            : "100%",
                        opacity: isMobile ? 1 : hoveredIndex === idx ? 1 : 0,
                      }}
                      transition={{ duration: 0.4, ease: "easeOut" }}
                      className="absolute z-20 bottom-0 left-0 w-full bg-[#EE1C25B2] text-white py-9.5 max-lg:py-5 px-7 flex gap-10 cursor-pointer max-lg:static max-lg:opacity-100!"
                    >
                      <span>Explore More</span>
                      <Image
                        src="/images/long_arrow_white.svg"
                        alt=""
                        width={43}
                        height={14}
                      />
                    </motion.button>
                  </div>
                </div>
              ))}
            </Slider>
          </div>

          {showArrows && (
            <div className="flex items-center absolute top-0 right-0 z-10 max-sm:top-auto max-sm:bottom-0 max-sm:w-full max-sm:justify-center">
              <button
                onClick={() => mainSliderRef.current?.slickPrev()}
                className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer transition-all -mr-[1px]"
              >
                <Image
                  src="/images/arrow_left.svg"
                  alt=""
                  width={6}
                  height={6}
                />
              </button>
              <button
                onClick={() => mainSliderRef.current?.slickNext()}
                className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer transition-all"
              >
                <Image
                  src="/images/arrow_right.svg"
                  alt=""
                  width={6}
                  height={6}
                />
              </button>
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5 }}
              className="relative bg-white w-full max-w-[900px] p-8 border-4 border-[#EE1C25] h-[70vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                ✕
              </button>

              <div className="h-full">
                <div className="h-full overflow-y-auto custom_srollbar p-4 text-[16px] font-normal text-[#2e2e2e] flex-1 space-y-4">
                  <h3 className="text-[32px] max-md:text-[28px] max-sm:text-[24px] text-[#ee1c25] font-light leading-[100%] tracking-[-3%] uppercase mb-5">
                    {viewData?.desciption}
                  </h3>
                  
                  {viewData?.content?.map((item, index) => (
                    <p key={index} className="mb-4">
                      {item.contentPoints}
                    </p>
                  ))}

                  {viewData?.enableSecondContent && (
                    <div className="flex flex-col md:flex-row items-center md:items-stretch events_shadowbox">
                      <div className="w-1/3 max-md:w-1/2 max-sm:w-full flex justify-center items-center p-6 border-b md:border-b-0 md:border-r border-gray-200">
                        <div className="relative w-full">
                          {viewData?.SecondContent?.SecondContentImage?.url && (
                            <Image
                              src={
                                viewData.SecondContent.SecondContentImage.url
                              }
                              alt={
                                viewData.SecondContent.SecondContentImage.alt ||
                                "Event Image"
                              }
                              width={400}
                              height={300}
                              className="object-contain w-full h-auto"
                              quality={100}
                            />
                          )}
                        </div>
                      </div>

                      <div className="w-full flex-1 p-6 max-md:py-8 max-md:px-0">
                        <ul className="space-y-4">
                          {viewData?.SecondContent?.SecondContentPoints?.map(
                            (item, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-3 relative pl-5"
                              >
                                <p className="text-gray-700 text-sm md:text-base leading-none">
                                  {item.SecondContentSubPoints}
                                </p>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    </div>
                  )}

                  <div className="flex items-center justify-end gap-0 mt-4">
                    <button
                      onClick={() => popupSliderRef.current?.slickPrev()}
                      className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer -mr-[1px]"
                    >
                      <Image
                        src="/images/arrow_left.svg"
                        alt=""
                        width={6}
                        height={6}
                      />
                    </button>
                    <button
                      onClick={() => popupSliderRef.current?.slickNext()}
                      className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer"
                    >
                      <Image
                        src="/images/arrow_right.svg"
                        alt=""
                        width={6}
                        height={6}
                      />
                    </button>
                  </div>

                  <div className="relative">
                    <Slider ref={popupSliderRef} {...popupSettings}>
                      {viewData?.images?.map((item, idx) => {
                        const img = item.mediaImages;
                        return (
                          <div key={idx} className="px-2">
                            <div className="relative w-full bg-white flex flex-col justify-center items-center overflow-hidden">
                              <div className="relative w-full">
                                {img?.url && (
                                  <Image
                                    src={img.url}
                                    alt={img.alt}
                                    width={200}
                                    height={200}
                                    className="w-full h-auto object-cover"
                                    quality={100}
                                  />
                                )}
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </Slider>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
