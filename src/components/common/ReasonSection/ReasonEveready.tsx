'use client';
import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';

type ContentProps = {
  data: any;
};

export default function ReasonEveready({ data }: ContentProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkScreen = () => setIsMobile(window.innerWidth <= 768);
    checkScreen();
    window.addEventListener('resize', checkScreen);
    return () => window.removeEventListener('resize', checkScreen);
  }, []);

  return (
    <section className="bg-white pt-20 pb-14 px-4 max-md:pt-10 max-md:px-2">
      <div className="max-2xl:max-w-[1280px] max-w-[1440px] mx-auto flex flex-col items-center lg:flex-row gap-4">
        <div className="w-full lg:w-1/4 flex-shrink-0">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: false, amount: 0.5 }}
            className="text-[50px] max-xl:text-[35px] max-lg:text-[31px] leading-[91%] max-md:leading-[36px] tracking-[-2%] font-normal italic text-[#FF0000] uppercase max-lg:max-w-[50%] max-sm:max-w-full max-lg:mx-auto max-lg:mb-3 max-md:mb-2 max-lg:text-center ">
            {data?.heading1} <span className="text-black max-lg:text-[34px] block">{data?.heading2}</span>
          </motion.h2>
        </div>

        <div className="flex flex-1 flex-wrap gap-2 justify-end">
          {data?.reasonComponents.map((item: any, index: number) => {
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: "easeOut", delay: index > 3 ? 0 : index * 0.3, }}
                viewport={{ once: true, amount: 0.1 }}
                onClick={() => setActiveIndex(index)}
                className={`flex flex-col justify-between relative bg-gray-100 text-center p-7 max-2xl:p-6 max-xl:p-5 max-md:px-5 max-md:py-8 transition-all duration-700 ease-in-out cursor-pointer overflow-hidden ${isActive
                    ? 'relative w-[380px] h-[400px] max-xl:w-[320px] max-lg:w-[300px] max-md:h-auto max-md:w-full items-start'
                    : 'relative w-[162px] max-2xl:w-[125px] max-xl:w-[93px] max-lg:w-[100px] h-[400px] max-md:w-full max-md:h-[100px] max-md:flex-row-reverse items-center'
                  }`}
              >
                {/* Image */}
                {item?.image?.url && (
                  <Image
                    src={
                      isActive && item?.activeGif
                        ? `${item?.activeGif?.url}`
                        : `${item?.image?.url}`
                    }
                    alt={item?.image?.alt}
                    width={140}
                    height={140}
                    className={`transition-all duration-500 ${isActive
                        ? 'w-[120px] h-auto max-lg:w-[110px] max-lg:h-[110px] max-md:w-[100px] max-md:h-[100px] mb-4 max-md:mb-8'
                        : 'w-[90px] h-auto mb-0 max-lg:w-[70px] max-lg:h-[70px] max-md:w-[50px] max-md:h-[50px]'
                      }`}
                  />
                )}

                <div>
                  <motion.h3
                    initial={false}
                    animate={{
                      rotate: isActive ? 0 : -90,
                      y: isActive ? 0 : '50%',
                    }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                    className={`text-[34px] max-xl:text-[24px] font-bold leading-[80%] max-md:leading-[100%] uppercase text-[#c1c1c1] origin-left text-left ${isActive
                        ? 'leading-[1] text-left mb-5 max-md:leading-[100%] max-md:text-[24px] max-md:!transform-none max-w-[100%]'
                        : 'w-[260px] max-md:w-[200px] max-w-[260px] absolute max-md:static max-md:!transform-none left-[50%] bottom-[20px] mb-[0] max-md:mb-0 max-md:rotate-0 max-md:text-[24px]'
                      }`}
                  >
                    {item.reasonHeading}
                  </motion.h3>

                  <AnimatePresence>
                    {isActive && (
                      <motion.p
                        key="content"
                        initial={
                          isMobile
                            ? { y: -20, opacity: 0 }
                            : { x: 80, opacity: 0 }
                        }
                        animate={{ x: 0, y: 0, opacity: 1 }}
                        exit={
                          isMobile
                            ? { y: -20, opacity: 0 }
                            : { x: 80, opacity: 0 }
                        }
                        transition={{ duration: 0.5, ease: 'easeOut' }}
                        className="text-sm leading-[23px] tracking-[0] text-left font-normal text-[#2E2E2E] w-[332px] max-xl:w-full"
                      >
                        {item?.reasonDescription}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
