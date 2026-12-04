import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "../common/Breadcrumbs";

type Hero = {
  primaryHeading: string,
  secondaryHeading: string,
  description: string,
  backgroundImage: {
    url: string
    alt: string
  }
  backgroundImageMobile: {
    url: string
    alt: string
  }

}

export default function ContactUsBanner({ data }: { data: Hero }) {
  return (
    <>
      <div className="bg-black w-full h-full text-white relative">
        <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex flex-col gap-1 max-md:px-[20px]">
          {/* Breadcrumb */}
          <div className="top-0 left-0 z-[99] flex gap-1 text-[12px] font-light text-white italic ">
            <Breadcrumbs />
          </div>

          <div className="grid md:grid-cols-2 grid-cols-1 items-center max-md:items-end px-12 max-xl:px-0 py-8 max-md:px-5 max-sm:px-0 max-lg:pt-4 gap-6 relative z-10 h-[650px] max-xl:h-[550px]">
            {/* Left Text Section */}
            <div className="mt-[-120px]  pl-[60px] max-xl:pl-0 max-md:-mt-[0px] max-md:pb-[30px]">
              <h1 className="text-[46px] max-sm:text-[34px] font-light leading-[100%] tracking-[-3%] uppercase italic contact_head max-md:mb-3">
                {data?.primaryHeading} <br />
                <span className="font-extrabold block">
                  {data?.secondaryHeading}
                </span>
              </h1>
              <p className="text-[16px] max-lg:text-[14px] max-sm:text-[14px] font-normal leading-[150%] tracking-[-2%] text-[#d9d9d9]">
                {data?.description}
              </p>
            </div>
          </div>
        </div>
        <div className="w-full relative z-10">
          <div className="relative w-full h-[650px] max-xl:h-[550px] max-lg:h-[480px] max-md:h-[566px]">

            {
              data?.backgroundImage?.url &&
              <Image
                src={data?.backgroundImage?.url}
                alt={data?.backgroundImage?.alt}
                fill
                priority
                className="object-cover max-md:hidden"
                quality={100}
              />
            }
            {
              data?.backgroundImageMobile?.url &&
              <Image
                src={data?.backgroundImageMobile?.url}
                alt={data?.backgroundImageMobile?.alt}
                priority
                fill
                className="object-cover max-md:block hidden"
                quality={100}
              />
            }
          </div>
        </div>
      </div>
    </>
  );
}
