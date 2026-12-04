"use client";
import Image from "next/image";
import Link from "next/link";
import LexicalViewer from "@/components/common/LexicalViewer";

interface PatterBlockBoxProps {
  links: any;
  expanded: boolean; // controlled state
  onToggle: () => void; // toggle callback
  columns?: 3 | 4; // NEW: control how many columns
}

const PatterBlockBox = ({
  links,
  expanded,
  onToggle,
  columns = 4,
}: PatterBlockBoxProps) => {
  // const visibleLinks = expanded ? links : links.slice(0, 4);
  const colClass =
    columns === 3
      ? "[width:calc(33.33%-20px)] max-lg:[width:calc(50%-20px)] max-md:w-full"
      : "[width:calc(25%-20px)] max-xl:[width:calc(33.33%-20px)] max-lg:[width:calc(50%-20px)] max-md:w-full";

  return (
    <div className="flex justify-center relative">
      {links.length > 4 && (
        <button
          onClick={onToggle}
          className="absolute -top-16 right-0 w-10 h-10 flex items-center justify-center "
        >
          <Image
            src={expanded ? "/images/uparrow.svg" : "/images/downarrow.svg"}
            alt={expanded ? "Collapse" : "Expand"}
            width={20}
            height={20}
            className="cursor-pointer"
          />
        </button>
      )}

      <div className="flex flex-wrap gap-6 w-full">
        {links.map((val: any, idx: number) => (
          <Link
            key={idx}
            href={val?.file?.url || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className={`relative ${colClass} 
                       bg-[#606060] border-[4px] border-[#606060] px-6 py-8 min-h-[129px] 
                       flex items-center justify-between group 
                       transition-all duration-300 ease-in-out 
                       hover:border-[#EE1C25] hover:bg-[#171717] max-xl:border-[#EE1C25]`}
          >
            {/* Text */}
            <div
              className="text-[20px] font-extrabold italic leading-[120%] tracking-[-3%] text-[#DFDFDF] uppercase 
                          max-xl:text-[15px] max-lg:text-[14px]"
            >
              {/* <LexicalViewer value={val?.documentHeading} /> */}
              <p>{val?.documentHeadings}</p>
            </div>

            {/* Arrow Icon Animation */}
            <div className="absolute -top-[4px] -right-[4px]">
              <div className="w-[43px] h-[43px] bg-red-600 flex items-center justify-center overflow-hidden">
                <Image
                  src="/images/arrow_rotate.svg"
                  alt="Go"
                  width={20}
                  height={20}
                  className="transition-all duration-500 group-hover:-translate-y-10 group-hover:translate-x-10"
                  priority
                />
                <Image
                  src="/images/arrow_rotate.svg"
                  alt="Go"
                  width={20}
                  height={20}
                  className="transition-all duration-300 translate-y-5 -translate-x-5 opacity-0 absolute 
                             group-hover:translate-y-0 group-hover:opacity-100 group-hover:translate-x-0"
                  priority
                />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default PatterBlockBox;
