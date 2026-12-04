"use client";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import dynamic from "next/dynamic";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import TilesSection from "./TilesSection";

const CustomPrev = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] max-md:w-[36px] max-md:h-[36px] absolute bottom-[45%] left-[0px] bg-white border border-[#818181] flex items-center justify-center text-white cursor-pointer z-20"
  >
    <Image
      src={"/images/arrow_left.svg"}
      alt="arrow_left"
      width={6}
      height={6}
      priority
    />
  </button>
);

const CustomNext = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] max-md:w-[36px] max-md:h-[36px] absolute bottom-[45%] right-[0px] bg-white border border-[#818181] flex items-center justify-center text-white cursor-pointer z-20"
  >
    <Image
      src={"/images/arrow_right.svg"}
      alt="arrow_right"
      width={6}
      height={6}
      priority
    />
  </button>
);

const Slider: any = dynamic(() => import("react-slick"), { ssr: false });

type GalleryImage = {
  image: {
    url: string;
    alt: string;
  };
};

type Project = {
  id: number;
  image: {
    url: string;
    alt: string;
  };
  gallery?: GalleryImage[];
};

export default function ProjectDurgaSlider({ data }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(0); // ✅ clicked image index

  const sliderRef = useRef<any>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <>
      <section className="relative w-full mx-auto">
        {data?.map((item: any, index: number) => {
          const galleryLength = item?.initiative?.gallery?.length || 0;
          const settings = {
            dots: false,
            arrows: false,
            infinite: galleryLength >= 4 ? true : false,
            speed: 600,
            slidesToShow: 4,
            slidesToScroll: 1,
            autoplay: false,
            autoplaySpeed: 7000,
            responsive: [
              { breakpoint: 1199, settings: { slidesToShow: 3 } },
              { breakpoint: 768, settings: { slidesToShow: 2 } },
              {
                breakpoint: 767,
                settings: {
                  slidesToShow: 1.5,
                  slidesToScroll: 1,
                  infinite: false,
                  arrows: false,
                  centerMode: false,
                  initialSlide: 0,
                },
              },
            ],
          };

          return (
            <div key={index} className="pb-10">
              <div className="w-full px-13 pt-10 pb-40 bg-[#DFDFDF] max-md:px-[20px]">
                <h2 className="text-[20px] text-[#EE1C25] font-bold leading-[108%] tracking-[-2%] uppercase text-left mb-4 max-w-110">
                  {item?.initiative?.initiativeTitle}
                </h2>
                <div className="flex justify-between gap-6 flex-wrap max-md:flex-col flex-row items-start">
                  {item?.initiative?.objectivesAndOutcomes.map(
                    (value: any, indexed: number) => (
                      <div className="flex-1" key={indexed}>
                        <p className="text-[18px] max-xl:text-[16px] max-md:text-[15px] text-[#000] font-bold mx-auto leading-[168%] tracking-[-2%] text-left mb-1">
                          {value?.objectiveTitle}
                        </p>
                        <p className="text-[18px] max-xl:text-[16px] max-md:text-[15px] text-[#000] font-normal mx-auto leading-[168%] tracking-[-2%] text-left">
                          {value?.objectiveDescription}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>

              <div className="px-12 -mt-28 max-md:px-[12px]">
                <Slider {...settings}>
                  {item?.initiative?.gallery.map((items: any, num: number) => (
                    <div key={num} className="px-2">
                      <div
                        className="relative w-full h-[263px] cursor-pointer hover:border-10 hover:border-[#EE1C25] transition-all duration-300 ease-in-out"
                        onClick={() => {
                          setSelectedProject(item.initiative);
                          setSelectedIndex(num); // ✅ store clicked index
                          setIsOpen(true);
                        }}
                      >
                        {items?.image?.url && (
                          <Image
                            src={items?.image?.url}
                            alt={items?.image?.alt}
                            fill
                            className="object-cover"
                            priority
                            quality={100}
                          />
                        )}
                      </div>
                    </div>
                  ))}
                </Slider>

                {item?.initiative?.enableOther &&
                  item?.initiative?.sites.length > 0 && (
                    <div className="px-2 pt-5">
                      <TilesSection data={item?.initiative?.sites} />
                    </div>
                  )}
              </div>
            </div>
          );
        })}
      </section>

      {/* 🔥 Modal Section */}
      <AnimatePresence>
        {isOpen && selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative bg-white text-black w-full max-w-[884px] p-8 max-lg:p-4 z-50 border-4 border-[#EE1C25] overflow-hidden aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                className="absolute top-0 right-0 z-20 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
                  ✕
                </span>
              </button>

              {/* Modal Body */}
              <div className="w-full h-full flex items-center justify-center relative overflow-hidden">
                {selectedProject?.gallery && (
                  <Slider
                    ref={sliderRef}
                    dots={false}
                    infinite={true}
                    speed={500}
                    slidesToShow={1}
                    slidesToScroll={1}
                    arrows={false}
                    initialSlide={selectedIndex} // ✅ Start from clicked image
                    className="w-full h-full"
                  >
                    {selectedProject.gallery.map((slide: any, i: number) => (
                      <div key={i} className="relative w-full aspect-[16/9]">
                        {slide?.image?.url && (
                          <Image
                            src={slide.image.url}
                            alt={slide.image.alt || "Gallery Image"}
                            fill
                            className="object-cover"
                            priority
                            quality={100}
                          />
                        )}
                      </div>
                    ))}
                  </Slider>
                )}
              </div>

              {/* ✅ Custom Navigation Buttons */}
              <CustomPrev onClick={() => sliderRef.current?.slickPrev()} />
              <CustomNext onClick={() => sliderRef.current?.slickNext()} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
