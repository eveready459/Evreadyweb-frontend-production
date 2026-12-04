"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

type EventUpdate = {
  title: string;
  link: string;
};

type EventSection = {
  heading: string; // 🔹 use "heading" consistently
  hasYear?: boolean;
  items: EventUpdate[]; // 🔹 just use items (no need for data/years unless you want year filtering)
};

const eventsData: EventSection[] = [
  {
    heading: "FORMS FOR PHYSICAL SHAREHOLDERS",
    items: Array(9).fill({ title: "AGM NOTICE", link: "#" }),
  },
  {
    heading: "TRANSFER OF SHARES TO IEPF",
    items: Array(9).fill({ title: "AGM NOTICE", link: "#" }),
  },
  {
    heading: "OTHER LINKS",
    items: Array(3).fill({ title: "DOWNLOADABLE PDF", link: "#" }),
  },
];

export default function SharesAccordian() {
  const [openIndex, setOpenIndex] = useState<number>(0); // ✅ default open first

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="bg-[#cccccc] text-white py-14 px-13">
      {eventsData.map((event, idx) => {
        const isOpen = openIndex === idx;

        return (
          <div
            key={idx}
            className="bg-[#2F2F2F] border-b-8 border-[#cccccc] text-white overflow-hidden transition-all duration-500"
          >
            {/* Accordion Header */}
            <div
              className="flex justify-between items-center py-4 cursor-pointer px-10"
              onClick={() => toggleAccordion(idx)}
            >
              <div className="flex items-center gap-6 py-5">
                <h3 className="text-[30px] text-[#FFF] leading-[100%] tracking-[-2%] font-light uppercase italic">
                  {event.heading}
                </h3>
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
              className={`transition-all duration-500 ease-in-out ${isOpen ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"
                } overflow-hidden`}
            >
              <div className="px-10 pb-10 pt-3 flex flex-wrap gap-6 justify-between">
                {event.items.length > 0 ? (
                  event.items.map((item, i) => (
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
