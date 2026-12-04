"use client";
import { useState, useRef } from "react";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

export default function SoundTrade({ data }: any) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [playGif, setPlayGif] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const handleButtonClick = () => {
    if (!isPlaying) {
      setIsPlaying(true);
      setPlayGif(true);
      if (audioRef.current) {
        audioRef.current.currentTime = 0;
        audioRef.current.play();
      }
    } else {
      setIsPlaying(false);
      setPlayGif(false);
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    }
  };

  return (
    <section className="relative w-full batteries_banner bg-black py-25">
      <div className="relative w-full">
        <div className="w-full h-full bg-cover bg-center px-25 max-2xl:px-15 max-xl:px-10 max-md:px-5 flex flex-wrap items-center justify-between max-lg:items-baseline">
          <div className="flex flex-wrap relative w-full">
            <div className="w-[650px] max-2xl:w-[550px] max-xl:w-[450px] max-lg:w-[350px] max-md:w-full text-white h-full flex flex-wrap max-md:justify-center">
              <div className="relative">
                <div className="relative z-10">
                  <motion.h3
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut",
                      delay: 0.2,
                    }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[70px] max-2xl:text-[60px] max-xl:text-[55px] max-lg:text-[45px] max-sm:text-[35px] leading-none tracking-[-3%] font-black italic uppercase mb-0 text-[#EE1C25] max-md:mb-5"
                  >
                    {data?.heading}
                  </motion.h3>
                </div>

                <div className="absolute -bottom-full left-0 max-md:hidden">
                  <img
                    key={playGif ? "gif" : "png"}
                    src={playGif ? data?.videoGif?.url : data?.videoPng?.url
                    }
                    alt="Sound"
                    className="w-[370px] max-xl:w-[270px] max-lg:w-[230px] h-auto cursor-pointer opacity-[30%]"
                    onClick={() => setPlayGif(!playGif)}
                  />
                </div>
              </div>
            </div>
            <div className="flex-1">
              <div className="relative">
                <motion.h2
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  viewport={{ once: true }}
                  className="text-[40px] max-xl:text-[30px] max-sm:text-[28px] font-light uppercase italic leading-[94%] tracking-[-4%] text-white mb-5"
                >
                  {data?.headingOne}
                  <br />
                  {data?.headingTwo}

                </motion.h2>
                <p className="text-[20px] max-lg:text-[18px] max-sm:text-[16px] font-normal leading-[124%] tracking-[-4%] text-white mb-5 max-w-[700px]">
                  {data?.paragraphOne}
                </p>
                <p className="text-[20px] max-lg:text-[18px] max-sm:text-[16px] font-normal leading-[124%] tracking-[-4%] text-white mb-5 max-w-[700px]">
                  {data?.paragraphTwo}
                </p>
                <button
                  type="button"
                  onClick={handleButtonClick}
                  className="font-normal italic !text-[26px] max-2xl:!text-[22px] max-xl:!text-[18px]  max-md:!text-[14px] max-sm:!px-5 leading-[98%] tracking-[-3%] text-center uppercase btn_red !py-4 mt-15 max-2xl:mt-10 max-md:z-10"
                >
                  {isPlaying
                    ? data?.stop
                    : data?.play}
                </button>
                <div className="absolute bottom-[-80px] right-0 hidden max-md:block max-sm:bottom-[-40%] max-sm:left-0">
                  <img
                    key={playGif ? "gif" : "png"}
                    src={playGif ? data?.videoGif?.url : data?.videoPng?.url}
                    alt="Sound"
                    className="w-[370px] max-xl:w-[270px] max-lg:w-[230px] h-auto cursor-pointer opacity-[30%] max-sm:mx-auto"
                    onClick={() => setPlayGif(!playGif)}
                  />
                </div>
              </div>
            </div>
          </div>
          <audio
            ref={audioRef}
            src={data?.audio?.url}
            preload="auto"
            loop
          />
        </div>
      </div>
    </section>
  );
}
