"use client";
import { useState } from "react";
import LexicalViewer from "@/components/common/LexicalViewer";
type TabType = "corporate" | "sales" | "plant" | "rnd";

const SalesOffices = ({ data }: any) => {
    const [mapUrl, setMapUrl] = useState(data?.corporateSection?.url)

    const [activeTab, setActiveTab] = useState<TabType>("corporate");

    const handleTabClick = (tab: TabType) => {
        setActiveTab(tab);
    };

    return (
        <div className="flex flex-row w-full px-13 max-xl:px-5 max-lg:px-0 max-lg:flex-wrap max-lg:flex-col">
            <div className="w-[580px] max-xl:w-[480px] max-lg:w-full bg-[#EE1C25] text-white">
                <div className="flex flex-row justify-between overflow-x-auto whitespace-nowrap">
                    <button
                        className={`w-full py-6 text-[16px] font-normal leading-[100%] tracking-[0] capitalize italic text-center cursor-pointer px-1 max-xl:px-5 transition-all duration-300 ease-in-out hover:bg-[#EE1C25] ${activeTab === "corporate" ? "bg-[#EE1C25]" : "bg-black"}`}
                        onClick={() => { handleTabClick("corporate"), setMapUrl(data?.corporateSection?.url) }}
                    >
                        {data?.corporateSection?.heading}
                    </button>
                    <button
                        className={`w-full py-6 text-[16px] font-normal leading-[100%] tracking-[0] capitalize italic text-center cursor-pointer px-1 max-xl:px-5 transition-all duration-300 ease-in-out hover:bg-[#EE1C25] ${activeTab === "sales" ? "bg-[#EE1C25]" : "bg-black"}`}
                        onClick={() => { handleTabClick("sales"), setMapUrl(data?.salesSection?.addresslist[0]?.url) }}
                    >
                        {data?.salesSection?.heading}
                    </button>
                    <button
                        className={`w-full py-6 text-[16px] font-normal leading-[100%] tracking-[0] capitalize italic text-center cursor-pointer px-1 max-xl:px-5 transition-all duration-300 ease-in-out hover:bg-[#EE1C25] ${activeTab === "plant" ? "bg-[#EE1C25]" : "bg-black"}`}
                        onClick={() => { handleTabClick("plant"), setMapUrl(data?.plantSection?.addresslist[0]?.url) }}
                    >
                        {data?.plantSection?.heading}
                    </button>
                    <button
                        className={`w-full py-6 text-[16px] font-normal leading-[100%] tracking-[0] capitalize italic text-center cursor-pointer px-1 max-xl:px-5 transition-all duration-300 ease-in-out hover:bg-[#EE1C25] ${activeTab === "rnd" ? "bg-[#EE1C25]" : "bg-black"}`}
                        onClick={() => { handleTabClick("rnd"), setMapUrl(data?.rndSection?.url) }}
                    >
                        {data?.rndSection?.heading}
                    </button>
                </div>

                <div>
                    {activeTab === "corporate" && (
                        <div className="p-6 max-md:px-3">
                            <h3 className="text-[30px] max-md:text-[22px] text-white font-black leading-[100%] tracking-[0] uppercase italic mb-4">{data?.corporateSection?.heading}</h3>
                            <div className="w-full flex flex-col h-[445px] max-lg:h-[345px] max-md:h-[290px]">
                                <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Address</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">
                                    {data?.corporateSection?.addressLineOne}
                                    <br />
                                    {data?.corporateSection?.addressLineTwo}
                                    <br />
                                    {data?.corporateSection?.addressLineThree}
                                </p>

                                <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Email</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">{data?.corporateSection?.email}</p>

                                <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Contact No</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">{data?.corporateSection?.contact}</p>

                                {/* <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Fax</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">{data?.corporateSection?.fax}</p> */}
                            </div>
                        </div>
                    )}
                    {activeTab === "sales" && (
                        <div className="p-6">
                            <h3 className="text-[30px] max-md:text-[22px] text-white font-black leading-[100%] tracking-[0] uppercase italic mb-4">{data?.salesSection?.heading}</h3>
                            <div className="w-full flex flex-col h-[445px] max-lg:h-[345px] max-md:h-[290px] overflow-auto black_scroll">
                                {data?.salesSection?.addresslist.map((office: { location: string, addresss: any, city: string, contact: string, url: string }, index: number) => (
                                    <div onClick={() => { setMapUrl(office?.url) }} key={index} className={`py-5 border-b border-white hover:bg-black hover:px-4 transition-all duration-300 cursor-pointer ${office?.url == mapUrl ? `list_active` : null}`}>
                                        <h3 className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">{office?.location}</h3>
                                        <div className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-1 uppercase">
                                            <LexicalViewer value={office?.addresss} />
                                        </div>
                                        <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-1 uppercase">{office?.city}</p>
                                        {/* <p className="text-[20px] max-md:text-[16px] text-white  font-normal leading-[156%] tracking-[-2%] mb-0 uppercase">Contact : {office?.contact}</p> */}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "plant" && (
                        <div className="p-6">
                            <h3 className="text-[30px] max-md:text-[22px] text-white font-black leading-[100%] tracking-[0] uppercase italic mb-4">{data?.plantSection?.heading}</h3>
                            <div className="w-full flex flex-col h-[445px] max-lg:h-[345px] max-md:h-[290px] overflow-auto black_scroll">
                                {data?.plantSection?.addresslist.map((office: { location: string, address: string, city: string, contact: string, url: string }, index: number) => (
                                    <div onClick={() => { setMapUrl(office?.url) }} key={index} className={`pb-4 py-5 border-b border-white mb-4 hover:bg-black hover:px-4 transition-all duration-300 cursor-pointer ${office?.url == mapUrl ? `list_active` : null}`}>
                                        <h3 className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">{office?.location}</h3>
                                        <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-1 uppercase">{office?.address}</p>
                                        <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-1 uppercase">{office?.city}</p>
                                        {/* <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-1 uppercase">Contact : {office?.contact}</p> */}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === "rnd" && (
                        <div className="p-6">
                            <h3 className="text-[30px] max-md:text-[22px] text-white font-black leading-[100%] tracking-[0] uppercase italic mb-4">{data?.rndSection?.heading}</h3>
                            <div className="w-full flex flex-col h-[445px] max-lg:h-[345px] max-md:h-[290px]">
                                <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Address</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">
                                    {data?.rndSection?.addressLineOne}<br />{data?.rndSection?.addressLineTwo}<br />{data?.rndSection?.addressLineThree}
                                </p>

                                <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Email</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">{data?.rndSection?.email}</p>

                                {/* <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Contact No</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">{data?.rndSection?.contact}</p> */}

                                {/* <p className="text-[20px] max-md:text-[16px] text-white font-bold leading-[100%] tracking-[0] mb-1 uppercase">Fax</p>
                                <p className="text-[20px] max-md:text-[16px] text-white font-normal leading-[156%] tracking-[-2%] mb-4">{data?.rndSection?.fax}</p> */}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            <div className="flex-1 max-lg:w-full">
                <div className="w-full h-full max-lg:h-[300px]">
                    <iframe
                        key={activeTab}
                        src={mapUrl}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                </div>
            </div>
        </div>
    );
};

export default SalesOffices;
