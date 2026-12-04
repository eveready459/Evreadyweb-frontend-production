"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";

const CustomPrev = ({ onClick }: any) => (
  <button
    onClick={onClick}
    className="w-[49px] h-[49px] absolute -top-[88px] max-lg:-top-20 max-md:top-full right-[105px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[43%] max-md:translate-x-[-50%]"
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
    className="w-[49px] h-[49px] absolute -top-[88px] max-lg:-top-20 max-md:top-full right-[48px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[57%] max-md:translate-x-[-50%]"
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

export default function AlkalineUltimaVideoSlider({
  campaign,
}: {
  campaign: any;
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  const thumbnail = campaign?.thumbnailDesktop?.url || campaign?.thumbnailMobile?.url;
  const videoUrl = campaign?.videoLink || campaign?.video?.url
  return (
    <section className="w-full bg-black pt-10 max-lg:pt-10 pb-20 px-12 max-lg:px-5 relative max-md:p-0 max-md:pb-10">
      <div className="relative campaign_slider">
        <div className="pr-0 max-lg:pr-0 max-xl:mx-2 max-md:mx-0">
          <div className="relative w-full h-[480px] max-2xl:h-[480px] max-xl:h-[480px] campaigns_item">
            {thumbnail ? (
              <Image
                src={thumbnail}
                alt={campaign?.thumbnailDesktop?.alt || "campaign banner"}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gray-800 flex items-center justify-center text-white">
                No Thumbnail
              </div>
            )}

            <div className="absolute inset-0 flex justify-center items-center">
              {videoUrl && (
                <button
                  className="w-[100px] h-[100px] cursor-pointer max-xl:w-[80px] max-xl:h-[80px] flex items-center justify-center max-lg:w-[60px] max-lg:h-[60px] transition-all duration-300 hover:scale-110"
                  onClick={() => setIsModalOpen(true)}
                >
                  <Image
                    src="/images/video_play.png"
                    alt="Play Video"
                    width={100}
                    height={100}
                    priority
                  />
                </button>
              )}
            </div>
          </div>
        </div>

        {isModalOpen && videoUrl && (
          <div
            className="fixed inset-0 z-[9999] bg-[#000000a8] flex items-center justify-center"
            onClick={() => setIsModalOpen(false)}
          >
            <div
              className="relative bg-white text-black w-[75%] max-lg:w-[95%] p-8 max-lg:p-4 max-md:p-2 z-50 border-4 border-[#EE1C25] overflow-hidden aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              <iframe
                src={videoUrl}
                className="w-full h-full"
                allow="autoplay; encrypted-media"
                allowFullScreen
              ></iframe>
              <button
                className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                onClick={() => setIsModalOpen(false)}
              >
                <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
                  ✕
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
