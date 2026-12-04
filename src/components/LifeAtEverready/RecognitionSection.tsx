"use client";
import Image from "next/image";
import { useState, useEffect } from "react";

interface RecognitionSectionProps {
  data?: any;
  content: {
    headingText: string;
    boldText: string;
    boldSubText: string;
    normalText: string;
  };
  imageSrc?: string;
  imageAlt?: string;
}

export default function RecognitionSection({ data }: any) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    handleResize();
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <>
      <section
        id="joinUs"
        className="w-full flex flex-wrap gap-[50px] justify-center px-4 max-sm:px-3 max-md:px-5 max-lg:px-6 max-xl:px-8 max-2xl:px-10 mt-10"
      >
        {
          data?.map((item: any, id: number) => (
            <div key={id} className="w-full mx-2 bg-white shadow-[0px_4px_32px_0px_rgba(0,0,0,0.25)] flex flex-col md:flex-row items-center">
              <div className="flex-shrink-0 pl-[200px] max-xl:pl-[100px] max-lg:pl-[30px] max-md:pl-0 pt-6 md:pt-0">
                {item?.image?.url && (
                  <Image
                    src={item?.image?.url}
                    alt={item?.image?.alt}
                    width={167}
                    height={301}
                    className="mx-auto md:mx-0 max-sm:w-[120px] max-sm:h-[220px] max-md:w-[140px] max-md:h-[250px]"
                  />
                )}
              </div>

              <div className="flex-1 p-6 md:p-12 text-center md:text-left">
                <p className="mb-2 text-[30px] max-lg:text-[24px] max-md:text-[20px] max-sm:text-[18px] leading-[130%] tracking-[-0.02em] font-inter text-black">
                  {item?.headingOne}
                </p>
                <h3 className="font-bold text-[36px] max-lg:text-[28px] max-md:text-[24px] max-sm:text-[20px] leading-[118%] tracking-[-0.02em] uppercase text-[#EE1C25]">
                  {item?.headingTwo} <br />
                  {item?.headingThree}
                </h3>
                <h4 className="font-normal text-[30px] max-lg:text-[24px] max-md:text-[20px] max-sm:text-[18px] leading-[130%] tracking-[-0.02em] text-black">
                  {item?.description}
                </h4>
              </div>
            </div>

          ))
        }
      </section>
    </>
  );
}
