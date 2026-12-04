"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

export default function MediaLibrary({ mediaLibrarySection }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [hoveredtwo, setHoveredtwo] = useState(false);
  const [video, setVideo] = useState();
  
  return (
    <section className="w-full text-white px-12 max-md:px-[20px] -mt-80 scroll-mt-32" id="media-library">
      {/* Header */}
      <div className="flex items-center justify-between mb-10 max-sm:flex-wrap max-sm:mb-5 max-sm:text-center">
        <div className="max-sm:w-full max-sm:text-center max-sm:mb-5">
          <h2 className="text-[50px] max-md:text-[38px] max-sm:text-[26px] text-white font-light leading-[100%] tracking-[-3%] italic mb-2">
            {mediaLibrarySection?.mediaPrimaryHeading}
          </h2>
          <p className="text-[18px] max-md:text-[16px] max-sm:text-[14px] text-white font-normal leading-[100%] tracking-[-3%]">
            {mediaLibrarySection?.mediaSubHeading}
          </p>
        </div>
        <button
          onClick={() => (window.location.href = `${mediaLibrarySection?.url}`)}
          className="btn_red !px-8 !py-2.5 max-sm:mx-auto"
        >
          View All
        </button>
      </div>

      {/* Grid */}
          <div className="flex justify-between gap-6 max-lg:flex-wrap max-lg:w-full">

            {/* Featured Video */}

            < div className="relative w-1/2 max-lg:w-full h-[350px] bg-gray-800 overflow-hidden cursor-pointer"
              onClick={() => { setIsOpen(true), setVideo(mediaLibrarySection?.MediaVideoFile?.url) }}
            >
              {
                mediaLibrarySection?.MediaThumbImage?.url &&
                <Image
                  src={mediaLibrarySection?.MediaThumbImage?.url}
                  alt={mediaLibrarySection?.MediaThumbImage?.alt}
                  fill
                  className="object-cover"
                />
              }
              {/* Play button overlay */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <Image
                  src={"/images/news_video_icon.png"}
                  alt="Play Icon"
                  width={62}
                  height={62}
                  className='max-sm:w-[49px] max-sm-[49px]'
                  priority
                />
              </div>
            </div>

            {/* Right side cards */}
            <div className="w-1/2 flex gap-6 max-lg:w-full max-lg:flex max-lg:justify-between max-lg:gap-6">
              {/* Logo Download */}
                <div
                  className="relative w-[calc(50%-24px)] max-lg:w-1/2 bg-white flex border border-[#D9D9D9] flex-col justify-center items-center overflow-hidden"
                  onMouseEnter={() => setHovered(true)}
                  onMouseLeave={() => setHovered(false)}
                >
                  <div className="relative w-full h-[220px] max-sm:h-[130px] flex items-center justify-center">
                    <Image
                      src="/images/media_library_02.jpg"
                      alt="Eveready Logo"
                      fill
                      className="w-full object-cover h-auto transform transition-transform duration-500 ease-in-out hover:scale-110"
                    />
                  </div>
                  <div className="w-full p-4">
                    <h3 className="text-[18px] max-sm:text-[14px] text-black font-bold leading-[150%] tracking-[-2%] mb-1">
                      {mediaLibrarySection?.mediaLibraryNewsList[0]?.mediaSectionTitle}
                    </h3>
                    <h6 className="text-[16px] max-sm:text-[13px] text-black font-normal leading-[150%] tracking-[-2%]">
                      {mediaLibrarySection?.mediaLibraryNewsList[0]?.mediaSectionDescription}
                    </h6>
                  </div>

                  {/* Download footer */}
                  <motion.a
                    href={mediaLibrarySection?.mediaLibraryNewsList[0]?.mediaPdf?.url}
                    target="_blank"
                    initial={{ y: "100%" }}
                    animate={{ y: hovered ? "0%" : "100%" }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute z-20 bottom-0 left-0 right-0 bg-[#EE1C25B2] backdrop-blur-[6px] text-white text-[18px] max-xl:text-[16px] font-bold leading-[100%] py-9 px-7 max-xl:px-4 flex items-center justify-center gap-6 max-lg:hidden"
                  >
                    <span>Download PDF</span>
                    <Image
                      src="/images/long_arrow_white.svg"
                      alt="Arrow"
                      width={43}
                      height={14}
                    />
                  </motion.a>
                  <Link
                            href={mediaLibrarySection?.mediaLibraryNewsList[0]?.mediaPdf?.url}
target="_blank"
                            className="w-full z-30 absolute inset-0 cursor-pointer text-[0px] hidden max-xl:block"
                        >

                            &nbsp;
                        </Link>
                </div>
              {/* News Card */}
                <div
                  className="relative w-[calc(50%-24px)] max-lg:w-1/2 bg-white flex flex-col justify-center items-center overflow-hidden"
                  onMouseEnter={() => setHoveredtwo(true)}
                  onMouseLeave={() => setHoveredtwo(false)}
                >
                  <div className="relative w-full h-full max-sm:h-[130px]">
                    {
                      mediaLibrarySection?.mediaLibraryNewsList[1]?.mediaImage?.url &&
                      <Image
                        src={mediaLibrarySection?.mediaLibraryNewsList[1]?.mediaImage?.url}
                        alt={mediaLibrarySection?.mediaLibraryNewsList[1]?.mediaImage?.alt}
                        fill
                        className="w-full object-cover h-auto transform transition-transform duration-500 ease-in-out hover:scale-110"
                      />
                    }
                  </div>
                  <div className="p-4 w-full relative z-10 text-black bg-[#FFFFFFCC] backdrop-blur-[6px]">
                    <p className="text-[12px] max-sm:text-[10px] font-normal leading-[150%] italic text-left mb-1">
                      {mediaLibrarySection?.mediaLibraryNewsList[1]?.mediaSectionTitle}
                    </p>
                    <h3 className="text-[16px] max-sm:text-[14px] font-normal leading-[150%] text-left">
                      {mediaLibrarySection?.mediaLibraryNewsList[1]?.mediaSectionDescription}
                    </h3>
                  </div>

                  {/* Explore footer */}
                  <motion.a
                    href={mediaLibrarySection?.mediaLibraryNewsList[1]?.mediaPdf?.url}
                    target="_blank"
                    initial={{ y: "100%" }}
                    animate={{ y: hoveredtwo ? "0%" : "100%" }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="absolute z-20 bottom-0 left-0 right-0 bg-[#EE1C25B2] backdrop-blur-[6px] text-white text-[18px] max-xl:text-[16px] font-bold leading-[100%] py-9 px-7 max-xl:px-4 flex items-center justify-center gap-6 max-lg:hidden"
                  >
                    <span>Explore More</span>
                    <Image
                      src="/images/long_arrow_white.svg"
                      alt="Arrow"
                      width={43}
                      height={14}
                    />
                  </motion.a>
                   <Link
                            href={mediaLibrarySection?.mediaLibraryNewsList[1]?.mediaPdf?.url}
target="_blank"
                            className="w-full z-30 absolute inset-0 cursor-pointer text-[0px] hidden max-xl:block"
                        >

                            &nbsp;
                        </Link>
                </div>
            </div>
          </div>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            onClick={() => setIsOpen(false)}
          >
            {/* Modal content */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative bg-white text-black w-full max-w-[884px] aspect-video p-8 max-lg:p-4 z-50 border-4 border-[#EE1C25] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <span className="transition-transform duration-500 hover:-rotate-180">
                  ✕
                </span>
              </button>

              {/* Modal Body */}
              <div className="w-full h-full flex items-center justify-center">
              
                  <iframe
                    src={video}
                    className="w-full h-full min-h-[422px] max-md:min-h-[320px] max-sm:min-h-[190px]"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    aspect-video
                  ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section >
  );
}
