import Image from "next/image";
import TabsComponent from "./TabComponent";

const FeedBackSection = ({ data }: any) => {
  return (
    <>
      <section id="form" className="relative bg-white w-full px-13 py-10 h-[690px] max-md:px-0 max-md:h-auto max-md:flex max-md:flex-col max-md:pt-0">
        <div className="w-full relative z-10 max-md:order-2 max-md:px-10 max-md:pt-10 max-sm:px-[20px]">
          <div className="relative">
            <h2 className="text-[50px] max-2xl:text-[45px] max-lg:text-[40px] max-sm:text-[26px] text-[#EE1C25] font-normal leading-[105%] tracking-[-1%] uppercase italic mb-2 max-md:text-center">
              {data?.headingOne}
              <span className="block">{data?.headingTwo}</span>
            </h2>
            <p className="text-[18px] max-sm:text-[14px] font-normal text-[#505050] leading-[165%] tracking-[0%] mb-4 max-md:text-center">
              {data?.headingDescription}
            </p>
          </div>
          <div className="relative z-20 mt-6 max-md:text-center">
            <TabsComponent productlists={data?.products} formTypes={data?.formTypes} />
          </div>
        </div>
        <div className="w-full max-md:order-1">
          {
            data?.desktopBgImage?.url &&
            <Image
              src={data?.desktopBgImage?.url}
              alt={data?.desktopBgImage?.alt}
              priority
              fill
              className="object-cover max-lg:object-right max-md:!relative max-sm:!h-[247px]"
              quality={100}
            />
          }
        </div>
      </section>
    </>
  );
};

export default FeedBackSection;
