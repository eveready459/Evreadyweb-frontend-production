"use client";
import { useState, useEffect } from "react";
import CorporateCommonSection from "./CorporateCommonSection";
import DisclosureSection from "./DisclosureSection";

const CorporateGovernanceSection = ({ data }: any) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  useEffect(() => {

    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    setPendingScrollId(hash)
    if (hash == 'shareholdeing-pattern') {
      setExpandedIndex(0)
    } else if (hash == 'policies') {
      setExpandedIndex(1)
    } else if (hash == 'disclosure') {
      setExpandedIndex(2)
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
    <div className="bg-black pt-20 text-white px-[75px] max-xl:px-5 overflow-hidden max-md:pt-10">
      <h2 className="font-light italic text-[40px] max-lg:text-[36px] max-md:text-[26px] leading-[140%] max-md:leading-[100%] tracking-[-0.03em] uppercase">
        {data?.corporateGovernanceHeading}
      </h2>
      <div id="shareholdeing-pattern" className="pt-4">
        <CorporateCommonSection
          title={data?.shareholdingPatternHeading}
          showYearSelector={true}
          links={data?.shareholdingPatternDocuments}
          expanded={expandedIndex === 0}
          onToggle={() => setExpandedIndex(expandedIndex === 0 ? null : 0)}
          showArrow={true}
        />
      </div>
      <div id="policies" className="pt-2">
        <CorporateCommonSection
          title={data?.policiesHeading}
          showYearSelector={false}
          links={data?.policiesDocuments}
          expanded={expandedIndex === 1}
          onToggle={() => setExpandedIndex(expandedIndex === 1 ? null : 1)}
          showArrow={true}
        />
      </div>
      <div id="disclosure" className="pt-2">
        <DisclosureSection
          id="disclosure"
          title={data?.disclosureHeading}
          list={data?.disclosureList}
        />
      </div>
    </div>
  );
};

export default CorporateGovernanceSection;
