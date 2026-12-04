"use client";

import React from "react";
import clsx from "clsx";

interface FilterButtonProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

const FilterButtonMenu = React.forwardRef<
  HTMLButtonElement,
  FilterButtonProps
>(({ label, active = false, onClick }, ref) => {
  return (
    <button
      ref={ref}
      onClick={onClick}
      className={clsx(
        "relative text-[16px] max-2xl:text-[14px] max-md:text-[12px] uppercase tracking-[-0.03em] text-center px-2.5 max-xl:px-1.5 py-1 h-[53px] max-xl:h-[50px] max-lg:h-[48px] max-sm:h-[40px] transition-colors cursor-pointer",
        "group",
        active
          ? "text-[#EE1C25] font-bold text-[13px]"
          : "text-[#6B6B6B] hover:text-[#EE1C25] text-[13px] font-light "
      )}
    >
      {label}

      <span
        className={clsx(
          "absolute left-0 bottom-[-1px] max-sm:bottom-[-6px] max-lg:bottom-[-3px] w-full h-[2px] bg-[#EE1C25] origin-left transition-transform duration-200",
          active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        )}
      />
    </button>
  );
});

FilterButtonMenu.displayName = "FilterButtonMenu";

export default FilterButtonMenu;
