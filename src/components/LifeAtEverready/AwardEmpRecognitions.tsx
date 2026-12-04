"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

type AwardImageProps = {
  src: string;
  alt: string;
  name: string;
};

const AwardImage = ({ src, alt, name }: AwardImageProps) => {
  return (
    <div className="relative group">
      <div className="opacity-100">
        <Image
          src={src}
          alt={alt}
          width={350}
          height={232}
          className="object-cover w-full"
          quality={100}
        />
      </div>

      <div className="absolute bottom-0 left-0 w-full px-0 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out">
        <div className="bg-[#EE1C25] w-full flex items-center justify-center relative z-10 text-white text-base px-6 py-3 cursor-pointer font-semibold text-[14px] max-md:!text-[12px]">
          {name}
        </div>
      </div>
    </div>
  );
};

interface AwardEmpRecognitionsProps {
  titleParts: { part1: string; part2: string; highlight: string };
  description: string;
  images: { src: string; name: string }[];
}

const AwardEmpRecognitions = ({
  data
}: any) => {
  const [visibleCount, setVisibleCount] = useState(8);

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 4);
  };

  return (
    <section id="rewards" className="w-full relative overflow-hidden bg-white py-15 px-10 max-md:px-[20px] max-md:py-10 max-md:pt-0">
      <div className="relative z-10 flex flex-row items-start gap-10 max-lg:gap-4 max-lg:flex-col max-md:gap-5">
        <motion.div 
        initial={{ opacity: 0, x: -40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="flex flex-col">
          <span className="text-[50px] font-light italic uppercase leading-[105%] tracking-[-3%] max-xl:text-[40px] max-lg:text-[34px]">
            {data?.headingOne}
          </span>
          <span className="text-[50px] font-light italic uppercase leading-[105%] tracking-[-3%] max-xl:text-[40px] max-lg:text-[34px]">
            {data?.headingTwo}
          </span>
          <span className="text-[50px] font-extrabold italic uppercase text-[#EE1C25] leading-[105%] tracking-[-3%] max-xl:text-[40px] max-lg:text-[34px] ">
            {data?.headingThree}
          </span>
        </motion.div>

        <motion.div 
        initial={{ opacity: 0, x: 40 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        viewport={{ once: false, amount: 0.3 }}
        className="flex-1 mb-4">
          <p className="font-normal text-[18px] leading-[168%] tracking-[-0.02em] text-black max-xl:text-[16px] max-md:text-[14px]">
            {data?.description}
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-4 max-xl:grid-cols-3 gap-4 max-md:gap-2 max-sm:gap-1 mt-6 max-md:grid-cols-2">
        {data?.awardImages.slice(0, visibleCount).map((item:any, idx:number) => (
          <AwardImage
            key={idx}
            src={item?.image?.url}
            alt={item?.image?.alt}
            name={item?.name}
          />
        ))}
      </div>

      {visibleCount < data?.awardImages.length && (
        <div className="flex justify-center mt-8">
          <div
            onClick={handleLoadMore}
            className="flex items-center cursor-pointer hover:opacity-80 transition-opacity"
          >
            <Image
              src="/images/Arrow 2.svg"
              width={30}
              height={30}
              alt="arrow left"
              className="max-md:w-[24px]"
            />
            <button className="text-[#EF3E40] font-bold text-[18px] sm:text-[16px] max-md:text-[14px] px-5 max-md:px-3 cursor-pointer">
              Load More
            </button>
            <Image
              src="/images/Arrow 1.svg"
              width={30}
              height={30}
              alt="arrow right"
              className="max-md:w-[24px]"
            />
          </div>
        </div>
      )}
    </section>
  );
};

export default AwardEmpRecognitions;
