"use client";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";

export default function SolarSection() {
  const icons = [
    { icon: "/images/high_efficiency_icon.svg", text: "High Efficiency" },
    { icon: "/images/ip66_icon.svg", text: "IP 66" },
    { icon: "/images/ik08_icon.svg", text: "IK 08" },
    { icon: "/images/energy_efficient_icon.svg", text: "Energy Efficient" },
  ];

  return (
    <div className="flex flex-col gap-10 items-center w-full relative">
      {/* Section Container */}
      <div className="w-full relative z-10 max-w-[950px] mx-auto  px-[30px]">
        {/* Heading */}
        <motion.h3
          className="text-[26px] font-bold leading-[150%] tracking-[-2%] mb-4 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true, amount: 0.3 }}
        >
          Integrated Solar Street Light
        </motion.h3>

        {/* Icons Row */}
        <div className="grid max-w-[780px] mx-auto grid-cols-4 max-md:grid-cols-2 items-center justify-center gap-15 pt-50">
          {icons.map((item, i) => (
            <motion.div
              key={i}
              className="flex flex-col items-center justify-center text-center"
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="w-full text-center"
              >
                <Image
                  src={item.icon}
                  alt={item.text}
                  width={63}
                  height={63}
                  className="object-cover mx-auto"
                  priority
                  quality={100}
                />
              </motion.div>
              <motion.span
                className="ml-2 text-white text-lg font-medium"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                viewport={{ once: true }}
              >
                {item.text}
              </motion.span>
            </motion.div>
          ))}
        </div>

        {/* Paragraph */}
        <motion.p
          className="text-[20px] max-md:text-[16px] max-md:px-[30px] font-normal leading-[124%] tracking-[-4%] pt-20 text-white text-center"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true, amount: 0.2 }}
        >
          New solar street lights with integrated panels and maintenance-free lithium batteries.
          Features high-efficiency LEDs with optics for precise light control. Housed in aluminum
          for better heat dissipation and LED life. Enhanced with optional PIR motion detectors for
          extended battery life.
        </motion.p>

        
      </div>
      {/* Background Image */}
                <div className="w-full bg-[#000] h-[110px]">
                    <Image
                        src="/images/solar_light_bg.jpg"
                        alt=""
                        fill
                        className="object-cover block"
                        priority
                        quality={100}
                    />
                </div>
    </div>
  );
}
