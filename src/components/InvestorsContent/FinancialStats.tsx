"use client";
import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from "recharts";

const statsTabs = [
    { key: "turnover", label: "Turnover" },
    { key: "ebitda", label: "EBITDA" },
    { key: "pat", label: "Profit After Tax" },
    { key: "cfo", label: "Cash From Operations" },
    { key: "eps", label: "EPS" },
    { key: "dps", label: "DPS" },
    { key: "mcap", label: "Market Capitalisation" },
];

const statLabels: Record<string, { label: string; showCR: boolean; showRupees: boolean }> = {
    turnover: { label: "Turnover", showCR: true, showRupees: false },
    ebitda: { label: "EBITDA", showCR: true, showRupees: false },
    pat: { label: "Profit After Tax", showCR: true, showRupees: false },
    cfo: { label: "Cash From Operations", showCR: true, showRupees: false },
    eps: { label: "EPS", showCR: false, showRupees: true },
    dps: { label: "DPS", showCR: false, showRupees: false },
    mcap: { label: "Market Capitalisation", showCR: true, showRupees: false },
};

type ReportItem = {
    reportYear?: { year?: string };
    reports?: Record<string, number>;
};

function transformReportsToChartData(reportItems: ReportItem[]) {
    if (!Array.isArray(reportItems)) return [];

    return reportItems.map((item) => {
        const yearStr = item?.reportYear?.year || "N/A";
        const [start, end] = yearStr.split("-");
        const yearLabel = end ? `${start}-${end.slice(-2)}` : yearStr;

        return {
            year: yearLabel,
            ...(item.reports || {}),
        };
    });
}

const formatNumber = (num: number) => {
    return new Intl.NumberFormat("en-IN").format(num);
};

const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
        const dataKey = payload[0].dataKey;
        const value = payload[0].value;
        const statConfig = statLabels[dataKey] || { label: dataKey, showCR: true };

        return (
            <div className="bg-[#222] border border-[#444] p-3 rounded">
                <p className="text-white font-bold">{`Year: ${label}`}</p>
                <p className="text-white">
                    {`${statConfig.label}: ${formatNumber(value)}${statConfig.showCR ? " CR" : ""}`}
                </p>
            </div>
        );
    }
    return null;
};

const CustomYAxisTick = ({ x, y, payload, activeTab }: any) => {
    const value = payload.value;
    const formattedValue = formatNumber(value);
    const statConfig = statLabels[activeTab] || {
        label: activeTab,
        showCR: true,
    };

    return (
        <g transform={`translate(${x},${y})`}>
            <text x={0} y={0} dy={4} textAnchor="end" fill="#fff" fontSize="12">
                {formattedValue}
            </text>
        </g>
    );
};

export default function FinancialStats({ data, documents }: any) {
    const [activeTab, setActiveTab] = useState("turnover");
    const [fy, setFy] = useState(0);
    const chartData = transformReportsToChartData(data || []);
    const statConfig = statLabels[activeTab] || {
        label: activeTab,
        showCR: true,
    };
    const sortedDataDesc = documents.sort((a: any, b: any) => {
        const yearA = parseInt(a.financialYear.year.split("-")[0], 10);
        const yearB = parseInt(b.financialYear.year.split("-")[0], 10);
        return yearB - yearA;
    });

    const tabRefs = statsTabs.reduce(
        (acc, tab) => {
            acc[tab.key] = useRef<HTMLButtonElement | null>(null);
            return acc;
        },
        {} as Record<string, any>
    );

    const handleTabClick = (key: string) => {
        setActiveTab(key);
        tabRefs[key]?.current?.scrollIntoView({
            behavior: "smooth",
            inline: "center",
            block: "nearest",
        });
    };
    return (
        <>

            <div>
                <div className="before:content-[''] before:inline-block before:w-full before:h-[1px] before:absolute before:bottom-[2px] before:left-0 before:right-0 before:bg-white relative">
                    <div className="flex gap-8 mb-20 max-md:mb-10 mt-12 overflow-x-auto scrollbar-hide cursor-grab active:cursor-grabbing">
                        {statsTabs.map((tab) => (
                            <button
                                key={tab.key}
                                ref={tabRefs[tab.key]}
                                onClick={() => handleTabClick(tab.key)}
                                className={`whitespace-nowrap pb-2 font-normal text-[25px] max-lg:text-[22px] max-md:text-[18px] cursor-pointer transition-all duration-300 ease-in-out relative before:content-[''] before:inline-block before:w-full before:h-[5px] before:absolute before:bottom-0 before:transition-all before:duration-300 ${activeTab === tab.key
                                    ? "text-[#EE1C25] !font-black before:bg-[#ee1c25]"
                                    : "text-[#888888] before:bg-transparent"
                                    }`}
                            >
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={chartData}>
                            <XAxis dataKey="year" stroke="#fff" fontSize="12" />
                            <YAxis
                                stroke="#fff"
                                tick={(props) => (
                                    <CustomYAxisTick {...props} activeTab={activeTab} />
                                )}
                                label={{
                                    value: statConfig.showCR
                                        ? `${statConfig.label} in CR`
                                        : statConfig.showRupees ? `${statConfig.label} in RUPEES` : statConfig.label,
                                    angle: -90,
                                    position: "insideLeft",
                                    style: {
                                        textAnchor: "middle",
                                        fill: "#fff",
                                        fontSize: "12px",
                                    },
                                }}
                            />
                            <CartesianGrid stroke="#555" vertical={false} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar
                                dataKey={activeTab}
                                fill="#b0b0b0"
                                barSize={50}
                                radius={[0, 0, 0, 0]}
                            />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="flex justify-end items-center mt-6 max-lg:flex-wrap max-lg:justify-center max-lg:gap-4">
                    {/* <span className="px-4 py-2 text-[20px] text-[#9D9D9D] uppercase italic leading-[114%] tracking-[-3%] max-sm:text-[14px]">
                        {sortedDataDesc[fy]?.document?.url && (
                            <Link
                                target="_blank"
                                href={sortedDataDesc[fy]?.document?.url}
                                className="hover:text-[#EE1C25] transition-colors"
                            >
                                Download Result
                            </Link>
                        )}
                    </span> */}

                    <div className="flex gap-4 max-md:flex-wrap max-md:justify-center">
                        <select
                            onChange={(e) => setFy(e?.target?.selectedIndex)}
                            className="btn_red max-md:!text-[14px]"
                        >
                            {sortedDataDesc?.map((value: any, index: number) => {
                                const year = value?.financialYear?.year;
                                const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';

                                return (
                                    <option key={index} value={index}>
                                        FY {formattedValue}
                                    </option>
                                );
                            })}
                        </select>
                    </div>
                </div>
            </div>
            <div className="flex gap-2 max-lg:flex-wrap max-lg:justify-center">
                <Link
                    href={sortedDataDesc[fy]?.quarterlyReports?.q1Report?.url || "#"}
                    target="_blank"
                    className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${sortedDataDesc[fy]?.quarterlyReports?.q1Report?.url
                        ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                        : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-5"
                        }`}
                >
                    {` ${sortedDataDesc[fy]?.quarterlyReports?.q1Label} FY ${sortedDataDesc[fy]?.financialYear?.year}`}
                    <Image
                        src="/images/pdf_icon.svg"
                        alt="Icon"
                        width={22}
                        height={22}
                        priority
                        className={
                            sortedDataDesc[fy]?.quarterlyReports?.q1Report?.url
                                ? "opacity-100"
                                : "opacity-40"
                        }
                    />
                </Link>
                <Link
                    href={sortedDataDesc[fy]?.quarterlyReports?.q2Report?.url || "#"}
                    target="_blank"
                    className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${sortedDataDesc[fy]?.quarterlyReports?.q2Report?.url
                        ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                        : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-2.5"
                        }`}
                >
                    {` ${sortedDataDesc[fy]?.quarterlyReports?.q2Label} FY ${sortedDataDesc[fy]?.financialYear?.year}`}
                    <Image
                        src="/images/pdf_icon.svg"
                        alt=""
                        width={22}
                        height={22}
                        priority
                        className={
                            sortedDataDesc[fy]?.quarterlyReports?.q2Report?.url
                                ? "opacity-100"
                                : "opacity-40"
                        }
                    />
                </Link>
                <Link
                    href={sortedDataDesc[fy]?.quarterlyReports?.q3Report?.url || "#"}
                    target="_blank"
                    className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${sortedDataDesc[fy]?.quarterlyReports?.q3Report?.url
                        ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                        : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-2.5"
                        }`}
                >
                    {` ${sortedDataDesc[fy]?.quarterlyReports?.q3Label} FY ${sortedDataDesc[fy]?.financialYear?.year}`}
                    <Image
                        src="/images/pdf_icon.svg"
                        alt=""
                        width={22}
                        height={22}
                        priority
                        className={
                            sortedDataDesc[fy]?.quarterlyReports?.q3Report?.url
                                ? "opacity-100"
                                : "opacity-40"
                        }
                    />
                </Link>
                <Link
                    href={sortedDataDesc[fy]?.quarterlyReports?.q4Report?.url || "#"}
                    target="_blank"
                    className={`flex items-center gap-2 !px-4 !text-[16px] !font-semibold leading-4 transition ${sortedDataDesc[fy]?.quarterlyReports?.q4Report?.url
                        ? "btn_red shadow-[20px_20px_30px_0px_#EE1C2533]"
                        : "bg-[#212121] text-[#6d6d6d] cursor-not-allowed pointer-events-none py-2.5"
                        }`}
                >
                    {` ${sortedDataDesc[fy]?.quarterlyReports?.q4Label} FY ${sortedDataDesc[fy]?.financialYear?.year}`}
                    <Image
                        src="/images/pdf_icon.svg"
                        alt=""
                        width={22}
                        height={22}
                        priority
                        className={
                            sortedDataDesc[fy]?.quarterlyReports?.q4Report?.url
                                ? "opacity-100"
                                : "opacity-40"
                        }
                    />
                </Link>
            </div>
        </>
    );
}
