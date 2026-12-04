"use client";
import Image from "next/image";
import PatterBlockBox from "../common/PatternBlocksBox";
import React from "react";

interface CorporateCommonSectionProps {
  title?: string;
  showYearSelector?: boolean;
  fiscalYears?: string[];
  links: any;
  showArrow?: boolean;
  expanded: boolean;
  onToggle: () => void;
}

export default function CorporateCommonSection({
  title,
  showYearSelector,
  links,
  showArrow,
  expanded,
  onToggle,
}: CorporateCommonSectionProps) {
  const [fiscalYears, setFiscalYears] = React.useState(0)
  const [data, setData] = React.useState([])
  const sortedDataDesc = links.sort((a: any, b: any) => {
    const yearA = parseInt(a.reportYear?.year.split("-")[0], 10);
    const yearB = parseInt(b.reportYear?.year.split("-")[0], 10);
    return yearB - yearA;
  }); React.useEffect(() => {
    if (showYearSelector) {
      setData(sortedDataDesc[fiscalYears].documents || sortedDataDesc[fiscalYears].eventDocuments || sortedDataDesc[fiscalYears].reportDocuments || sortedDataDesc[fiscalYears].claimedDividendDocuments || sortedDataDesc[fiscalYears].unclaimedDividendDocuments || sortedDataDesc[fiscalYears].shareholdingPatternDocuments)
    } else {
      setData(sortedDataDesc)
    }
  }, [])

  const handleYearToggle = (e: number) => {
    setFiscalYears(e);
    setData(sortedDataDesc[e].documents || sortedDataDesc[e].eventDocuments || sortedDataDesc[e].reportDocuments || sortedDataDesc[e].claimedDividendDocuments || sortedDataDesc[e].unclaimedDividendDocuments || sortedDataDesc[e].shareholdingPatternDocuments)
  }
  return (
    <section className="bg-[#2F2F2F] text-white">
      {/* Header */}
      <div
        className={`flex justify-between items-center py-5 px-[30px] max-md:px-[20px] relative ${showArrow ? "cursor-pointer" : ""
          }`}
        onClick={onToggle}
      >
        <div className="flex gap-6 items-center max-md:flex-wrap w-[calc(100%-18px)]">
          <h2
            className="text-[26px] max-lg:text-[24px] max-md:text-[20px] max-sm:text-[16px] text-white leading-[100%] tracking-[-2%] font-normal"
          >
            {title}
          </h2>

          {/* Year Selector */}
          {expanded && showYearSelector && (
            <div className="flex gap-4 max-lg:gap-3 items-center">
              <span className="text-[14px] text-[#FFF] leading-[150%] tracking-[-2%] font-bold max-lg:hidden">
                Select Year
              </span>
              <select
                value={fiscalYears}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) => { handleYearToggle(e.target?.selectedIndex) }}
                className="bg-[#2F2F2F] border border-[#EE1C25] text-[#EE1C25] 
                  text-[18px] max-lg:text-[16px] max-md:text-[12px] font-bold 
                  leading-[100%] tracking-[0%] px-6 py-2 focus:outline-0"
              >
                {sortedDataDesc?.map((fy: any, index: number) => {
                  const year = fy?.reportYear?.year;
                  const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';
                  return (
                    <option key={index} value={index}>
                      FY {formattedValue}
                    </option>
                  )
                }
                )}
              </select>
            </div>
          )}
        </div>

        {/* Arrow */}
        {showArrow && (
          <Image
            src="/images/accordian_arrow.svg"
            alt={expanded ? "Collapse" : "Expand"}
            width={18}
            height={8}
            className={`absolute right-[20px] top-[20px] transition-transform duration-300 ${expanded ? "rotate-0" : "rotate-180"
              }`}
          />
        )}
      </div>

      {/* Content */}
      <div
        className={`transition-all duration-500 ease-in-out ${expanded ? "opacity-100" : "max-h-0 opacity-0"} overflow-hidden`}
      >
        <div className="px-[29px] max-md:px-[20px] pb-5">
          <PatterBlockBox links={data} expanded={expanded} onToggle={onToggle} columns={3} />
        </div>
      </div>
    </section>
  );
}
