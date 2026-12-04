'use client';

import CustomButton from "../common/CustomButton";

const tabs = [
  { label: "Corporate Governance", id: "corporate-governance" },
  { label: "Disclosure", id: "disclosure" },
  { label: "Credit Rating", id: "credit-rating" },
  { label: "Dividend updates", id: "dividend-updates" },
  { label: "Events", id: "events" },
  { label: "Investor Communication", id: "investor-communication" },
];

const InvestorInformationTabSection = () => {
  const handleClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 150;
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }
  };

  return (
    <div className="bg-black pb-5 max-md:pb-10 max-sm:pb-5 pt-[13px] px-[70px] max-xl:px-[20px] overflow-hidden">
      <div className="flex gap-2 px-2 overflow-x-auto">
        {tabs.map((tab, index) => (
          <CustomButton
            key={index}
            onClick={() => handleClick(tab.id)}
            className="flex-shrink-0"
          >
            {tab.label}
          </CustomButton>
        ))}
      </div>
    </div>

  );
};

export default InvestorInformationTabSection;
