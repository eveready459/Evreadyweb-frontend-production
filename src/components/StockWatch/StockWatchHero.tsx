"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Breadcrumbs from "../common/Breadcrumbs";

interface StockWatchHeroProps {
  scriptLoaded: boolean;
}

const StockWatchHero = ({ scriptLoaded }: StockWatchHeroProps) => {
  const [activeTab, setActiveTab] = useState<"nse" | "bse">("nse");

  const initializeWidget = (id: string) => {
    if (!scriptLoaded) return;

    const integration = (window as any).EurolandToolIntegrationObject;

    if (integration) {
      requestAnimationFrame(() => {
        integration.set(id);
      });
    }
  };

  // Initialize scrolling ticker
  useEffect(() => {
    initializeWidget("ticker");
  }, [scriptLoaded]);

  // Initialize active tab whenever it changes
  useEffect(() => {
    if (!scriptLoaded) return;

    initializeWidget(activeTab === "nse" ? "nseTicker" : "bseTicker");
  }, [scriptLoaded, activeTab]);

  return (
    <section className="w-full">

      {/* Hero */}
      <div className="relative overflow-hidden">

        {/* Background */}
        <Image
          src="/images/stock_watch_hero.jpg"
          alt="Stock Watch"
          fill
          priority
          className="hidden object-cover md:block"
        />

        <Image
          src="/images/stock_watch_hero_mob.jpg"
          alt="Stock Watch"
          fill
          priority
          className="object-cover md:hidden"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-10 py-20">

          <Breadcrumbs />

          <div className="mt-10 grid lg:grid-cols-2 gap-12 items-center">

            {/* Left Content */}
            <div>

              <motion.h6
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: .8 }}
                viewport={{ once: true }}
                className="text-[#EE1C25] italic uppercase font-extrabold
                       text-5xl sm:text-6xl lg:text-8xl leading-none"
              >
                Share
                <br />
                Price
              </motion.h6>

              <motion.h5
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: .8, delay: .2 }}
                viewport={{ once: true }}
                className="mt-5 text-white text-2xl lg:text-3xl font-semibold"
              >
                Reflecting Progress, Driving Trust
              </motion.h5>

            </div>

            {/* Right Card */}
            <div className="bg-transparent rounded-2xl shadow-xl overflow-hidden">

              {/* <div className="flex border-b">

                <button
                  onClick={() => setActiveTab("nse")}
                  className={`flex-1 py-3 font-semibold transition ${activeTab === "nse"
                    ? "bg-red-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  NSE
                </button>

                <button
                  onClick={() => setActiveTab("bse")}
                  className={`flex-1 py-3 font-semibold transition ${activeTab === "bse"
                    ? "bg-red-600 text-white"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  BSE
                </button>

              </div>

              <div className="min-h-[80px]"> */}

              {/* {activeTab === "nse" && (
                  <iframe
                    id="nseTicker"
                    title="NSE"
                    src="https://asia.tools.euroland.com/tools/ticker/scrolling/?companycode=IN-531508&v=NSE&lang=en-gb"
                    className="w-full border-0"
                    scrolling="no"
                    onLoad={() => initializeWidget("nseTicker")}
                  />
                )}

                {activeTab === "bse" && (
                  <iframe
                    id="bseTicker"
                    title="BSE"
                    src="https://asia.tools.euroland.com/tools/ticker/scrolling/?companycode=IN-531508&v=BSE&lang=en-gb"
                    className="w-full border-0"
                    scrolling="no"
                    onLoad={() => initializeWidget("bseTicker")}
                  />
                )} */}

              <iframe
                id="nseTicker"
                title="Nse Ticker"
                src="https://asia.tools.euroland.com/tools/ticker/scrolling/?companycode=IN-531508&lang=en-gb"
                className="w-full border-0"
                scrolling="no"
                onLoad={() => initializeWidget("nseTicker")}
              />
              {/* </div> */}

            </div>

          </div>

        </div>

      </div>

      {/* Bottom Scrolling Ticker */}

      <div className="bg-black shadow py-4 md:py-6">

        <iframe
          id="ticker"
          title="Ticker"
          src="https://asia.tools.euroland.com/tools/ticker/scrolling/?companycode=IN-531508&v=scrolling&lang=en-gb"
          className="w-full border-0"
          scrolling="no"
          onLoad={() => initializeWidget("ticker")}
        />

      </div>

    </section>
  );
};

export default StockWatchHero;