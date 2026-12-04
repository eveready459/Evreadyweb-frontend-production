'use client';
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StockTicker from "./StockTicker";

export default function TickerCarousel() {
  const [current, setCurrent] = useState(0);

  // Stock data list
  const tickers = [
    { exchange: "NSE", value: 280.25, change: 2.75, percent: 0.99 },
    { exchange: "BSE", value: 282.82, change: 1.20, percent: 0.45 },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % tickers.length);
    }, 4000); // switch every 4s
    return () => clearInterval(interval);
  }, [tickers.length]);

  return (
    <div className="overflow-hidden h-[120px] flex items-center">
      <AnimatePresence mode="wait">
        <motion.div
          key={tickers[current].exchange}
          initial={{ y: 40, opacity: 0 }}     // comes from below
          animate={{ y: 0, opacity: 1 }}      // stays in center
          exit={{ y: -40, opacity: 0 }}       // goes up & fades
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="w-full"
        >
          <StockTicker
            exchange={tickers[current].exchange as "NSE" | "BSE"}
            value={tickers[current].value}
            change={tickers[current].change}
            percent={tickers[current].percent}
          />
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
