"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

const years = ["FY 24-25", "FY 23-24", "FY 22-23"];

type EventUpdate = {
  title: string;
  link: string;
};

type EventSection = {
  title: string;
  hasYear?: boolean;
  data: Record<string, EventUpdate[]>;
};

const eventsData: EventSection[] = [
  {
    title: "AGM",
    hasYear: true,
    data: {
      "FY 24-25": [{ title: "AGM NOTICE", link: "#" }],
      "FY 23-24": [{ title: "AGM NOTICE 2023", link: "#" }],
      "FY 22-23": [{ title: "AGM NOTICE 2022", link: "#" }],
    },
  },
  {
    title: "EGM",
    hasYear: false,
    data: {
      "FY 24-25": [
        { title: "EGM NOTICE 1", link: "#" },
        { title: "EGM NOTICE 2", link: "#" },
        { title: "EGM NOTICE 3", link: "#" },
      ],
      "FY 23-24": [{ title: "EGM NOTICE 2023", link: "#" }],
      "FY 22-23": [{ title: "EGM NOTICE 2022", link: "#" }],
    },
  },
  {
    title: "POSTAL BALLOT",
    hasYear: true,
    data: {
      "FY 24-25": [
        { title: "NOTICE OF POSTAL BALLOT", link: "#" },
        { title: "NOTICE OF POSTAL BALLOT", link: "#" },
        { title: "NOTICE OF POSTAL BALLOT", link: "#" },
      ],
      "FY 23-24": [{ title: "POSTAL BALLOT 2023", link: "#" }],
      "FY 22-23": [{ title: "POSTAL BALLOT 2022", link: "#" }],
    },
  },
];

export default function DividendAccordian() {
  const [openIndex, setOpenIndex] = useState<number>(0); // ✅ default open first
  const [selectedYears, setSelectedYears] = useState<Record<string, string>>(
    Object.fromEntries(eventsData.map((e) => [e.title, years[0]]))
  );

  const toggleAccordion = (index: number) => {
    if (openIndex === index) {
      setOpenIndex(-1); // collapse if same accordion clicked
    } else {
      setOpenIndex(index); // open new accordion
    }
  };

  return (
    <section className="bg-black text-white pt-0 pb-14 px-13">
      <h2 className="text-[56px] text-[#FFF] leading-[140%] tracking-[-3%] font-light uppercase italic mb-4">
        EVENTS
      </h2>

      {eventsData.map((event, idx) => {
        const isOpen = openIndex === idx;
        const selectedYear = selectedYears[event.title];
        const updates = event.data[selectedYear] || [];

        return (
          <div
            key={idx}
            className="bg-[#2F2F2F] border-b-2 border-black text-white overflow-hidden transition-all duration-500"
          >
            {/* Accordion Header */}
            <div
              className="flex justify-between items-center py-4 cursor-pointer px-10"
              onClick={() => toggleAccordion(idx)}
            >
              <div className="flex items-center gap-6 py-5">
                <h3 className="text-[30px] text-[#FFF] leading-[100%] tracking-[-2%] font-light uppercase italic">
                  {event.title}
                </h3>

                {event.hasYear && (
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-300">Select Year</span>
                    <select
                      value={selectedYear}
                      onChange={(e) =>
                        setSelectedYears((prev) => ({
                          ...prev,
                          [event.title]: e.target.value,
                        }))
                      }
                      onClick={(e) => e.stopPropagation()}
                      className="bg-[#2F2F2F] border border-[#EE1C25] text-[#EE1C25] text-[18px] max-lg:text-[16px] max-md:text-[12px] font-bold leading-[100%] tracking-[0%] px-6 py-3 focus:outline-0"
                    >
                      {years.map((year) => (
                        <option
                          key={year}
                          value={year}
                          className="bg-black text-white"
                        >
                          {year}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>

              <Image
                src="/images/accordian_arrow.svg"
                alt="arrow"
                width={18}
                height={18}
                priority
                className={`transition-transform duration-300 ${isOpen ? "rotate-0" : "rotate-180"
                  }`}
              />
            </div>

            {/* Accordion Content */}
            <div
              className={`transition-all duration-500 ease-in-out ${isOpen
                  ? "max-h-[1000px] opacity-100"
                  : "max-h-0 opacity-0"
                } overflow-hidden`}
            >
              <div className="px-10 pb-10 pt-3 flex flex-wrap gap-6 justify-between">
                {updates.length > 0 ? (
                  updates.map((item, i) => (
                    <Link
                      key={i}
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
                  <p className="text-gray-400 italic">No updates available.</p>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
