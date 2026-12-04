"use client";
import JoyAtWorkSlider from "./JoyAtWorkSlider";

interface JoyAtWorkSectionProps {
  title: string;
  description: string;
  images:any
}

const JoyAtWorkSection = ({data}:any) => {
  return (
    <section id="joyAtWork" className="relative bg-[#000000] py-16  px-13 max-xl:px-10 max-lg:px-8 max-md:px-5 max-sm:px-4 max-md:py-10 h-[440px] max-lg:h-auto">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center space-y-4 max-md:space-y-3">
        <div className="relative z-20 flex flex-col items-center justify-center text-center">
          <h1 className="text-[#C2C2C2] text-[50px] max-2xl:text-[46px] max-xl:text-[42px] max-lg:text-[34px] italic leading-none font-normal uppercase mb-3">
            {data?.heading}
          </h1>

          <p className="text-[#DFDFDF] text-[18px] max-xl:text-[17px] max-lg:text-[16px] max-md:text-[15px] max-sm:text-[14px] font-normal leading-[160%] max-md:leading-[150%] tracking-[-2%] max-w-[1100px] max-md:max-w-[95%]">
            {data?.description}
          </p>
        </div>
      </div>

      <div className="mt-8">
        <JoyAtWorkSlider  images={data?.images} videos={data?.videos}/>
      </div>
    </section>
  );
};

export default JoyAtWorkSection;
