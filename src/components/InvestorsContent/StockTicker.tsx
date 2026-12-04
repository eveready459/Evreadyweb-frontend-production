'use client';
import { motion } from "framer-motion";
import Image from "next/image";

type StockTickerProps = {
  exchange: "NSE" | "BSE";
  value: number;
  change: number;
  percent: number;
};

export default function StockTicker({ exchange, value, change, percent }: StockTickerProps) {
  // Green if positive, red if negative
  const isPositive = change >= 0;
  const changeText = `${isPositive ? "+" : ""}${change} (${percent}%) today`;

  return (
    <motion.div
      className="flex gap-2 pl-20 items-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Exchange Box */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="bg-[#ee1c25] border-[5px] h-12 border-white py-1.5 px-[15px] text-white flex items-center justify-center uppercase font-bold"
      >
        {exchange}
      </motion.div>

      {/* Text block */}
      <motion.div
        className="flex gap-2 flex-col"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
      >
        <span className="text-[#D9D9D9] font-normal italic uppercase text-[27px] leading-[89%] tracking-[-3%]">
          {changeText}
        </span>
        <h6 className="text-[#FFF] font-extrabold italic uppercase text-[70px] leading-[77%] tracking-[-3%]">
          <sup className="font-normal text-[36px]">₹</sup>{value}
        </h6>
      </motion.div>

      {/* Growth Icon */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: "easeOut", delay: 0.6 }}
      >
        <Image
          src="/images/growth_anim.png"
          alt="growth"
          width={36}
          height={82}
          priority
        />
      </motion.div>
    </motion.div>
  );
}
