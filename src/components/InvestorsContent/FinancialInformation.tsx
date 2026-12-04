"use client";
import React, { useState, useEffect } from "react";
import AnnualReports from "./AnnualReports";
import FinancialStats from "./FinancialStats";
import PresentationsContent from "./PresentationsContent";
import { motion } from "framer-motion";

const FinancialInformation = ({ data }: any) => {
  const tabs: string[] = [data?.tab1Name, data?.tab2Name, data?.tab3Name];
  const tablists = ["financial-results", "annual-reports", "presentation"];

  const [activeTab, setActiveTab] = useState<string>(tabs[0]);
  const [index, setIndex] = useState(0);

  const tabRefs = tabs.reduce<
    Record<string, React.RefObject<HTMLButtonElement | null>>
  >((acc, tab) => {
    acc[tab] = React.createRef<HTMLButtonElement>();
    return acc;
  }, {});

  const activateTabFromHash = () => {
    const hash = window.location.hash.replace("#", "");
    const tabIndex = tablists.indexOf(hash);

    if (tabIndex !== -1) {
      setActiveTab(tabs[tabIndex]);

      const section = document.getElementById("financial-information");
      if (section) {
        const y =
          section.getBoundingClientRect().top +
          window.pageYOffset -
          100;

        window.scrollTo({
          top: y,
          behavior: "smooth",
        });
      }

      setTimeout(() => {
        tabRefs[tabs[tabIndex]]?.current?.scrollIntoView({
          behavior: "smooth",
          inline: "center",
          block: "nearest",
        });
      }, 100);
    }
  };

  const handleTabClick = (tab: string, tabId: string) => {
    setActiveTab(tab);
    window.history.replaceState(null, "", `#${tabId}`);
    tabRefs[tab]?.current?.scrollIntoView({
      behavior: "smooth",
      inline: "center",
      block: "nearest",
    });
  };

  useEffect(() => {
    if (typeof window === "undefined") return;

    activateTabFromHash();
    window.addEventListener("hashchange", activateTabFromHash);

    return () => {
      window.removeEventListener("hashchange", activateTabFromHash);
    };
  }, [data]);

  return (
    <section
      id="financial-information"
      className="bg-black w-full px-[40px] max-md:px-[20px] py-[70px] max-sm:pb-0 max-sm:pt-10"
    >
      <motion.h1
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: false, amount: 0.3 }}
        className="text-[56px] max-xl:text-[46px] max-lg:text-[34px] leading-[140%] max-md:leading-[110%] tracking-[-3%] uppercase text-white font-light italic mb-6"
      >
        {data?.financialHeading}
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: false, amount: 0.3 }}
        className="before:content-[''] before:inline-block before:w-full before:h-[1px] before:absolute before:bottom-[2px] before:bg-white relative"
      >
        <div className="flex space-x-8 mb-[2px] overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing">
          {tabs.map((tab, i) => (
            <button
              key={tab}
              id={tablists[i]}
              ref={tabRefs[tab]}
              onClick={() => handleTabClick(tab, tablists[i])}
              className={`whitespace-nowrap text-[25px] max-lg:text-[22px] max-md:text-[18px] font-normal leading-[140%] tracking-[-3%] pb-4 cursor-pointer transition-all duration-300 ease-in-out relative before:content-[''] before:inline-block before:w-full before:h-[5px] before:absolute before:bottom-0 before:transition-all before:duration-300 ${activeTab === tab
                  ? "text-[#EE1C25] !font-black before:bg-[#ee1c25]"
                  : "text-[#888888] before:bg-transparent"
                }`}
            >
              {tab}
            </button>
          ))}

          {activeTab === data?.tab3Name && (
            <div className="ml-auto flex items-center space-x-2 mb-4">
              <span className="text-sm text-white font-normal leading-[150%] tracking-[-2%] max-lg:hidden">
                Select Year
              </span>
              <select
                className="bg-black border border-[#EE1C25] text-[#EE1C25] text-[18px] max-lg:text-[16px] font-bold leading-[100%] tracking-[0%] px-6 py-3 focus:outline-0"
                value={index}
                onChange={(e) => setIndex(e.target.selectedIndex)}
              >
                {data?.tab3Reports?.map((values: any, index: number) => {
                  const year = values?.reportYear?.year;
                  const formattedValue = year
                    ? `${year.split("-")[0]}-${year.split("-")[1]}`
                    : "";
                  return (
                    <option key={`${index}-${formattedValue}`} value={index}>
                      FY {formattedValue}
                    </option>
                  );
                })}
              </select>
            </div>
          )}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: false, amount: 0.3 }}
        className="space-y-4"
      >
        {activeTab === data?.tab1Name && (
          <div className="space-y-6 bg-[#2F2F2F] px-8 max-lg:px-5 py-15 max-md:py-10">
            <FinancialStats
              data={data?.tab2Reports}
              documents={data?.financialReportDownload}
            />
          </div>
        )}

        {activeTab === data?.tab2Name && (
          <div className="space-y-6">
            <AnnualReports
              heading={data?.tab2Heading}
              reports={data?.tab2Reports}
              subsidiaryComapnies={data?.tab2SubsidiaryCompanies}
              associateAccounts={data?.tab2AssociateAccounts}
            />
          </div>
        )}

        {activeTab === data?.tab3Name && (
          <div className="space-y-6 bg-[#2F2F2F] p-10 max-md:px-5 max-md:pt-10">
            <PresentationsContent
              heading={data?.tab3Heading}
              reports={data?.tab3Reports}
              index={index}
            />
          </div>
        )}
      </motion.div>
    </section>
  );
};

export default FinancialInformation;
