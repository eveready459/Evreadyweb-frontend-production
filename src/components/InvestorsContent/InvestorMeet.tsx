'use client'
import Image from "next/image";
import Link from "next/link";
import React from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

const Slider = dynamic(() => import("react-slick"), { ssr: false });
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

type QuarterDetails = {
  meetingDate: string;
  meetingTitle: string;
  mediaType: string;
  mediaFile: {
    url: string;
    alt: string;
    filename: string;
  };
};

type Content = {
  data: {
    meetSectionHeading: string;
    investorsMeetDocuments: any;
  };
};

const formatDate = (dateInput: any) => {
  const date = new Date(dateInput);
  const day = date.getDate();
  const month = date.toLocaleString("en-GB", { month: "long" });
  const year = date.getFullYear();

  const getOrdinal = (n: number) => {
    if (n > 3 && n < 21) return "th";
    switch (n % 10) {
      case 1: return "st";
      case 2: return "nd";
      case 3: return "rd";
      default: return "th";
    }
  };

  return `${day}${getOrdinal(day)} ${month} ${year}`;
};

export default function InvestorMeet({ data }: Content) {
  const [activeYear, setActiveYear] = React.useState(0);
  const [activeQuarter, setActiveQuarter] = React.useState(0);

  const getIcon = (type: string): string | undefined => {
    switch (type) {
      case "PDF":
        return "/images/pdf_icon.svg";
      case "AUDIO":
        return "/images/audio_icon.svg";
      default:
        return undefined;
    }
  };

  const sliderSettings = {
    dots: true,
    infinite: false,
    arrows: false,
    centerMode: true,
    centerPadding: "30px",
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    rows: 2,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          rows: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          rows: 2,
        },
      },
    ],
  };

  return (
    <section
      id="investor-meet-call"
      className="bg-cover bg-center py-5 pb-14 meet_call max-2xl:mt-[-1px] overflow-hidden pt-20 max-md:pt-10"
      style={{ backgroundImage: "url('/images/investor_bg.png')" }}
    >
      <div className="px-[70px] max-xl:px-[20px] max-md:px-0">
        <div className="flex justify-between items-center mb-12 max-md:mb-7 max-md:px-[20px] max-sm:flex-wrap max-sm:gap-2">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: false, amount: 0.5 }}
            className="text-[54px] max-xl:text-[46px] max-lg:text-[34px] text-white uppercase leading-[105%] tracking-[-1%] font-light italic">
            {data?.meetSectionHeading}
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: false, amount: 0.5 }}
            className="flex gap-4 max-lg:gap-3 items-center">
            <span className="text-[14px] text-[#FFF] leading-[150%] tracking-[-2%] font-bold max-lg:hidden">
              Select Year
            </span>
            <select
              className="bg-black border border-[#EE1C25] text-[#EE1C25] text-[18px] max-lg:text-[16px] max-md:text-[12px] font-bold leading-[100%] tracking-[0%] px-6 py-3 focus:outline-0"
              onChange={(e) => {
                setActiveYear(e?.target?.selectedIndex);
                setActiveQuarter(0);
              }}
            >
              {data?.investorsMeetDocuments?.map((item: any, index: number) => {
                const year = item?.yearRanges?.financialYear?.year;
                const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';
                return (
                  <option value={index} key={index}>
                    FY {formattedValue}
                  </option>
                );
              })}
            </select>
            <select className="bg-black border border-[#EE1C25] text-[#EE1C25] text-[18px] max-lg:text-[16px] max-md:text-[12px] font-bold leading-[100%] tracking-[0%] px-6 py-3 focus:outline-0"
              value={activeQuarter}
              onChange={(e) => {
                setActiveQuarter(e?.target?.selectedIndex);
              }}
            >
              {data?.investorsMeetDocuments[activeYear]?.yearRanges.quarters?.map(
                (item: any, index: number) => (
                  <option value={index} key={index}>
                    {item?.quarter}
                  </option>
                )
              )}
            </select>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-md:hidden">
          {data?.investorsMeetDocuments[activeYear]?.yearRanges?.quarters[activeQuarter].quarterDetails.map((item: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx > 3 ? 0 : idx * 0.3, }}
              viewport={{ once: true, amount: 0.1 }}
              className="bg-white border border-[#C7C7C7] shadow-[0px_0px_127.5999984741211px_0px_rgba(0,0,0,0.39)] px-[25px] max-xl:px-[20px] py-[40px] max-xl:py-[30px] flex flex-col justify-between"
            >
              <div className="mb-6 max-xl:mb-3">
                <p className="text-[16px] text-black leading-[100%] tracking-[0%] font-normal mb-2">   {formatDate(item?.meetingDate)}
                </p>
                <h3 className="text-[20px] text-black leading-[120%] tracking-[0%] font-semibold mb-4">
                  {item.meetingTitle}
                </h3>
              </div>
              <Link href={item?.mediaFile?.url} target="_blank">
                <button
                  className="btn_red !py-4 gap-2 w-[210px] justify-center !font-semibold shadow-[20px_20px_30px_0px_#EE1C2533] meet_btn"
                >
                  {item.mediaType === 'PDF' ? "Download PDF" : 'Play Audio'}
                  {getIcon(item.mediaType) && (
                    <Image
                      src={getIcon(item.mediaType) as string}
                      alt={'pdf'}
                      width={20}
                      height={20}
                      priority
                    />
                  )}
                </button>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* ✅ Cards Mobile */}
        <div className="p-2 max-md:p-0 max-md:!block !hidden">
          <Slider {...sliderSettings}>
            {data?.investorsMeetDocuments[activeYear]?.yearRanges?.quarters[
              activeQuarter
            ]?.quarterDetails.map((item: any, idx: number) => (
              <div
                key={idx}
                className=""
              >
                <div className="max-md:m-[7px] bg-white border border-[#C7C7C7] px-[34px] max-md:px-[25px] py-[47px] max-md:py-[35px] flex flex-col justify-between h-full">
                  <div className="mb-6">
                    <p className="text-[16px] max-md:text-[12px] text-black leading-[100%] tracking-[0%] font-normal mb-2">
                      {formatDate(item?.meetingDate)}
                    </p>
                    <h3 className="text-[20px] max-md:text-[16px] text-black leading-[120%] tracking-[0%] font-semibold mb-4 max-md:mb-0 max-md:min-h-[58px]">
                      {item.meetingTitle}
                    </h3>
                  </div>
                  <Link href={item?.mediaFile?.url} target="_blank">
                    <button className="btn_red !py-4 gap-2 w-[210px] max-md:w-[160px] justify-center max-md:!text-[12px] max-md:!py-3 max-md:!px-5">
                      {item.mediaType === "PDF" ? "Download PDF" : "Play Audio"}
                      {getIcon(item.mediaType) && (
                        <Image
                          src={getIcon(item.mediaType) as string}
                          alt={"pdf"}
                          width={20}
                          height={20}
                          priority
                          className="max-md:w-[15px]"
                        />
                      )}
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
}
