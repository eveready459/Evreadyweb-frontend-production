"use client";
import React from "react";
import Image from "next/image";

export default function CSRCommittee({ data }: any) {
  return (
    <section className="relative w-full bg-black text-white overflow-hidden">
      <div className="w-full mx-auto flex flex-row max-md:flex-col items-center justify-between px-20 max-xl:px-10 max-lg:px-5 max-md:px-3 py-15 max-2xl:py-10 max-xl:py-10 max-md:pt-10 max-md:10">
        {/* Left Text */}
        <div className="max-w-[680px] max-xl:max-w-[500px] max-lg:max-w-[580px] max-md:max-w-full relative z-20 flex flex-col text-left justify-start items-left max-md:order-2">
          <h2 className="text-[40px] max-xl:text-[36px] max-lg:text-[32px] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-3">
            <span className="text-[#EE1C25] font-normal block">
              {data?.headingOne}
            </span>
            <span className="font-extrabold text-white">
              {data?.headingTwo}
            </span>
          </h2>
          <p className="mt-4 max-2xl:mt-2 text-[16px] text-white font-normal leading-[168%] tracking-[0%]">
            {data?.description}
          </p>
          <div className="flex flex-wrap gap-5 pt-10 max-xl:pt-5">
            {
              data?.csrPoints.map((item: { name: string, designation: string }, id: number) => (
                <div key={id} className="w-[calc(50%-10px)] max-md:w-full py-4 px-5 border border-[#525252] bg-[#272727]">
                  <h5 className="font-semibold text-[16px] text-[#EE1C25] leading-none tracking-normal mb-2">{item?.name}</h5>
                  <p className="font-semibold text-[14px] text-[#B3B3B3] leading-none tracking-normal">{item?.designation}</p>
                </div>
              ))
            }

            {/* <div className="w-[calc(50%-10px)] max-md:w-full py-4 px-5 border border-[#525252] bg-[#272727]">
              <h5 className="font-semibold text-[16px] text-[#EE1C25] leading-none tracking-normal mb-2">Arundhuti Dhar</h5>
              <p className="font-semibold text-[14px] text-[#B3B3B3] leading-none tracking-normal">Committee Chairman</p>
            </div>
            <div className="w-[calc(50%-10px)] max-md:w-full py-4 px-5 border border-[#525252] bg-[#272727]">
              <h5 className="font-semibold text-[16px] text-[#EE1C25] leading-none tracking-normal mb-2">Mahesh Shah</h5>
              <p className="font-semibold text-[14px] text-[#B3B3B3] leading-none tracking-normal">Committee Chairman</p>
            </div>
            <div className="w-[calc(50%-10px)] max-md:w-full py-4 px-5 border border-[#525252] bg-[#272727]">
              <h5 className="font-semibold text-[16px] text-[#EE1C25] leading-none tracking-normal mb-2">Mr. Bibek Agarwala</h5>
              <p className="font-semibold text-[14px] text-[#B3B3B3] leading-none tracking-normal">Committee Chairman</p>
            </div> */}
          </div>
        </div>

        <div className="w-full md:w-[calc(1/2-10px)] md:mt-0 flex justify-end max-md:order-1">
          {
            data?.desktopImage?.url &&
            <Image
              src={data?.desktopImage?.url}
              alt={data?.desktopImage?.alt}
              fill
              className="object-cover max-md:hidden"
              priority
              quality={100}
            />
          }
          {
            data?.mobileImage?.url &&
            <Image
              src={data?.mobileImage?.url}
              alt={data?.mobileImage?.alt}
              width={402}
              height={330}
              className="max-md:block hidden w-full h-auto"
              priority
              quality={100}
            />
          }
        </div>
      </div>
    </section>
  );
}
