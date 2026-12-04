"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import CorporateCommonSection from "./CorporateCommonSection";
import Link from "next/link";

interface DisclosureSectionProps {
  id?: string;
  title: string;
  list: any;
}

const toSlug = (str: string) =>
  str?.toLowerCase().trim().replace(/\s+/g, "-");

const DisclosureSection = ({ id, title, list }: DisclosureSectionProps) => {
  const [expanded, setExpanded] = useState(false);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);

  useEffect(() => {
    if (!list || typeof window === "undefined") return;

    const hash = window.location.hash.replace("#", "");
    if (!hash) return;

    if (id && hash === id) {
      setExpanded(true);
      setPendingScrollId(id);
      return;
    }

    const matchedIndex = list.findIndex(
      (item: any) => toSlug(item?.heading) === hash
    );

    // const 
    if (matchedIndex !== -1) {
      setExpanded(true);
      setExpandedIndex(matchedIndex);
      setPendingScrollId(hash);
    }
  }, [id, list]);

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
  }, [pendingScrollId, expanded, expandedIndex]);

  return (
    <div id={id} className="bg-[#2F2F2F] text-white">
      <div
        className="pt-2 cursor-pointer"
        onClick={() => setExpanded((prev) => !prev)}
      >
        <div className="flex justify-between items-center py-5 px-[30px] max-md:px-[20px] relative">
          <h2 className="text-[26px] max-lg:text-[24px] max-md:text-[20px] max-sm:text-[16px] leading-[100%] tracking-[-2%] font-normal">
            {title}
          </h2>

          <Image
            src="/images/accordian_arrow.svg"
            alt="Toggle"
            width={18}
            height={18}
            priority
            className={`absolute right-[20px] top-[20px] transition-transform duration-300 ${expanded ? "rotate-0" : "rotate-180"
              }`}
          />
        </div>
      </div>

      {expanded && (
        <div className="text-black">
          {list?.map((val: any, index: number) => {
            const slug = toSlug(val?.heading);

            return (
              <div key={index} id={slug}>
                {val?.isLink ? (
                  <div className="flex justify-between items-center py-5 px-[30px] max-md:px-[20px]">
                    <Link href={val?.link} target="_blank">
                      <h2 className="text-[26px] max-lg:text-[24px] max-md:text-[20px] max-sm:text-[16px] text-white leading-[100%] tracking-[-2%] font-normal">
                        {val?.heading}
                      </h2>
                    </Link>
                  </div>
                ) : (
                  <CorporateCommonSection
                    title={val?.heading}
                    showYearSelector={
                      val?.disclosureDocumentsByYear?.length !== 1
                    }
                    links={
                      val?.disclosureDocumentsByYear?.length === 1
                        ? val?.disclosureDocumentsByYear[0]?.documents
                        : val?.disclosureDocumentsByYear
                    }
                    expanded={expandedIndex === index}
                    onToggle={() =>
                      setExpandedIndex(
                        expandedIndex === index ? null : index
                      )
                    }
                    showArrow={true}
                  />
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default DisclosureSection;
