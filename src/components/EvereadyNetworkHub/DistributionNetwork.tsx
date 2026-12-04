"use client";

import Image from "next/image";

export default function DistributionNetwork({ data }: any) {
  const stats = [
    { number: "4 MILLION+", label: "OUTLETS OFFERING EVEREADY PRODUCTS" },
    { number: "1,000+", label: "DISTRIBUTION POINTS HANDLING OUR PRODUCTS" },
    { number: "1,000+", label: "VANS SERVICING URBAN AND RURAL CENTRES" },
    {
      number: "20,000+",
      label: "VILLAGES AND INTERIOR AREAS BEING CATERED TO",
    },
    { number: "36 ZONES", label: "PAN INDIA SALES ZONES" },
  ];

  return (
    <section className="bg-black text-white pt-14 max-sm:pt-5 pb-20 max-sm:pb-10 px-20 max-xl:px-10 max-sm:px-3 flex flex-col md:flex-row items-center gap-12 max-xl:gap-6 max-lg:flex-wrap max-lg:!flex-col">
      {/* Left Content */}
      <div className="flex-1 pt-44 max-lg:pt-20 pb-25 max-lg:pb-10 max-sm:pb-5">
        <div className="relative">
          <h2 className="text-[46px]  max-xl:text-[26px] max-sm:text-[28px] text-[#FFF] font-extrabold leading-[98%] tracking-[-3%] italic uppercase mb-1 relative z-10">
            <span className="pl-38 max-sm:pl-20">{data?.headingOne}</span>
          </h2>
          <div className="absolute -top-44 max-xl:-top-14 max-sm:-top-6 left-4 max-xl:left-9 max-md:left-10 max-sm:-left-5">
            {
              data?.centerImage?.url &&
              <Image
                src={data?.centerImage?.url}
                alt={data?.centerImage?.alt}
                width={330}
                height={330}
                className="object-cover max-xl:max-w-[200px] max-sm:max-w-[110px]"
                quality={100}
              />
            }
          </div>
          <h2 className="text-[76px] max-xl:text-[56px] max-sm:text-[48px] max-sm:pl-20 text-[#FFF] font-extrabold leading-[77%] tracking-[-3%] italic uppercase mb-1 relative z-10">
            {data?.headingTwo}
          </h2>
          <div className="relative">
            <div className="absolute bottom-0 left-0 max-md:left-auto right-0">
              {
                data?.rightSideImage?.url &&
                <Image
                  src={data?.rightSideImage?.url}
                  alt={data?.rightSideImage?.alt}
                  width={116}
                  height={116}
                  className="object-cover max-sm:max-w-[60px]"
                  quality={100}
                />
              }
            </div>
            <p className="text-[16px] text-[#D9D9D9] font-normal leading-[150%] tracking-[-2%] pl-25 max-sm:px-[20px] pr-25 max-xl:pr-5 max-sm:pr-0 mt-3 relative">
              {data?.description}
            </p>
          </div>
          <div className="absolute bottom-18 max-xl:bottom-25 right-25 max-xl:right-0 max-lg:hidden">
            {
              data?.leftSideImage?.url &&
              <Image
                src={data?.leftSideImage?.url}
                alt={data?.leftSideImage?.alt}
                width={48}
                height={48}
                className="object-cover max-xl:max-w-[35px]"
                quality={100}
              />
            }
          </div>
        </div>
      </div>

      {/* Right Stats */}
      <div className="flex-1">
        <div className="hide-scrollbar overflow-auto h-[530px] max-lg:h-auto">
          {data?.points?.map((item: { number: string, label: string }, index: number) => (
            <div
              key={index}
              className="group relative flex items-center justify-between py-10 max-md:py-7 pl-10 max-xl:pl-5 max-sm:pl-3 pr-5 max-sm:pr-3 cursor-pointer overflow-hidden spark_content_row bg-gradient-to-b from-black to-black transition-all duration-500 group hover:from-[#2b0507]"
            >
              <div className="relative z-10 flex items-center gap-15 max-xl:gap-10 max-md:gap-7 w-full">
                <span className="text-end min-w-[210px] max-xl:min-w-[171px] max-md:min-w-[120px] max-sm:min-w-[130px] text-[36px] max-xl:text-[26px] max-md:text-[22px] text-[#EE1C25] uppercase leading-[80%] tracking-[-3%] font-extrabold italic transition duration-300 group-hover:text-white">
                  {item.number}
                </span>
                <span className="text-[26px] max-xl:text-[18px] max-md:text-[13px] text-[#d9d9d9] uppercase leading-[100%] tracking-[-3%] font-normal italic">
                  {item.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
