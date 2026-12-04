import Image from "next/image";
import React from "react";

interface CardProps {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: string;
  className?: string;
}

const CardSlider: React.FC<CardProps> = ({
  imageSrc,
  imageAlt,
  title,
  description,
  className,
}) => {
  return (
    <div
      className={`group bg-white border border-[#A3A3A3] p-5 mx-2 max-lg:mx-0 flex flex-col justify-between gap-4 transition-colors duration-300 hover:bg-[#2A2A2A] ${className} h-[373px] max-lg:h-[340px] max-md:h-[320px] max-sm:h-[250px]`}
    >
      <div className="flex flex-col items-start gap-4 flex-1">
        {/* Image */}
        <div className="flex w-full">
          <Image
            src={imageSrc}
            width={80}
            height={80}
            alt={imageAlt}
            className="max-md:w-[60px] max-md:h-[60px]"
          />
        </div>

        {/* Title */}
        <h3 className="font-inter font-black italic text-[20px] max-md:text-[18px] leading-[100%] capitalize text-[#EE1C25]">
          {title}
        </h3>

        {/* Description */}
        <p className="font-inter font-normal text-[18px] max-lg:text-[16px] max-sm:text-[14px] leading-[168%] max-lg:leading-[128%] tracking-[-0.02em] text-black group-hover:text-[#DFDFDF] transition-colors duration-300 line-clamp-5">
          {description}
        </p>
      </div>
    </div>
  );
};

export default CardSlider;
