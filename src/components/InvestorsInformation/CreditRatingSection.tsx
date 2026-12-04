"use client";
import { useState, useEffect } from "react";
import CorporateCommonSection from "./CorporateCommonSection";

const CreditRatingSection = ({ data }: any) => {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  useEffect(() => {

    const hash = window.location.hash.replace("#", "");
    if (!hash) return;
    setPendingScrollId(hash)
    if (hash == 'credit-ratings') {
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
    <>
      <div id="credit-ratings" className="bg-black text-[#000000]  max-md:pb-10 max-sm:pb-5 px-[75px] max-xl:px-[20px] overflow-hidden pt-20 max-md:pt-10">
        {/* credit rating section */}
        <CorporateCommonSection
          title={data?.creditRatingHeading}
          showYearSelector={true}
          links={data?.creditRatingReports}
          expanded={expandedIndex === 1}
          onToggle={() => setExpandedIndex(expandedIndex === 1 ? null : 1)}
          showArrow={true}
        />
      </div>
    </>
  );
};

export default CreditRatingSection;
