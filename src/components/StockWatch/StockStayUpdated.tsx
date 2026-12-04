"use client";
import React from "react";
import { motion } from "framer-motion";

export default function StockStayUpdated() {
  return (
    <section className="w-full bg-white pt-16 px-13 max-lg:px-[20px]">
      {/* Top Heading Section */}
      <div className="text-center max-w-4xl mx-auto">
        {/* Animated Heading */}
        <motion.h4
          className="text-[#EE1C25] text-[36px] max-md:text-[28px] font-light italic leading-[140%] tracking-[-3%] mb-3"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          STAY UPDATED WITH EVEREADY'S MARKET PERFORMANCE
        </motion.h4>

        {/* Animated Paragraphs */}
        <motion.p
          className="text-[#000] text-[18px] max-md:text-[16px] font-normal leading-[124%] tracking-[-4%] mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          Keep up with the latest business, financial, and stock market updates
          with the Eveready India Share Price Watch. Stay informed about market
          changes, monitor share movements, and access valuable insights in real
          time to optimise your investment decisions.
        </motion.p>

        <motion.p
          className="text-[#000] text-[18px] max-md:text-[16px] font-normal leading-[124%] tracking-[-4%] mb-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
        >
          For those looking to diversify their portfolio and identify potential
          opportunities, Eveready India makes it easy to follow stock performance
          and trends. Our live share price watch ensures that the information you
          access is accurate, timely, and relevant—helping you stay one step
          ahead in your investment journey.
        </motion.p>
      </div>
    </section>
  );
}
