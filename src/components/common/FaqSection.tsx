"use client";
import { useState } from "react";
import Image from "next/image";
import LexicalViewer from "@/components/common/LexicalViewer";;
import { motion, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: any;
  id: string;
}

export default function FaqSection({ faqSection }: { faqSection: any }) {
  const faqs: FAQItem[] = faqSection?.items || [];
  const heading: string = faqSection?.heading;

  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="w-full max-w-[1024px] mx-auto pt-0 pb-8 max-xl:max-w-[90%] max-md:max-w-[95%] max-md:pt-0">
      {heading && (
        <motion.h2
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[35px] max-md:text-[26px] font-normal text-black leading-[100%] tracking-[0%] mb-6"
        >
          {heading}
        </motion.h2>
      )}

      <motion.div
        initial={{ opacity: 0, x: -100 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
        viewport={{ once: false, amount: 0.3 }}
        className="divide-y divide-gray-300"
      >
        {faqs.map((faq, idx) => (
          <div key={faq.id || idx}>
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              className={`flex w-full justify-between items-center py-6 cursor-pointer text-5 leading-[100%] tracking-[0%] text-left transition-colors duration-500 text-[20px] max-md:text-[14px] ${
                openIndex === idx
                  ? "text-[#EE1C25] font-bold"
                  : "text-[#7A7A7A]"
              }`}
            >
              {faq.question}
              <Image
                src={
                  openIndex === idx
                    ? "/images/faq_arrow_up.svg"
                    : "/images/faq_arrow_down.svg"
                }
                alt={openIndex === idx ? "Collapse" : "Expand"}
                width={18}
                height={8}
              />
            </button>

            <AnimatePresence initial={false}>
              {openIndex === idx && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="text-[16px] max-md:text-[14px] font-normal text-[#474747] leading-[33px] max-md:leading-[22px] tracking-[0%] bg-[#eeeeee] p-6 pb-10 max-md:p-5 faq-summary">
                    <LexicalViewer value={faq.answer} />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
