"use client";
import Breadcrumbs from "../common/Breadcrumbs";
import { useEffect, useRef, useState } from "react";

export default function LifeAtEvereadyBanner({
  data,
}: {
  data: {
    desktop: { url: string; alt: string };
    mobile: { url: string; alt: string };
    headingOne: string;
    video: { url: string; alt: string };
  };
}) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      {
        threshold: 0.5,
      }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  const handleVolumeToggle = () => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = !video.muted;
    setIsMuted(video.muted);
  };

  return (
    <>
      <section className="relative w-full h-full">
        <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#C2C2C2] italic max-md:px-[20px]">
          <Breadcrumbs />
        </div>

        <div className="text-[#C2C2C2] w-full relative z-10">
          <div className="relative w-full BannerBatterySubPage life_at_evready_video">

            {/* Desktop / Mobile Image (commented as-is) */}
            {/*
            <div className="relative w-full BannerBatterySubPage life_at_evready_video">

            {data?.desktop?.url && (
              <Image
                src={data?.desktop?.url}
                alt={data?.desktop?.alt}
                priority
                fill
                className="object-cover max-md:hidden block"
                quality={100}
              />
            )}
            {data?.mobile?.url && (
              <Image
                src={data?.mobile?.url}
                alt={data?.mobile?.alt}
                priority
                fill
                className="object-cover max-md:block hidden"
                quality={100}
              />
            )}
            */}
            
            {/* VIDEO */}
            <video
              ref={videoRef}
              src={data?.video?.url}
              className="object-cover w-full h-full"
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
            >
              Your browser does not support the video tag.
            </video>

            {/* 🔊 Volume Button */}
            <button
              onClick={handleVolumeToggle}
              className="cursor-pointer absolute top-6 max-md:top-3 right-6 max-md:right-3 z-30 bg-black/60 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-black transition"
              aria-label="Toggle sound"
            >
              {isMuted ? (
                /* Muted Icon */
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M16 9L22 15M22 9L16 15"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M4 9H8L13 5V19L8 15H4V9Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </svg>
              ) : (
                /* Sound On Icon */
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M4 9H8L13 5V19L8 15H4V9Z"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M16 8C17.5 9.5 17.5 14.5 16 16"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 5C22 8 22 16 19 19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              )}
            </button>

            {/* Heading (commented as-is) */}
            {/*
            <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 text-left max-w-[90%] max-lg:max-w-full mx-auto px-3 max-md:bottom-[100px]">
              <motion.h1
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
                className="text-[56px] font-extrabold italic leading-[100%] uppercase max-xl:text-[46px] max-lg:text-[36px] max-md:text-[30px] text-[#ee1c25]"
              >
                {data?.headingOne}
                {data?.headingOne}
              </motion.h1>
            </div>
            */}
          </div>
        </div>
      </section>
    </>
  );
}
