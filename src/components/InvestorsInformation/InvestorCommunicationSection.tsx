"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import CorporateCommonSection from "./CorporateCommonSection";

const InvestorCommunicationSetion = ({
  investorCommunication, physicalShareholders, others, transfer
}: any) => {
  const [isOpen, setIsOpen] = useState(true);
  const [expanded, setExpanded] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  useEffect(() => {

    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    setPendingScrollId(hash)
    if (hash == 'annual-returns') {
      setExpandedIndex(1)
    }
  }, []);

  useEffect(() => {
    if (!pendingScrollId) return;

    const el = document.getElementById(pendingScrollId);
    if (el) {
      const y =
        el.getBoundingClientRect().top +
        window.pageYOffset -
        90;

      window.scrollTo({
        top: y,
        behavior: "smooth",
      });
    }

    setPendingScrollId(null);
  }, [pendingScrollId, expandedIndex]);


  return (
    <div className="bg-[#00000033] text-[#000000] py-20 max-md:py-10 px-[82px] max-xl:px-[20px] overflow-hidden">
      <div
        className="flex justify-between items-center cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h2 className="font-light italic text-[40px] max-lg:text-[36px] max-md:text-[26px] leading-[140%] max-md:leading-[100%] tracking-[-0.03em] uppercase max-lg:max-w-[90%]">
          {investorCommunication?.investorCommunicationHeading}
        </h2>
        <Image
          src="/images/accordian_arrow.svg"
          alt="Toggle"
          width={18}
          height={18}
          priority
          className={`transition-transform duration-300 ${expanded ? "rotate-0" : "rotate-180"} brightness-0`}
        />
      </div>

      {/* Accordion Content */}
      <div
        className={`transition-all duration-500 ease-in-out ${isOpen ? "max-h-full opacity-100 mt-6" : "max-h-0 opacity-0 mt-0"} overflow-hidden`}
      >
        {
          investorCommunication?.investorCommunicationList.map((val: any, index: number) => (
            <div id="annual-returns" className="pb-3" key={index}>
              <CorporateCommonSection
                title={val?.CommunicationHeading}
                showYearSelector={true}
                links={val?.communicationDocuments}
                expanded={expandedIndex === 1}
                onToggle={() => setExpandedIndex(expandedIndex === 1 ? null : 1)}
                showArrow={true}
              />
            </div>
          ))
        }
        <div className="pb-3">
          <CorporateCommonSection
            title={physicalShareholders?.physicalShareholdersHeading}
            showYearSelector={false}
            links={physicalShareholders?.physicalShareholdersDocuments}
            expanded={expandedIndex === 2}
            onToggle={() => setExpandedIndex(expandedIndex === 2 ? null : 2)}
            showArrow={true}
          />
        </div>

        <div className="pb-3">
          <CorporateCommonSection
            title={transfer?.transferHeading}
            showYearSelector={false}
            links={transfer?.transferDocuments}
            expanded={expandedIndex === 3}
            onToggle={() => setExpandedIndex(expandedIndex === 3 ? null : 3)}
            showArrow={true}
          />
        </div>

        <CorporateCommonSection
          title={others?.othersHeading}
          showYearSelector={false}
          links={others?.othersDocuments}
          expanded={expandedIndex === 4}
          onToggle={() => setExpandedIndex(expandedIndex === 4 ? null : 4)}
          showArrow={true}
        />
      </div>
    </div>
  );
};

export default InvestorCommunicationSetion;
