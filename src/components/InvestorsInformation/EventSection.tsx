'use client'
import { useState } from "react";
import CorporateCommonSection from "./CorporateCommonSection";

const EventSection = ({ data }: any) => {

  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="bg-black text-[#000000] py-20 max-md:py-10 px-[75px] max-xl:px-[20px] overflow-hidden">

      <h2 className="font-light italic text-[40px] max-lg:text-[36px] max-md:text-[26px] leading-[140%] max-md:leading-[100%] text-[#FFFFFF] uppercase my-2">
        {data?.eventHeading}
      </h2>

      <div className="space-y-1">
        {data?.eventTypes.map((section: any, index: number) => (
          <CorporateCommonSection
            key={index}
            title={section.eventHeading}
            showYearSelector={true}
            links={section.eventsDocuments}
            expanded={expandedIndex === index}
            onToggle={() => toggleAccordion(index)}
            showArrow={true}
          />
        ))}
      </div>
    </div>
  );
};

export default EventSection;
