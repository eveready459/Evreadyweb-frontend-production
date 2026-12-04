import Image from "next/image";
import Breadcrumbs from "../common/Breadcrumbs";

const PoweringProgressHero = ({ data }: any) => {
  return (
    <div className="relative w-full">
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>
      <div className="relative w-full h-[624px] max-sm:h-[520px] bg-black">
        <div className="relative z-20 max-w-[1016] w-full mx-auto pt-45 max-md:px-3">
          <div className="max-w-[516px] ml-46 max-md:ml-0 pt-12 max-sm:pt-6">
            <h5 className="text-[70px] max-lg:text-[50px] max-sm:text-[40px] text-white font-normal leading-[94%] tracking-[-4%] italic text-left uppercase mb-[-15px] max-lg:mb-0">
              {data?.headingOne}
            </h5>
            <h2 className="text-[150px] max-lg:text-[100px] max-md:text-[70px] text-[#EE1C25] font-extrabold leading-[94%] tracking-[-4%] italic text-left uppercase">
              {data?.headingTwo}
            </h2>
          </div>
          <div className="max-w-[516px] max-lg:max-w-[450px] ml-122 max-lg:ml-auto max-sm:mt-5">
            <p className="text-[18px] max-lg:text-[16px] text-[#FFF] font-light leading-[150%] italic tracking-[-4%]">
              {data?.headingDescription}
            </p>
          </div>
        </div>
        {data?.desktopImage?.url && (
          <Image
            src={data?.desktopImage?.url}
            alt={data?.desktopImage?.alt}
            fill
            className="object-cover max-sm:hidden"
            quality={100}
          />
        )}

        {/* Mobile */}
        {data?.mobileImage?.url && (
          <Image
            src={data?.mobileImage?.url}
            alt={data?.mobileImage?.alt}
            fill
            className="object-cover hidden max-sm:block"
            quality={100}
          />
        )}
      </div>
    </div>
  );
};

export default PoweringProgressHero;
