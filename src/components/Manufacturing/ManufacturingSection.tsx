"use client";
import { useState, useRef, useEffect } from "react";
import { MapPin, Phone, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "react-intersection-observer";
import Image from "next/image";
import LexicalViewer from "@/components/common/LexicalViewer";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type FactoryKey =
  | "Haridwar"
  | "Matia"
  | "Noida"
  | "Lucknow"
  | "Maddur"
  | "Kolkata";

interface FactoryInfo {
  title: string;
  address: string;
  phone?: string;
  img?: string;
  description?: string;
}

interface PopupProps {
  data: any;
  setIsPopupOpen: (value: boolean) => void;
}

function FactoryPopup({ data, setIsPopupOpen }: PopupProps) {
  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    popupRef.current?.focus();
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4"
      >
        <motion.div
          ref={popupRef}
          id="popup-content"
          tabIndex={-1}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          className="bg-white text-black max-w-[1100px] w-full p-8 pr-3 relative z-50 border-4 border-[#EE1C25] min-h-[540px] max-h-[90vh] overflow-hidden max-md:p-4 max-md:pt-10 flex flex-col outline-0"
        >
          <button
            onClick={() => setIsPopupOpen(false)}
            className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer z-20"
          >
            <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
              ✕
            </span>
          </button>

          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full max-h-[80vh] overflow-auto w-full text-left leading-[168%] tracking-[-2%] px-2 custom_srollbar"
            >
              {
                data?.points.map((item: any, index: number) => (

                  <div className="overflow-auto h-full" key={index}>
                    <h3 className="text-[20px] max-xl:text-[18px] font-bold leading-[124%] tracking-[-4%] text-[#EE1C25] mb-2">
                      {item.pointHeading}
                    </h3>
                    <ul className="font-normal text-[20px] max-xl:text-[18px] max-lg:text-[16px] max-md:text-[14px] leading-[154%] tracking-[-0.04em] list-disc pl-5 mb-4">
                      {
                        item?.pointDetails.map((items: any, index: number) => (
                          <li key={index}>
                            {items?.details}
                          </li>
                        ))
                      }
                    </ul>
                  </div>
                ))
              }
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

export default function ManufacturingSection({ data }: any) {
  const [activeTab, setActiveTab] = useState<FactoryKey>("Haridwar");
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false); // <-- Add this line
  const [activeData, setActiveData] = useState(data?.locations[0])


  const [inViewRef, inView] = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  const containerRef = useRef<HTMLDivElement | null>(null);

  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});



  useEffect(() => {
    if (activeTab && tabRefs.current[activeTab]) {
      const el = tabRefs.current[activeTab];
      el?.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [activeTab]);

  const images = [
    { url: "/images/haridwar_location.jpg", alt: "Haridwar Factory" },
    { url: "/images/haridwar_location.jpg", alt: "Haridwar Factory" },
    { url: "/images/haridwar_location.jpg", alt: "Haridwar Factory" },
  ];
  // 🔹 Custom Arrow Buttons
  const CustomPrev = ({ onClick }: { onClick?: () => void }) => (
    <button
      onClick={onClick}
      className="w-[49px] h-[49px] absolute bottom-[0px] right-[48px] z-10 bg-white border border-[#818181] flex items-center justify-center text-white cursor-pointer transition"
    >
      <Image src="/images/arrow_left.svg" alt="arrow_left" width={6} height={6} priority />
    </button>
  );

  const CustomNext = ({ onClick }: { onClick?: () => void }) => (
    <button
      onClick={onClick}
      className="w-[49px] h-[49px] absolute bottom-[0px] right-0 z-10 bg-white border border-[#818181] flex items-center justify-center text-white cursor-pointer transition"
    >
      <Image src="/images/arrow_right.svg" alt="arrow_right" width={6} height={6} priority />
    </button>
  );
  // ✅ Slider settings
  const settings = {
    dots: true,
    arrows: true,
    prevArrow: <CustomPrev />,
    nextArrow: <CustomNext />,
    infinite: true,
    autoplay: true,
    autoplaySpeed: 5000,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    pauseOnHover: true,
  };

  return (
    <section className="w-full bg-white py-12">
      <div className="w-full px-13 max-lg:px-[20px]">
        <motion.h2
          ref={inViewRef}
          className="text-[54px] max-xl:text-[44px] max-md:text-[34px] max-sm:text-[30px] text-[#EE1C25] font-extrabold leading-[94%] tracking-[-4%] italic uppercase mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : -20 }}
          transition={{ duration: 1 }}
        >
          {data?.heading}
        </motion.h2>
        <motion.h1
          ref={inViewRef}
          className="text-[#ee1c25] text-[36px] max-xl:text-[35px] max-lg:text-[34px] italic font-normal leading-[105%] tracking-[-1%] mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : -20 }}
          transition={{ duration: 1 }}
        >
          {data?.HeadingH1}
        </motion.h1>
        <motion.p
          ref={inViewRef}
          className="max-w-[90%] max-md:max-w-full text-[20px] max-xl:text-[18px] max-lg:text-[16px] max-md:text-[16px] text-[#000] font-normal leading-[124%] tracking-[-4%] mb-6 max-md:mb-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : -20 }}
          transition={{ duration: 1.5 }}
        >
          {data?.details}
        </motion.p>
        <motion.p
          ref={inViewRef}
          className="max-w-[90%] max-md:max-w-full text-[20px] max-xl:text-[18px] max-lg:text-[16px] max-md:text-[16px] text-[#000] font-normal leading-[124%] tracking-[-4%] mb-6 max-md:mb-3"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: inView ? 1 : 0, y: inView ? 0 : -20 }}
          transition={{ duration: 1.5 }}
        >
          {data?.subDescription}
        </motion.p>

        {/* Tabs with Down Arrow on Selected Tab */}
        <div
          ref={containerRef}
          className="mt-6 flex gap-3 overflow-x-auto h-[60px] items-center scrollbar-hide"
        >
          {data?.locations?.map((val: any, index: number) => (
            <button
              key={index}
              ref={(el) => {
                tabRefs.current[val?.name] = el;
              }}
              onClick={() => { setActiveTab(val?.name), setActiveData(val) }}
              className={`relative px-4 py-1.5 text-[20px] max-lg:text-[16px] max-md:text-[14px] max-md:px-3 max-lg:py-2 font-bold leading-[124%] tracking-[-4%] transition-all duration-300 cursor-pointer flex items-center gap-2 ${activeTab === val?.name
                ? "bg-[#EE1C25] text-white"
                : "text-black hover:text-[#EE1C25]"
                }`}
            >
              {val?.name}
              {activeTab === val?.name && (
                <Image
                  src="/images/tab_arrow.svg"
                  alt=""
                  width={20}
                  height={9}
                  className="object-cover absolute bottom-[-8px] left-1/2 transform -translate-x-1/2"
                  quality={100}
                />
              )}
            </button>
          ))}
        </div>

        {/* Animated Content */}
        <div className="mt-6 relative manufacturing_slider_wrap">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="flex justify-between items-stretch max-lg:flex-wrap max-lg:flex-col"
            >
              <div className="flex-1 w-1/2 flex max-lg:w-full overflow-hidden">
                <Slider {...settings} className="overflow-hidden">
                  {activeData?.plantImages.map((img: any, index: number) => (
                    <div key={index} className="relative">
                      <motion.img
                        src={img.image?.url}
                        alt={img.image?.alt}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  ))}
                </Slider>
              </div>
              {/* Factory Details */}
              <div className="bg-[#F4F4F4] w-1/2 p-8 max-md:px-4 max-xl:w-[400px] max-lg:w-full">
                <div>
                  <h3 className="text-[20px] max-xl:text-[18px] font-bold leading-[124%] tracking-[-4%] text-[#EE1C25] mb-2">
                    {`Eveready ${activeData?.name} Factory`}
                  </h3>
                  <div className="flex gap-4 items-start mb-5 max-w-[350px]">
                    <div className="flex gap-4 items-start">
                      <Image
                        src="/images/map_icon.svg"
                        alt=""
                        width={21}
                        height={24}
                        quality={100}
                        className="mt-2 max-md:mt-0"
                      />
                      <p className="text-[20px] max-xl:text-[18px] max-lg:text-[16px] max-md:text-[14px] text-[#000] font-normal leading-[154%] tracking-[-4%]">
                        {activeData?.locationDetails}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 mt-3 mb-8 max-lg:mb-4">
                    <button onClick={() =>
                      window.open(`${activeData?.mapLocation}`,
                        "_blank"
                      )
                    } className="bg-white px-5 py-3 flex gap-1 text-[#EE1C25] cursor-pointer mb-4 ml-9 text-base uppercase font-medium leading-[124%] tracking-[-4%] max-md:text-[14px]">
                      Locate on Map{" "}
                      <Image
                        src="/images/location_red_icon.svg"
                        alt=""
                        width={20}
                        height={20}
                        quality={100}
                        className="mt-0"
                      />
                    </button>
                  </div>

                  <h3 className="text-[20px] max-xl:text-[18px] font-bold leading-[124%] tracking-[-4%] text-[#EE1C25] mb-2">
                    {activeData?.overview?.overviewHeading}
                  </h3>
                  {
                    activeData?.overview?.overviewPoint.lenght !== 0 &&
                    <ul className="font-normal text-[20px] max-xl:text-[18px] max-lg:text-[16px] max-md:text-[14px] leading-[154%] tracking-[-0.04em] list-disc pl-5">

                      {activeData?.overview?.overviewPoint.map((item: any) => (
                        <li key={item?.overviewPointDetails}>{item?.overviewPointDetails}</li>
                      ))}
                    </ul>
                  }
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </div>

        {/* Description with Scroll Animation */}
        <AnimatePresence mode="wait">
          {activeData?.description && (
            <motion.p
              key={activeTab + "-desc"}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="mt-6 text-[16px] text-[#000] font-normal leading-[124%] tracking-[-4%]"
            >
              {activeData?.description}
            </motion.p>
          )}
        </AnimatePresence>

        <button
          onClick={() => setIsPopupOpen(true)}
          className="mt-3 cursor-pointer text-[20px] max-lg:text-[16px] text-[#EE1C25] font-medium leading-[124%] tracking-[-4%] hover:underline"
        >
          Read More
        </button>

        {/* Popup */}
        {isPopupOpen && (
          <FactoryPopup data={activeData} setIsPopupOpen={setIsPopupOpen} />
        )}
      </div>
    </section>
  );
}