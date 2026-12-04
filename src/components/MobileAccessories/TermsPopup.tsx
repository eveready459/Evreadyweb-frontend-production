"use client";
import React, { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

type PopupProps = {
  data: {
    benefitDescription: string;
  };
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
                <p className="text-[#2E2E2E] text-[18px] max-md:text-[14px] font-bold leading-[168%] tracking-[-2%]">
                  Eveready Industries India Limited (hereinafter referred as “EIIL”) welcomes you to its website and looks forward to a meaningful interaction with you. EIIL respects an individual's right to privacy. This policy lays down our practices with respect to confidentiality and disclosure of personal information. Please familiarise yourself with our privacy practices, as given below. Should you choose to share your personal information with EIIL, it will be assumed that you have no objection to the terms of this privacy policy.
                </p>
                <ul className="text-[#2E2E2E] text-[18px] max-md:text-[14px] font-normal leading-[168%] tracking-[-2%] mb-4">
                  <li>a) Date of manufacturing is less than 9 Months or 6 months from date of purchase, whichever is earlier</li>
                  <li>b) Products are inoperative</li>
                  <li>c) Products are not tampered or damaged or broken physically</li>
                  <li>d) Products are not of other brands</li>
                  <li>e) LED indicators are not working and rest of the product working and vice versa.</li>
                  <li>f) LED light not functional in case of PowerZap Pro & Lithium Power 2-in-1 model.</li>
                  <li>g) Racquet mesh is not working</li>
                  <li>h) Charging USB port not working in case of Lithium Power 2-in-1 model and Charging plug not working in case of Powerzap Pro model</li>
                </ul>
                <p className="text-[#2E2E2E] text-[18px] max-md:text-[14px] font-bold leading-[168%] tracking-[-2%]">
                  In following cases products will not be considered for warranty claim –
                </p>
                <ul className="text-[#2E2E2E] text-[18px] max-md:text-[14px] font-normal leading-[168%] tracking-[-2%]">
                  <li>a) Physical Damage to product</li>
                  <li>b) In case warranty seal has been tempered or broken</li>
                </ul>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
