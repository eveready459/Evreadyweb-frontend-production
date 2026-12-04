"use client";
import React, { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer} from 'recharts';
import { motion } from "framer-motion";

const dataBSE = [
    { time: '09:30', price: 320 },
    { time: '10:00', price: 330 },
    { time: '10:30', price: 340 },
    { time: '11:00', price: 345 },
    { time: '12:00', price: 355 },
    { time: '13:00', price: 365 },
    { time: '14:00', price: 375 },
    { time: '15:00', price: 380 },
    { time: '15:30', price: 378 },
];

const dataNSE = [
    { time: '09:30', price: 300 },
    { time: '10:00', price: 310 },
    { time: '10:30', price: 320 },
    { time: '11:00', price: 330 },
    { time: '12:00', price: 340 },
    { time: '13:00', price: 350 },
    { time: '14:00', price: 360 },
    { time: '15:00', price: 370 },
    { time: '15:30', price: 368 },
];

const SharePriceToday = () => {
    const [selectedTab, setSelectedTab] = useState(0);

    return (
        <section className="w-full pt-16 px-13 max-lg:px-[20px]">
            <div className="w-full max-w-[1160px] mx-auto">
                <div className="w-full h-[600px] max-sm:h-[400px]">
                    {/* Tabs */}
                    <div className="flex justify-between max-sm:flex-col">
                        <motion.h5
          className="text-[#EE1C25] text-[36px] max-md:text-[26px] font-light italic leading-[140%] tracking-[-3%] uppercase max-sm:mb-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Share Price Today
        </motion.h5>
                        
                        <div className="flex justify-start mb-0">
                            <div
                                className={`${selectedTab === 0
                                    ? 'bg-[#EE1C25] border-[#EE1C25]'
                                    : 'bg-[#252525]'
                                    } py-6 px-6 cursor-pointer rounded-t-[30px] text-[#D9D9D9] text-base max-md:py-5 max-md:px-3 max-md:text-[14px] font-normal leading-[150%] tracking-[-2%]`}
                                onClick={() => setSelectedTab(0)}
                                role="button"
                                tabIndex={0}
                                onKeyPress={(e) => { if (e.key === 'Enter') setSelectedTab(0); }}
                            >
                                BSE Share Price
                            </div>
                            <div
                                className={`${selectedTab === 1
                                    ? 'bg-[#EE1C25] border-[#EE1C25]'
                                    : 'bg-[#252525]'
                                    } py-6 px-6 cursor-pointer rounded-t-[30px] text-[#D9D9D9] text-base max-md:py-5 max-md:px-3 max-md:text-[14px] font-normal leading-[150%] tracking-[-2%] ml-2`}
                                onClick={() => setSelectedTab(1)}
                                role="button"
                                tabIndex={0}
                                onKeyPress={(e) => { if (e.key === 'Enter') setSelectedTab(1); }}
                            >
                                NSE Share Price
                            </div>
                        </div>
                    </div>
                    {/* Chart */}
                    <ResponsiveContainer width="100%" height="90%" className="bg-black p-6">
                        <AreaChart data={selectedTab === 0 ? dataBSE : dataNSE}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ff0000" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#ff0000" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                            <XAxis dataKey="time" stroke="#fff" />
                            <YAxis stroke="#fff" />
                            <Tooltip />
                            <Area
                                type="monotone"
                                dataKey="price"
                                stroke="#ff0000"
                                fill="url(#colorPrice)"
                                activeDot={{ r: 8 }}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
                {/* Time period buttons */}
                <div className="flex gap-0.5 mt-[12px] max-md:mt-0  max-sm:mt-[76px]">
                    <button
                        className={`${selectedTab === 0
                            ? 'bg-[#EE1C25]'
                            : 'bg-[#252525]'
                            } py-2 px-6 rounded-b-[10px] cursor-pointer text-white text-base max-sm:text-[14px] max-sm:px-3`}
                        onClick={() => setSelectedTab(0)}
                    >
                        1 Day
                    </button>
                    <button
                        className={`${selectedTab === 1
                            ? 'bg-[#EE1C25]'
                            : 'bg-[#252525]'
                            } py-2 px-6 rounded-b-[10px] cursor-pointer text-white text-base max-sm:text-[14px] max-sm:px-3`}
                        onClick={() => setSelectedTab(1)}
                    >
                        1 Week
                    </button>
                    <button
                        className={`${selectedTab === 2
                            ? 'bg-[#EE1C25]'
                            : 'bg-[#252525]'
                            } py-2 px-6 rounded-b-[10px] cursor-pointer text-white text-base max-sm:text-[14px] max-sm:px-3`}
                        onClick={() => setSelectedTab(2)}
                    >
                        3 Months
                    </button>
                    <button
                        className={`${selectedTab === 3
                            ? 'bg-[#EE1C25]'
                            : 'bg-[#252525]'
                            } py-2 px-6 rounded-b-[10px] cursor-pointer text-white text-base max-sm:text-[14px] max-sm:px-3`}
                        onClick={() => setSelectedTab(3)}
                    >
                        1 Year
                    </button>
                    <button
                        className={`${selectedTab === 4
                            ? 'bg-[#EE1C25]'
                            : 'bg-[#252525]'
                            } py-2 px-6 rounded-b-[10px] cursor-pointer text-white text-base max-sm:text-[14px] max-sm:px-3`}
                        onClick={() => setSelectedTab(4)}
                    >
                        5 Years
                    </button>
                </div>
            </div>
        </section>
    );
};

export default SharePriceToday;
