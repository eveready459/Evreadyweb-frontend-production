"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
// ✅ Define a type for dividend update items
type DividendUpdate = {
  documentHeading: any;
  documentHeadings: string;
  file: {
    url: string;
  }
};

export default function DividendUpdatesSection({ data }: any) {
  const sortedClaimedDividend = data?.claimedDividendReports.sort((a: any, b: any) => {
    const yearA = parseInt(a.reportYear?.year.split("-")[0], 10);
    const yearB = parseInt(b.reportYear?.year.split("-")[0], 10);
    return yearB - yearA;
  });

  const sortedUnclaimedDividend = data?.unclaimedDividendReports.sort((a: any, b: any) => {
    const yearA = parseInt(a.reportYear?.year.split("-")[0], 10);
    const yearB = parseInt(b.reportYear?.year.split("-")[0], 10);
    return yearB - yearA;
  });

  const [activeTab, setActiveTab] = useState<"claimed" | "unclaimed">("claimed");
  const [selectedYear, setSelectedYear] = useState(0);

  const [documents, setDocuments] = useState(sortedClaimedDividend[selectedYear]?.claimedDividendDocuments || []);

  const handleTab = (e: "claimed" | "unclaimed") => {
    setActiveTab(e)
    setSelectedYear(0)
    if (e === 'claimed') {
      setDocuments(sortedClaimedDividend[0]?.claimedDividendDocuments)
    } else {
      setDocuments(sortedUnclaimedDividend[0]?.unclaimedDividendDocuments)
    }
  }

  const handleYear = (e: number) => {
    setSelectedYear(e);
    if (activeTab === 'claimed') {
      setDocuments(sortedClaimedDividend[e]?.claimedDividendDocuments)
    } else {
      setDocuments(sortedUnclaimedDividend[e]?.unclaimedDividendDocuments)
    }
  }

  return (
    <section className="bg-black text-white pt-20 max-md:pt-10 px-[75px] max-xl:px-[20px]">
      {/* Header */}
      <div className="flex flex-col justify-start text-left">
        <h2 className="text-[40px] max-lg:text-[36px] max-md:text-[26px] leading-[140%] max-md:leading-[100%] text-[#FFF] tracking-[-3%] font-light uppercase italic">
          {data?.dividendUpdatesHeading}
        </h2>

      </div>

      {/* Tabs */}
      <div className="flex gap-6 mt-4 border-b border-gray-700 max-md:flex-wrap max-md:gap-4">
        <div className="flex gap-10 max-md:gap-5">
          <button
            className={`text-[25px] max-lg:text-[22px] max-md:text-[16px] leading-[150%] tracking-[-2%] py-2.5 font-black cursor-pointer transition-all duration-300 ease-in-out ${activeTab === "claimed"
              ? "text-[#EE1C25] border-b-2 border-red-500"
              : "text-[#888888] font-light border-b-2 border-transparent"
              }`}
            onClick={() => handleTab("claimed")}
          >
            {data?.claimedHeading}
          </button>
          <button
            className={`text-[25px] max-lg:text-[22px] max-md:text-[16px] leading-[150%] tracking-[-2%] py-2.5 font-black cursor-pointer transition-all duration-300 ease-in-out ${activeTab === "unclaimed"
              ? "text-[#EE1C25] border-b-2 border-red-500"
              : "text-[#888888] font-light border-b-2 border-transparent"
              }`}
            onClick={() => handleTab("unclaimed")}
          >
            {data?.unclaimedHeading}
          </button>
        </div>

        {/* Year Dropdown */}
        <div className="flex items-center gap-3 mb-[20px] flex-1 justify-end">
          <span className="text-sm text-gray-300">Select Year</span>
          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => handleYear(e.target.selectedIndex)}
              className="bg-black border border-[#EE1C25] text-[#EE1C25] text-[18px] max-lg:text-[16px] max-md:text-[12px] font-bold leading-[100%] tracking-[0%] px-6 py-3 focus:outline-0"
            >
              {activeTab === 'claimed' && data?.claimedDividendReports.map((years: any, index: number) => {
                const year = years?.reportYear?.year;
                const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';
                return (
                  <option key={index} value={index} className="bg-black text-white">
                    FY {formattedValue}
                  </option>
                )
              })}
              {activeTab === 'unclaimed' && data?.unclaimedDividendReports.map((years: any, index: number) => {
                const year = years?.reportYear?.year;
                const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';
                return (
                  <option key={index} value={index} className="bg-black text-white">
                    FY {formattedValue}
                  </option>
                )
              }
              )}
            </select>
          </div>
        </div>
      </div>

      {/* Content Box */}
      <div className="bg-[#2A2A2A] p-10 max-md:p-5 flex flex-wrap gap-6">
        {documents.length > 0 ? (
          documents.map((item: DividendUpdate, idx: number) => (
            <Link
              key={idx}
              href={item?.file?.url}
              target="_blank"
              className="relative w-[calc(33.33%-20px)] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(50%-20px)] max-md:w-full bg-[#3F3F3F] border-[4px] border-[#3F3F3F] px-6 py-8 min-h-[129px] flex items-center justify-between group transition-all duration-300 ease-in-out hover:border-[#EE1C25] hover:bg-[#171717]"
            >
              <div className="text-[20px] font-extrabold italic leading-[120%] tracking-[-3%] text-[#DFDFDF] uppercase max-xl:text-[15px] max-lg:text-[14px]">
                {/* <LexicalViewer value={item?.documentHeading} /> */}
                <p>{item?.documentHeadings}</p>
              </div>
              <div className="absolute -top-[4px] -right-[4px]">
                <div className="w-[43px] h-[43px] bg-red-600 flex items-center justify-center overflow-hidden">
                  <Image
                    src="/images/arrow_rotate.svg"
                    alt="Go"
                    width={20}
                    height={20}
                    className="transition-all duration-500 group-hover:-translate-y-10 group-hover:translate-x-10"
                    priority
                  />
                  <Image
                    src="/images/arrow_rotate.svg"
                    alt="Go"
                    width={20}
                    height={20}
                    className="transition-all duration-300 translate-y-5 -translate-x-5 opacity-0 absolute group-hover:translate-y-0 group-hover:opacity-100 group-hover:translate-x-0"
                    priority
                  />
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-gray-400 italic">No {activeTab} updates available.</p>
        )}
      </div>
    </section>
  );
}
