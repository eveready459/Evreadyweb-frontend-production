"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const years = ["FY 24-25", "FY 23-24", "FY 22-23"];

// ✅ Define a type for dividend update items
type DividendUpdate = {
  title: string;
  link: string;
};

// ✅ Define the structure of all data
type DividendData = {
  claimed: Record<string, DividendUpdate[]>;
  unclaimed: Record<string, DividendUpdate[]>;
};

// ✅ Data object with correct typing
const dividendData: DividendData = {
  claimed: {
    "FY 24-25": [
      { title: "CHANGE IN LONG TERM CREDIT RATINGS", link: "#" },
      { title: "DIVIDEND PAYMENT UPDATE", link: "#" },
    ],
    "FY 23-24": [
      { title: "APPROVAL OF FINAL DIVIDEND", link: "#" },
      { title: "BOARD MEETING NOTICE", link: "#" },
    ],
    "FY 22-23": [{ title: "DECLARATION OF INTERIM DIVIDEND", link: "#" }],
  },
  unclaimed: {
    "FY 24-25": [{ title: "TRANSFER TO IEPF ACCOUNT", link: "#" }],
    "FY 23-24": [],
    "FY 22-23": [{ title: "UNCLAIMED DIVIDEND LIST", link: "#" }],
  },
};

export default function DividendUpdates() {
  const [activeTab, setActiveTab] = useState<"claimed" | "unclaimed">("claimed");
  const [selectedYear, setSelectedYear] = useState(years[0]);

  const updates: DividendUpdate[] = dividendData[activeTab][selectedYear] || [];

  return (
    <section className="bg-black text-white py-15 px-13">
      {/* Header */}
      <div className="flex flex-col justify-start text-left">
        <h2 className="text-[56px] text-[#FFF] leading-[140%] tracking-[-3%] font-light uppercase italic">
          DIVIDEND UPDATES
        </h2>

      </div>

      {/* Tabs */}
      <div className="flex gap-6 mt-4 border-b border-gray-700">
        <div className="flex gap-10">
        <button
          className={`text-[25px] leading-[150%] tracking-[-2%] py-2.5 font-extrabold cursor-pointer transition-all duration-300 ease-in-out ${activeTab === "claimed"
              ? "text-[#EE1C25] border-b-2 border-red-500"
              : "text-[#888888] font-light border-b-2 border-transparent"
            }`}
          onClick={() => setActiveTab("claimed")}
        >
          Claimed
        </button>
        <button
          className={`text-[25px] leading-[150%] tracking-[-2%] py-2.5 font-extrabold cursor-pointer transition-all duration-300 ease-in-out ${activeTab === "unclaimed"
              ? "text-[#EE1C25] border-b-2 border-red-500"
              : "text-[#888888] font-light border-b-2 border-transparent"
            }`}
          onClick={() => setActiveTab("unclaimed")}
        >
          Unclaimed Dividend
        </button>
        </div>
        
        {/* Year Dropdown */}
        <div className="flex items-center gap-3 mb-[20px] w-full justify-end">
          <span className="text-sm text-gray-300">Select Year</span>
          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="bg-black border border-[#EE1C25] text-[#EE1C25] text-[18px] max-lg:text-[16px] max-md:text-[12px] font-bold leading-[100%] tracking-[0%] px-6 py-3 focus:outline-0"
            >
              {years.map((year) => (
                <option key={year} value={year} className="bg-black text-white">
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Content Box */}
      <div className="bg-[#2A2A2A] p-10 flex flex-wrap gap-6">
        {updates.length > 0 ? (
          updates.map((item: DividendUpdate, idx: number) => (
            <Link
              key={idx}
              href={item.link}
              target="_blank"
              className="relative w-[calc(33.33%-20px)] max-xl:w-[calc(33.33%-20px)] max-lg:w-[calc(50%-20px)] max-md:w-full bg-[#3F3F3F] border-[4px] border-[#3F3F3F] px-6 py-8 min-h-[129px] flex items-center justify-between group transition-all duration-300 ease-in-out hover:border-[#EE1C25] hover:bg-[#171717]"
            >
              <p className="text-[20px] font-extrabold italic leading-[120%] tracking-[-3%] text-[#DFDFDF] uppercase max-xl:text-[15px] max-lg:text-[14px]">
                {item.title}
              </p>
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
