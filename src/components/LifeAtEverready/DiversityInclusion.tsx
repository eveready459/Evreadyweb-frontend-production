"use client";
import Image from "next/image";
import { motion } from "framer-motion";

interface ContentBoxProps {
  items: {
    item: {
      item: string,
      id:string
    }[]
  };
  className?: string;
}

const ContentBox = ({ items, className = "" }:any) => {
  return (
    <div className={`bg-[#333333] text-white p-6 flex-1 ${className}`}>
      <ul className="list-disc list-inside space-y-2">
        {items?.map((item:any, index:number) => (
          <li key={index} className="text-[16px] max-md:text-[14px] font-normal leading-[165%]">
            {item?.item}
          </li>
        ))}
      </ul>
    </div>
  );
};

interface DiversityInclusionProps {
  heading?: string;
  subheading?: string;
  descrption?: string;
  leftContent: (string | React.ReactNode)[];
  rightContent: (string | React.ReactNode)[];
  leftImageSrc?: string;
  rightImageSrc?: string;
}

const DiversityInclusion = ({ data }: any) => {
  return (
    <section id="diversity" className="w-full bg-white px-12 max-2xl:px-10 max-xl:px-8 max-lg:px-6 max-md:px-4 max-sm:px-3 relative">
      <h2 className="text-[#EE1C25] font-normal italic text-[50px] max-2xl:text-[42px] max-xl:text-[38px] max-lg:text-[36px] max-md:text-[34px] leading-[100%] tracking-[-0.03em] text-center uppercase">
        {data?.heading} <br />
        {data?.subheading}
      </h2>

      <div className="px-20 max-2xl:px-16 max-xl:px-12 max-lg:px-8 max-md:px-4 max-sm:px-3">
        <p className="font-normal text-[18px] max-lg:text-[16px] max-md:text-[14px] leading-[165%] text-center mt-6">
          {data?.description}
        </p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mt-8 items-stretch">
        {
          data?.content.map((item: any, index: number) => (
            <div className="flex-1 flex flex-col" key={index}>
              {
                item?.image?.url &&
                <Image
                  src={item?.image?.url}
                  alt={item?.image?.alt}
                  width={718}
                  height={335}
                  quality={100}
                  className="object-cover w-full h-auto max-md:h-[330px] max-sm:h-[200px]"
                />
              }
              <ContentBox items={item?.points} className="flex-1 mt-0" />
            </div>
          ))
        }
        
      </div>
    </section>
  );
};

export default DiversityInclusion;
