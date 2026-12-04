"use client";
import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type PopupProps = {
  data: any;
  setIsPopupOpen: (value: boolean) => void;
};

export default function TermsPopup({
  data,
  setIsPopupOpen,
}: PopupProps) {

  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    popupRef.current?.focus();
    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 px-4"
      >
        <motion.div
          ref={popupRef}
          id="popup-content"
          tabIndex={-1}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "100%" }}
          transition={{ duration: 0.4 }}
          className="bg-white text-black max-w-[1100px] w-full p-8 relative z-50 border-4 border-[#EE1C25] min-h-[540px] max-h-[90vh] overflow-hidden max-md:p-4 max-md:pt-10 flex flex-col outline-0"
        >
          <button
            onClick={() => setIsPopupOpen(false)}
            className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
              ✕
            </span>
          </button>

          <div className="relative flex items-center justify-center">
            <motion.div
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -50, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full max-h-[80vh] overflow-auto w-full text-left text-black text-[18px] leading-[168%] tracking-[-2%] px-2 max-lg:text-[16px] max-md:text-[14px]"
            >
              <div className="overflow-auto h-full">
                <h2 className="text-[#EE1C25] text-[22px] max-md:text-[18px] italic font-extrabold leading-[100%] tracking-[0] uppercase border-b border-[#EE1C25] inline-block pb-2 mb-5">
                  Privacy Policy
                </h2>
                {
                  data.map((item: any, i: number) => (
                    <div key={i}>
                      <p className="text-[#2E2E2E] text-[18px] max-md:text-[14px] font-bold leading-[168%] tracking-[-2%]">
                        {item?.condition_group?.condition_heading}
                      </p>
                      {
                        <ol className="text-[#2E2E2E] text-[18px] max-md:text-[14px] font-normal leading-[168%] tracking-[-2%] mb-4">
                          {
                            item?.condition_group?.condition_points.map((items:any,index:number)=>(
                              <li key={index}>{items?.point}</li>
                            ))
                          }
                        </ol>
                      }
                    </div>
                  ))
                }
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
