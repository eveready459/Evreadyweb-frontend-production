"use client";
import { useState } from "react";
import Image from "next/image";
import LexicalViewer from "@/components/common/LexicalViewer";
type FAQ = {
  heading:string,
  items:{
    question:string,
    answer:any
  }[]
}

export default function FaqSection({data}:{data:FAQ}) {
 
  const [openIndex, setOpenIndex] = useState(0); 

  return (
    <div className="w-full max-w-[910px] mx-auto pt-16 pb-16 max-lg:px-13 max-md:px-0">
      {/* Centered Title */}
      <h2 className="text-[50px] max-xl:text-[44px] max-lg:text-[40px] max-sm:text-[26px] text-[#EE1C25] font-normal leading-[105%] tracking-[-1%] uppercase italic mb-6 text-center max-md:text-left max-md:px-5">
        {data?.heading}
      </h2>

      <div className="divide-y divide-gray-600 max-md:px-5">
        {data?.items.map((faq, idx) => (
          <div key={idx}>
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              className={`flex w-full justify-between font-medium items-center py-6 px-2 max-sm:px-5 cursor-pointer text-[20px] max-lg:text-[16px] leading-[100%] tracking-[0%] text-left transition-colors duration-500 ${
                openIndex === idx
                  ? "text-[#EE1C25]"
                  : "text-[#FFFFFF]"
              }`}
            >
              {faq.question}
              {openIndex === idx ? (
                <Image
                  src="/images/faq_arrow_up_grey.svg"
                  alt="Collapse"
                  width={18}
                  height={8}
                />
              ) : (
                <Image
                  src="/images/faq_arrow_down.svg"
                  alt="Expand"
                  width={18}
                  height={8}
                />
              )}
            </button>

            {/* Answer */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                openIndex === idx ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="text-[18px] max-lg:text-[16px] font-normal text-[#FFFFFF] leading-[33px] tracking-[0%] bg-[#484848B5] py-5 px-5">
                {/* {faq.answer} */}
                <LexicalViewer value={faq.answer} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
