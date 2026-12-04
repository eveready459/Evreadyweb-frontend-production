"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";

export default function SectionLoader() {
  // const [loading, setLoading] = useState(true);
  const [fadeOut, setFadeOut] = useState(false);

  // useEffect(() => {
  //   const timer = setTimeout(() => {
  //     setFadeOut(true);
  //     setTimeout(() => setLoading(false), 500);
  //   }, 800);

  //   return () => clearTimeout(timer);
  // }, []);

  // if (!loading) return null;

  return (
    <div
      className={`absolute w-full h-full flex items-center justify-center bg-[#ffffffe3] transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      } z-[9999]`}
    >
      <div className="relative">
        <Image
          src="/logo.svg"
          alt="Logo"
          width={110}
          height={80}
          className="relative z-10 rounded-[50%/50%] shadow-[0_0_10px_2px_red] animate-[pulse_1.5s_ease-in-out_infinite]"
          priority
        />
      </div>
    </div>
  );
}
