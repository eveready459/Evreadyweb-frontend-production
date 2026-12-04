"use client";
import React, { useState, useRef, useEffect } from "react";
import Slider from "react-slick";
import Image from "next/image";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { motion } from "framer-motion";

export default function SafetySiren() {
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

  const settings = {
    dots: true,
    arrows: false,
    infinite: false,
    autoplay: false,
    autoplaySpeed: 5000,
    speed: 1000,
    waitForAnimate: true,
    fade: false,
    beforeChange: (_: number, next: number) => {
      setCurrentSlide(next);
      if (isPlaying && audioRef.current) {
        setIsPlaying(false);
        setPlayGif(false);
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    },
  };

  return (
    <section className="relative w-full batteries_banner">
      <Slider {...settings} className="relative SafetySiren_slider">
        {/* -------- Slide 1 -------- */}
        <div className="relative w-full h-[830px] batteries_h SafetySiren_h">
          <div
            className="w-full h-full bg-cover bg-center px-25 max-2xl:px-15 max-xl:px-10 max-md:px-5 pt-[70px] flex flex-wrap items-center justify-between max-lg:items-baseline"
            style={{
              backgroundImage: "url('/images/siren-torch-video-bg-new.png')",
            }}
          >
            <div className="flex flex-wrap relative w-full">
              <div className="w-1/2 max-md:w-full text-white h-full flex flex-wrap max-lg:pt-10 max-md:justify-center">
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
                      className="text-[56px] max-2xl:text-[44px] max-xl:text-[34px] max-lg:text-[26px] leading-none tracking-[-3%] font-light italic uppercase mb-0"
                    >
                      A Safety{" "}
                      <strong className="font-extrabold">Siren that</strong>
                    </motion.h3>

                    <motion.h2
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                        delay: 0.2,
                      }}
                      viewport={{ once: false, amount: 0.3 }}
                      className="text-[141px] max-2xl:text-[110px] max-xl:text-[80px] max-lg:text-[50px] leading-none tracking-[-3%] font-extrabold italic uppercase mt-[-15px] max-xl:mt-[-5px] mb-[-25px] max-xl:mb-[-15px] max-lg:mb-[-5px]"
                    >
                      speaks
                    </motion.h2>

                    <motion.h2
                      initial={{ opacity: 0, y: 100 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                        delay: 0.2,
                      }}
                      viewport={{ once: false, amount: 0.3 }}
                      className="text-[141px] max-2xl:text-[110px] max-xl:text-[80px] max-lg:text-[50px] leading-none tracking-[-3%] font-extrabold italic uppercase pl-15"
                    >
                      volume
                    </motion.h2>

                    <button
                      type="button"
                      onClick={handleButtonClick}
                      className="font-normal italic !text-[26px] max-2xl:!text-[22px] max-xl:!text-[18px]  max-md:!text-[14px] max-sm:!px-5 leading-[98%] tracking-[-3%] text-center uppercase btn_red !py-4 mt-15 max-2xl:mt-10 max-md:mx-auto"
                    >
                      {isPlaying
                        ? "Click to stop the chain"
                        : "Click to pull the chain"}
                    </button>
                  </div>

                  <div className="absolute bottom-[-50px] max-lg:bottom-[-30px] left-[-30px] max-lg:left-[-10px]">
                    <img
                      key={playGif ? "gif" : "png"}
                      src={
                        playGif
                          ? "/images/sound-play-vd.gif"
                          : "/images/sound-play-vd.png"
                      }
                      alt="Sound"
                      className="w-[370px] max-xl:w-[270px] max-lg:w-[230px] h-auto cursor-pointer"
                      onClick={() => setPlayGif(!playGif)}
                    />
                  </div>
                </div>
              </div>

              <p className="text-[14px] max-md:text-[10px] absolute right-[20px] max-lg:right-0 bottom-[-40px] max-lg:bottom-[-100px] text-[#D9D9D9] max-md:text-center max-md:left-[20px] max-md:bottom-25 z-20 max-md:hidden">
                <strong>Note:</strong> Please set the volume to maximum to
                accurately check how loud it is.
              </p>
            </div>

            <div className="w-1/2 max-md:w-full max-w-[700px] max-2xl:max-w-[640px] max-xl:max-w-[550px] max-md:max-w-[320px] absolute right-0 bottom-0">
              <div className="relative">
                <div className="relative z-10">
                  <Image
                    src={"/images/hand1.png"}
                    alt="Sound"
                    priority
                    width={758}
                    height={653}
                    className="w-[758px] h-auto"
                    quality={100}
                  />
                </div>

                <motion.div
                  className="absolute top-[-30px] max-md:top-[-20px] left-[80px] max-xl:left-[50px] max-lg:left-[35px]"
                  animate={
                    isPlaying
                      ? {
                          x: [0, 30, 30],
                          rotate: [0, 2, -2, 0],
                        }
                      : { x: 0, rotate: 0 }
                  }
                  transition={
                    isPlaying
                      ? {
                          x: { duration: 0.7, ease: "easeOut" },
                          rotate: {
                            repeat: Infinity,
                            duration: 2,
                            ease: "easeInOut",
                          },
                        }
                      : { duration: 0.5, ease: "easeOut" }
                  }
                  style={{ transformOrigin: "0% 50%" }}
                >
                  <Image
                    src={"/images/hand2-new.png"}
                    alt="Hand Movement"
                    priority
                    width={798}
                    height={339}
                    className="w-[550px] h-auto"
                    quality={100}
                  />
                </motion.div>
              </div>
              <audio
                ref={audioRef}
                src="/audio/siren-sound.mp3"
                preload="auto"
                loop
              />
            </div>
          </div>
        </div>

        {/* -------- Slide 2 -------- */}
        {/* <div className="relative w-full h-[830px] batteries_h SafetySiren_h">
          <div
            className="w-full h-full bg-cover bg-center flex items-start px-25 max-2xl:px-15 max-xl:px-10 max-md:px-5 pt-[70px]"
            style={{
              backgroundImage: "url('/images/siren-torch-bg-2.png')",
            }}
          >
            <div className="text-white max-w-[755px] max-2xl:max-w-[690px] max-xl:max-w-[535px] max-lg:max-w-[100%] h-full flex flex-nowrap flex-col justify-between">
              <div className="flex flex-wrap flex-col justify-center max-xl:justify-start max-md:justify-start h-full">
                <div>
                  <motion.h4
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut",
                      delay: 0.2,
                    }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[32px] max-xl:text-[28px] max-lg:text-[24px] leading-none tracking-[-3%] font-normal italic uppercase mb-1 text-[#D9D9D9]"
                  >
                    With the
                  </motion.h4>

                  <motion.h2
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut",
                      delay: 0.2,
                    }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[54px] max-xl:text-[44px] max-lg:text-[34px] leading-none tracking-[-3%] font-extrabold italic uppercase text-[#EE1C25] mb-2"
                  >
                    power of hope
                  </motion.h2>

                  <motion.h4
                    initial={{ opacity: 0, y: 100 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      ease: "easeOut",
                      delay: 0.2,
                    }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="text-[32px] max-xl:text-[28px] max-lg:text-[24px] leading-none tracking-[-3%] font-normal italic uppercase mb-4 text-[#D9D9D9]"
                  >
                    Brighten The Future Of Unprivileged Kids.
                    <strong className="block">
                      For every 20 taps we donate 1 study kit.
                    </strong>
                  </motion.h4>

                  <p className="font-normal normal text-[14px] leading-[150%] tracking-[-2%] text-[#D9D9D9]">
                    <strong>Instruction:</strong> Lorem ipsum dolor sit amet,
                    consectetur adipiscing elit. Mauris volutpat neque at odio
                    semper porta. Sed rhoncus lacinia nibh ac convallis. Fusce
                    rhoncus purus eget vestibulum luctus.
                  </p>

                  <button
                    type="button"
                    className="font-normal italic !text-[26px] max-2xl:!text-[22px] max-xl:!text-[18px]  max-md:!text-[14px] max-sm:!px-5 leading-[98%] tracking-[-3%] text-center uppercase btn_red !py-4 mt-15 max-2xl:mt-10"
                  >
                    Every tap counts. Start tapping
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div> */}
      </Slider>
    </section>
  );
}
