"use client";
import { useState, useRef } from "react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const Slider: any = dynamic(() => import("react-slick"), { ssr: false });

const EmployeeSlider = ({ data }: any) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const mainSliderRef = useRef<any>(null);

  const MAX_TESTIMONIAL_LENGTH = 500;

  const handleNext = () => {
    if (selectedIndex < data?.length - 1) {
      setSelectedIndex(selectedIndex + 1);
      mainSliderRef.current?.slickNext();
    } else {
      setSelectedIndex(0);
      mainSliderRef.current?.slickGoTo(0);
    }
  };

  const handlePrev = () => {
    if (selectedIndex > 0) {
      setSelectedIndex(selectedIndex - 1);
      mainSliderRef.current?.slickPrev();
    } else {
      setSelectedIndex(data?.length - 1);
      mainSliderRef.current?.slickGoTo(data?.length - 1);
    }
  };

  const settings = {
    dots: false,
    centerMode: true,
    centerPadding: "20px",
    arrows: false,
    infinite: data?.length > 4,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: false,
    beforeChange: (_: number, next: number) => {
      setSelectedIndex(next);
    },
    responsive: [
      { breakpoint: 1199, settings: { slidesToShow: 3 } },
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 2 } },
    ],
  };

  const currentTestimonial = data[selectedIndex].description;
  const truncatedTestimonial =
    currentTestimonial.length > MAX_TESTIMONIAL_LENGTH
      ? currentTestimonial.slice(0, MAX_TESTIMONIAL_LENGTH) + "..."
      : currentTestimonial;

  return (
    <section className="w-full bg-white py-20 mt-10 px-12 max-lg:px-6 max-md:px-[20px] relative overflow-hidden max-md:pb-0 max-md:pt-10">
      <div className="relative flex items-start gap-12 max-lg:gap-5 max-md:flex-col px-8 max-lg:px-0">
        <div className="flex-shrink-0 w-[150px] h-[100px] max-lg:w-[100px] max-lg:h-[50px] max-sm:w-[80px] ">
          <Image
            src="/images/vasicon.svg"
            alt="decoration"
            width={248}
            height={189}
            className="object-contain"
          />
        </div>

        <div className="relative w-[283px] h-[388px] flex-shrink-0 z-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedIndex}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
              className="w-full h-full relative"
            >
              {data[selectedIndex].image?.url && (
                <Image
                  src={data[selectedIndex].image?.url}
                  alt={data[selectedIndex].image?.alt}
                  fill
                  className="object-cover"
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="absolute left-1/2 -translate-x-1/2 bottom-[-100px] w-full max-w-[950px] z-20 pt-10 pb-2 pl-[139px] max-md:pl-0 max-md:static max-md:-translate-x-0 max-md:pt-0 max-md:translate-y-[-100px]  max-sm:translate-y-[-80px]">
          <div className="flex items-center justify-center gap-5 max-sm:gap-3">
            <div className="flex pt-20 max-lg:pt-18">
              <button
                onClick={handlePrev}
                className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer"
              >
                <Image
                  src="/images/arrow_left.svg"
                  alt="prev"
                  width={8}
                  height={8}
                />
              </button>
              <button
                onClick={handleNext}
                className="w-[49px] h-[49px] bg-white border border-[#818181] flex items-center justify-center cursor-pointer"
              >
                <Image
                  src="/images/arrow_right.svg"
                  alt="next"
                  width={8}
                  height={8}
                />
              </button>
            </div>

            <div className="w-full max-w-[700px] overflow-hidden max-sm:max-w-[320px] max-sm:ml-auto life_thumbnail">
              <Slider ref={mainSliderRef} {...settings}>
                {data.map((emp: any, idx: number) => (
                  <div key={idx}>
                    <div
                      onClick={() => {
                        setSelectedIndex(idx);
                        mainSliderRef.current?.slickGoTo(idx);
                      }}
                      className={`relative w-[110px] h-[145px] max-xl:w-full cursor-pointer overflow-hidden border-[3px] transition-all duration-300 life_thumbnail_item ${
                        selectedIndex === idx
                          ? "border-[#EE1C25]"
                          : "border-transparent"
                      }`}
                    >
                      {emp?.image?.url && (
                        <Image
                          src={emp?.image?.url}
                          alt={emp?.image?.alt}
                          fill
                          className="object-cover max-xl:!h-auto max-sm:!h-full object-top"
                        />
                      )}
                    </div>
                  </div>
                ))}
              </Slider>
            </div>

            <div className="ml-10 mb-16 max-sm:absolute max-sm:max-w-[80px] max-sm:right-0 max-sm:bottom-[-120px]">
              <Image
                src="/images/rightcol.jpg"
                alt="decoration"
                width={248}
                height={189}
                className="object-contain max-lg:h-[70px]"
              />
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={selectedIndex}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="flex flex-col justify-center max-w-[700px] z-10 max-md:translate-y-[-100px]"
          >
            <motion.h3 className="text-[#EE1C25] font-[800] italic uppercase text-[26px] max-lg:text-[22px]">
              {data[selectedIndex].name}
            </motion.h3>

            <motion.p className="text-[#252525] font-normal text-[16px] max-lg:text-[14px] mt-1">
              {data[selectedIndex].role} Aged:{" "}
              {data[selectedIndex].age}
            </motion.p>

            <motion.p className="mt-5 text-[#252525] font-normal text-[16px] max-lg:text-[14px] leading-relaxed">
              “{truncatedTestimonial}”
            </motion.p>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default EmployeeSlider;