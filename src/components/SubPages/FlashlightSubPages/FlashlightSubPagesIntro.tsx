export default function FlashlightSubPagesIntro({data}:any) {
  return (
    <section className="bg-[#000000] text-white py-16 max-md:py-10 px-13 max-md:px-3">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-center text-center">
        {/* Small Red Heading */}
        <h4 className="text-[#EE1C25] text-[26px] uppercase font-light italic leading-[100%] tracking-[-3%] mb-1">
          {data?.heading}
        </h4>

        {/* Main Heading */}
        <h2 className="text-[#C2C2C2] text-[40px] max-xl:text-[30px] max-md:text-[26px] uppercase font-normal italic leading-[100%] tracking-[-3%] mb-4">
          {data?.subHeading}
        </h2>

        {/* Description */}
        <p className="text-[#FFF] text-[18px] max-md:text-[16px] font-normal leading-[160%] max-md:leading-[130%] tracking-[-2%] max-w-[1100px]">
          {data?.description}
        </p>
      </div>
    </section>
  );
}
