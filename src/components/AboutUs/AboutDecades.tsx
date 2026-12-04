"use client";
import { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import LexicalViewer from "../common/LexicalViewer";

export default function ThreeDecadesSection({ threeDecadesSection, aboutVideoSlider }: any) {
  const videos = aboutVideoSlider;

  const sliderRef = useRef<Slider>(null);
  const [isAutoplay, setIsAutoplay] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const updateDotClasses = () => {
    const dots = document.querySelectorAll(".slick-dots li");
    dots.forEach((dot, index) => {
      if (dot.classList.contains("slick-active")) {
        if (isAutoplay) dot.classList.add("active-autoplay-dot");
        else dot.classList.remove("active-autoplay-dot");
      }
    });
  };

  useEffect(() => {
    updateDotClasses();
  }, [isAutoplay, activeIndex]);

  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    arrows: false,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: isAutoplay,
    autoplaySpeed: 3000,
    beforeChange: (_: number, next: number) => setActiveIndex(next),
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ],
    appendDots: (dots: React.ReactNode) => (
      <div className="mt-6 flex justify-center items-center gap-4">
        {/* Play / Pause Button */}
        <button
          className="p-0 cursor-pointer"
          onClick={() => {
            if (!isAutoplay) sliderRef.current?.slickPlay();
            else sliderRef.current?.slickPause();
            setIsAutoplay(!isAutoplay);
          }}
        >
          <Image
            src={isAutoplay ? "/images/slider_pause.svg" : "/images/slider_play.png"}
            alt={isAutoplay ? "Pause" : "Play"}
            width={44}
            height={44}
            className="shadow-sm rounded-full"
          />
        </button>

        {/* Dots */}
        <ul className="flex justify-center h-9 rounded-full items-center bg-[#7A7A7A] px-3 py-2">
          {dots}
        </ul>
      </div>
    ),
    customPaging: (i: number) => (
      <div
        className={`w-[11px] h-[11px] max-sm:w-[9px] max-sm:h-[9px] rounded-full transition ${activeIndex === i && isAutoplay ? "bg-[#EE1C25] active-autoplay" : "bg-white"
          }`}
      />
    ),
  };

  const [videoUrl, setVideoUrl] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = (url: any) => {
    setVideoUrl(url);
    setIsOpen(true);
  };

  return (
    <>
      <section className="w-full bg-white py-16 px-13 max-md:px-5 flex justify-center richTextSection">
        <div className="w-full">
          {/* Top Section */}
          <div className="flex flex-row max-xl:flex-col gap-10 max-md:gap-5 mb-12">
            <div className="flex flex-col w-[500px] max-xl:w-full">
              <h2 className="text-[70px] max-md:text-[35px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5">
                {threeDecadesSection?.sectionHeadingOne}
              </h2>
              <h3 className="text-[40px] max-md:text-[25px] font-light uppercase italic leading-[94%] tracking-[-4%] text-black">
                {threeDecadesSection?.sectionHeadingTwo}
              </h3>
            </div>

            <div className="flex-1">
              <div className="flex flex-col space-y-4 text-[20px] max-md:text-[15px] font-normal leading-[124%] tracking-[-4%] text-black mb-5">
                <LexicalViewer value={threeDecadesSection?.sectionDescription} />
              </div>
            </div>
          </div>

          {/* Video Slider */}
          <Slider ref={sliderRef} {...settings}>
            {videos.map((video: any, index: number) => (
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

                  {/* Play Button Overlay */}
                  <div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 cursor-pointer"
                    onClick={() => handleOpen(video?.videoLink || video?.video?.url)}
                  >
                    <Image src="/images/play.svg" alt={video.videoTitle} width={80} height={80} />
                  </div>

                  <p className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 text-white font-light text-sm px-2 py-3">
                    {video?.videoTitle}
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>

        <style jsx global>{`
          .slick-slider {
          width: 100%;
        }
        .slick-list {
          overflow: hidden;
        }
        .slick-track {
          display: flex !important;
          gap: 10px;
        }
        .slick-slide {
          height: auto !important;
        }
          .slick-dots { display: flex; justify-content: center; align-items: center; gap:10px; bottom: -50px !important; }
        .slick-dots li {
          margin: 0 1px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
          
        .slick-dots li button {
          padding: 0;
          width: 100%;
          height: 100%;
        }
        .slick-dots li button:before {
          content: none !important;
        }
        .active-autoplay-dot{
        width:96px !important;
        transition: all 0.3s ease;
        }
        .active-autoplay {
          width:96px !important;
          transition: all 0.3s ease;
        }
        `}</style>
      </section>

      {/* Popup Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-[9999] bg-[#000000a8] flex items-center justify-center">
          <div
            className="relative bg-white text-black w-[75%] max-lg:w-[95%] p-8 max-lg:p-4 z-50 border-4 border-[#EE1C25] overflow-hidden aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <iframe
              width="100%"
              height="100%"
              src={`${videoUrl}?autoplay=1`}
              title="YouTube video player"
              allow="autoplay; encrypted-media"
              allowFullScreen
            />

            <button
              className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
              onClick={() => setIsOpen(false)}
            >
              <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">✕</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
}
