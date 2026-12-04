"use client";
import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import LexicalViewer from "../common/LexicalViewer";

interface Director {
  directorsName: string;
  directorDesignation: string;
  directorImage: { url: string };
  directorDetails: any;
  otherDirectorships: { companyname: string, position: string, id: string }[]
  id: string;
}

interface DirectorPopupProps {
  director: Director | null;
  onClose: () => void;
}

export default function DirectorPopup({
  director,
  onClose,
}: DirectorPopupProps) {
  const [isScrolling, setIsScrolling] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (director) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [director]);

  useEffect(() => {
    const handleScroll = () => {
      if (contentRef.current) {
        setIsScrolling(contentRef.current.scrollTop > 0);
      }
    };
    const refCurrent = contentRef.current;
    refCurrent?.addEventListener("scroll", handleScroll);
    return () => refCurrent?.removeEventListener("scroll", handleScroll);
  }, []);

  if (!director) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-2"
        onClick={onClose}
      >
        <motion.div
          ref={contentRef}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          style={{
            opacity: 1,
            transform: "rotate(0deg)",
          }}
          className="bg-white p-10 max-sm:p-5 relative flex flex-col md:flex-row w-full max-w-[1050px] max-h-[90vh] h-auto md:h-[480px] border-[6px] border-[#EE1C25] overflow-hidden"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer z-50"
          >
            <span className="transition-transform duration-500 hover:-rotate-180">
              ✕
            </span>
          </button>

          {/* Left Side Image */}
          <div className="w-[300px] max-md:w-[200px] max-sm:w-[130px] relative border-b md:border-b-0 md:border-r border-gray-200">
            {director.directorImage?.url && (
              <Image
                src={director.directorImage.url}
                alt={director.directorsName}
                width={300}
                height={300}
                className="object-cover w-full h-full"
                quality={100}
              />
            )}
            {/* {director.directorImage?.mobile?.url && (
    <Image
      src={director.directorImage.mobile.url}
      alt={director.directorsName}
      fill
      priority
      className="object-cover block md:hidden"
      quality={100}
    />
  )} */}
          </div>

          {/* Right Side Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Sticky Header */}
            {/* Sticky Header */}
            <div
              className={`sticky top-0 z-40 bg-white px-4 py-0 max-md:px-0 max-sm:py-2 ${isScrolling ? "shadow-md" : ""
                }`}
            >
              <div className={`border-b-2 border-[#EE1C25] pb-1 w-full`}>
                <h2 className="text-[22px] max-xl:text-[18px] max-md:text-[16px] font-black italic text-[#EE1C25] uppercase mb-1">
                  {director.directorsName}
                </h2>
                <p className="text-[18px] max-xl:text-[15px] max-md:text-[14px] font-bold text-[#2e2e2e]">
                  {director.directorDesignation}
                </p>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="board_director_popup flex-1 overflow-y-auto custom_srollbar p-4 max-md:px-0  max-md:pt-0 text-[16px] max-md:text-[14px] font-normal text-[#2e2e2e] space-y-4">
              
              <LexicalViewer value={director?.directorDetails} />

              {
                director?.otherDirectorships.length !== 0 && (
                  <div>
                    <h3 className="text-[18px] max-md:text-[16px] font-bold text-[#EE1C25] leading-[168%] tracking-[-2%] mt-4">
                      Other Directorships
                    </h3>
                    <ul className="text-[16px] max-md:text-[14px] font-semibold leading-[100%] tracking-[0%] text-black">
                      {
                        director?.otherDirectorships.map((item: any, index: number) => (
                          <li key={index} className="relative">
                            <div className="flex justify-between py-4 gap-2">
                              <span>{item?.companyname}</span>
                              <span className="text-[16px] max-md:text-[14px] font-normal leading-[100%] tracking-[0%] text-[#505050] text-right">{item?.position}</span>
                            </div>
                            <Image
                              src={"/images/popup_devider.png"}
                              alt="Divider"
                              width={100}
                              height={1}
                              priority
                              className="w-full h-[1px]"
                            />
                          </li>
                        ))
                      }
                    </ul>
                  </div>
                )
              }

            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
