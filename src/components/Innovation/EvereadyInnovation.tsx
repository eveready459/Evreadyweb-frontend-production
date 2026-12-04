"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import BatterySection from "./BatterySection";
import TorchSection from "./TorchSection";
import SolarSection from "./SolarSection";

export default function EvereadyInnovation() {
    const [activeTab, setActiveTab] = useState("battery");

    return (
        <div className="bg-black text-white pt-12 pb-0 relative max-sm:pt-0 overflow-hidden">
            <div className="relative z-10 w-full max-sm:pt-14">
                {/* Heading */}
                <motion.h2
                    initial={{ opacity: 0, y: 60 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="relative z-10 text-[70px] max-xl:text-[60px] max-md:text-[56px] max-sm:text-[38px] font-extrabold uppercase italic leading-[94%] tracking-[-4%] text-[#EE1C25] mb-5 text-center">
                    Innovation Across the Portfolio
                </motion.h2>

                {/* Tabs */}
                <div className="max-sm:px-5">
                    <div className="relative z-10 flex justify-center max-w-[400px] mx-auto border-b border-white mb-10">
                        {["battery", "torch"].map((id) => (
                            <button
                                key={id}
                                onClick={() => setActiveTab(id)}
                                className={`pb-3 text-[25px] w-[50%] max-md:text-[19px] leading-[150%] tracking-[-2%] transition-all ${activeTab === id
                                    ? "text-[#EE1C25] border-b-5 font-black border-[#EE1C25] -mb-[2px]"
                                    : "text-[#888888] font-normal hover:text-[#EE1C25] cursor-pointer"
                                    }`}
                            >
                                {id === "battery"
                                    ? "Dry Cell Battery"
                                    : id === "torch"
                                        ? "Siren Torch"
                                        : "Solar Lights"}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Tab Content */}
                <div className="flex flex-col items-center gap-10">
                    {activeTab === "battery" && (
                        <>
                            <BatterySection />
                        </>
                    )}

                    {activeTab === "torch" && (
                        <>
                            <TorchSection />
                        </>
                    )}

                    {/* {activeTab === "solar" && (
                        <>
                            <SolarSection/>
                        </>
                    )} */}
                </div>
            </div>



        </div >
    );
}
