"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

// Dynamic import for react-slick
const Slider: any = dynamic(() => import("react-slick"), { ssr: false });

export default function JoyAtWorkSlider({ images, videos }: any) {
  const data = [...videos, ...images,];
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const mainSliderRef = useRef<any>(null);
  const modalSliderRef = useRef<any>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const settings = {
    dots: false,
    arrows: false,
    infinite: data?.length > 3,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    responsive: [
      { breakpoint: 1199, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 767, settings: { slidesToShow: 2 } },
    ],
  };

  return (
    <>
      <section className="relative w-full mx-auto px-12 max-lg:px-8 max-md:px-0">
        <div className="relative">
          <Slider ref={mainSliderRef} {...settings}>
            {data?.map((img: any, idx: number) => (
              <div key={idx} className="px-1">
                <div
                  className="relative w-full h-[263px] max-md:h-[250px] max-sm:h-[200px] cursor-pointer hover:border-4 hover:border-[#EE1C25] transition-all duration-300"
                  onClick={() => {
                    setSelectedIndex(idx);
                    setIsOpen(true);
                  }}
                >
                  {img?.sliderImages?.url && (
                    <Image
                      src={img?.sliderImages?.url}
                      alt={`Slide ${img?.sliderImages?.alt}`}
                      fill
                      className="object-cover"
                      quality={100}
                    />
                  )}

                </div>
              </div>
            ))}
          </Slider>

          <div className="flex justify-center mt-4">
            <button
              onClick={() => mainSliderRef.current?.slickPrev()}
              className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer"
            >
              <Image
                src="/images/arrow_left.svg"
                alt="prev"
                width={6}
                height={6}
              />
            </button>

            <button
              onClick={() => mainSliderRef.current?.slickNext()}
              className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer"
            >
              <Image
                src="/images/arrow_right.svg"
                alt="next"
                width={6}
                height={6}
              />
            </button>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/60 joy_slider"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative bg-white w-full max-w-[884px] p-8 max-lg:p-4 z-50 border-4 border-[#EE1C25] aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-0 right-0 z-20 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <span className="transition-transform duration-500 hover:-rotate-180">
                  ✕
                </span>
              </button>

              <Slider
                ref={modalSliderRef}
                initialSlide={selectedIndex}
                dots={false}
                infinite={true}
                speed={500}
                slidesToShow={1}
                slidesToScroll={1}
                arrows={false}
                className="w-full h-full"
              >
                {data?.map((img: any, idx: number) => (
                  <div key={idx} className="relative w-full h-full px-1">
                    {img?.sliderVideos?.url ?
                      (
                        <video
  className="w-full h-full"
  controls
  autoPlay
  muted
  loop
  playsInline
>
  <source src={img?.sliderVideos?.url} type="video/mp4" />
  Your browser does not support the video tag.
</video>
                      )
                      : (img?.sliderImages?.url && (
                        <Image
                          src={img?.sliderImages?.url}
                          alt={`Slide ${idx + 1}`}
                          width={700}
                          height={500}
                          className="object-cover w-full h-auto"
                          quality={100}
                        />
                      ))}
                  </div>
                ))}
              </Slider>

              <button
                onClick={() => modalSliderRef.current?.slickPrev()}
                className="w-[49px] h-[49px] max-md:w-[36px] max-md:h-[36px] absolute left-4 top-1/2 -translate-y-1/2 bg-white border border-[#818181] flex items-center justify-center cursor-pointer z-20"
              >
                <Image
                  src="/images/arrow_left.svg"
                  alt="prev"
                  width={6}
                  height={6}
                />
              </button>

              <button
                onClick={() => modalSliderRef.current?.slickNext()}
                className="w-[49px] h-[49px] max-md:w-[36px] max-md:h-[36px] absolute right-4 top-1/2 -translate-y-1/2 bg-white border border-[#818181] flex items-center justify-center cursor-pointer z-20"
              >
                <Image
                  src="/images/arrow_right.svg"
                  alt="next"
                  width={6}
                  height={6}
                />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
