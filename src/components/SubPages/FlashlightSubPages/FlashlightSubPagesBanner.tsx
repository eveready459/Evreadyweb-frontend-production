import Breadcrumbs from "@/components/common/Breadcrumbs";
import Image from "next/image";
import React from "react";

export default function FlashlightSubPagesBanner({ data }: any) {
  const isDarkBg = true;
  return (
    <section className="relative w-full h-full">
      <div
        className={`absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light italic max-md:px-[20px]
                    ${isDarkBg ? "text-white" : "text-black"}`}
      >
        <Breadcrumbs />
      </div>
      <div className="text-[#C2C2C2] w-full relative z-10">
        <div className="relative w-full">
          {data?.desktop?.url && (
            <Image
              src={data?.desktop?.url}
              alt={data?.desktop?.alt}
              priority
              width={1600}
              height={700}
              className="w-full h-auto object-cover max-md:hidden"
              quality={100}
            />
          )}

          {data?.mobile?.url && (
            <Image
              src={data?.mobile?.url}
              alt={data?.mobile?.alt}
              priority
              width={402}
              height={550}
              className="w-full h-auto object-cover max-md:block hidden"
              quality={100}
            />
          )}
        </div>
      </div>
    </section>
  );
}
