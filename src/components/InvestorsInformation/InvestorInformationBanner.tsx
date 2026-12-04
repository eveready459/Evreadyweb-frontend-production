import Image from "next/image";
import Breadcrumbs from "../common/Breadcrumbs";

const InvestorInformationBanner = ({ data }: any) => {
  return (
    <div className="relative text-white px-[70px] max-xl:px-[20px] overflow-hidden h-[430px] max-md:h-[800px] max-sm:h-[690px] flex flex-wrap flex-col justify-center">
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>
      {data?.investorInfoImg?.url && (
        <Image
          src={data?.investorInfoImg?.url}
          alt={data?.investorInfoImg?.alt}
          fill
          quality={100}
          className="object-cover -z-10 max-md:hidden"
        />
      )}
      {data?.investorInfoImgMobile?.url && (
        <Image
          src={data?.investorInfoImgMobile?.url}
          alt={data?.investorInfoImgMobile?.alt}
          fill
          quality={100}
          className="object-cover -z-10 max-md:block hidden"
        />
      )}

      <div className="relative z-10">
        <h1 className="text-[54px] max-xl:text-[46px] max-lg:text-[34px] text-white uppercase leading-[105%] tracking-[-1%] font-light italic">
          {data?.heading.split(" ")[0]}
          <br /> {data?.heading.split(" ")[1]} {data?.heading.split(" ")[2]}
        </h1>
      </div>
    </div>
  );
};

export default InvestorInformationBanner;
