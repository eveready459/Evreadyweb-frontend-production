"use client";
import { motion, AnimatePresence } from "framer-motion";
import React, { useState } from "react";
import Image from "next/image";
import { searchNews, searchPress } from "@/lib/api/api.service";
import NotFoundNews from "../common/NotFoundNews";

type ApiDataType = {
  details: {
    year: string,
    points: { date: string, heading: string, groupData: { publication: string, type: string, image: { alt: string, url: string } }[] }[]
  }
}

type SortedDataType =
  {
    date: string,
    heading: string,
    groupData: { publication: string, type: string, image: { alt: string, url: string } }[]
  }[]


export default function NewsTabs({ intheNewsSection, pressNewsSection }: any) {
  const [visibleCount, setVisibleCount] = useState(10);
  const [hovered, setHovered] = useState(false);
  const [search, setSearch] = useState("");

  const [selectedData, setSelectedData] = useState<{
    date: string;
    heading: string;
    groupData: {
      publication: string;
      type: string;
      image: { url: string; alt: string };
      url: string;
    }[];
    id: string;
  } | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const tabs = [intheNewsSection?.tabName, pressNewsSection?.tabName];
  const [activeTab, setActiveTab] = React.useState(intheNewsSection?.tabName);
  const yearsList = intheNewsSection?.intheNewsYearSection.map((items: any) => items?.details?.year);
  const [activeYearList, setActiveYearList] = React.useState(yearsList);
  const [activeYear, setActiveYear] = React.useState(0);

  // Store Data For Searched Values 
  const [newsSectionData, setNewsSectionData] = useState<ApiDataType[]>([]);
  const [pressSection, setPressSection] = useState<ApiDataType[]>([]);

  const [data, setData] = React.useState<SortedDataType>([]);
  const [isOpen, setIsOpen] = React.useState(false);

  const handleTab = (tab: any) => {
    if (tab == intheNewsSection?.tabName) {
      setActiveTab(tab);
      const yearsList = intheNewsSection.intheNewsYearSection.map(
        (items: any) => items?.details?.year
      );
      setActiveYearList(yearsList);
      setActiveYear(0);
      const SortedData =
        intheNewsSection?.intheNewsYearSection?.[0]?.details?.points.sort(
          (a: any, b: any) => {
            return new Date(b.date).getTime() - new Date(a.date).getTime();
          }
        );
      setData(SortedData);
      setSearch("")
    } else {
      setActiveTab(tab);
      const yearsList = pressNewsSection.pressReleaseSection.map(
        (items: any) => items?.details?.year
      );
      setActiveYearList(yearsList);
      setActiveYear(0);
      const SortedData = pressNewsSection?.pressReleaseSection?.[0]?.details?.points.sort(
        (a: any, b: any) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
      setData(SortedData);
      setSearch("")
    }
  };

  const handleYear = (index: number) => {
    if (activeTab == intheNewsSection?.tabName) {
      setActiveYear(index);
      if (search === "") {
        const SortedData = intheNewsSection?.intheNewsYearSection?.[
          index
        ]?.details?.points.sort((a: any, b: any) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        setData(SortedData);
      } else {
        const SortedData = newsSectionData && newsSectionData?.[
          index
        ]?.details?.points.sort((a: any, b: any) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        setData(SortedData);
      }
    } else {
      setActiveYear(index);
      if (search === "") {
        const SortedData = pressNewsSection?.pressReleaseSection?.[
          index
        ]?.details?.points.sort((a: any, b: any) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        setData(SortedData);
      } else {
        const SortedData = pressSection && pressSection?.[
          index
        ]?.details?.points.sort((a: any, b: any) => {
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        });
        setData(SortedData);
      }

    }
  };

  const handleLoadMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  // Handle In the News Section Data Based on Searched Data
  const handleNewsSectionData = (data: any) => {
    setNewsSectionData(data);
    const SortedData = data?.[
      activeYear
    ]?.details?.points.sort((a: any, b: any) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
    setData(SortedData);
  }

  const handlePressSectionData = (data: any) => {
    setPressSection(data);
    const SortedData = data?.[
      activeYear
    ]?.details?.points.sort((a: any, b: any) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
    setData(SortedData);
  }

  const handleSearch = async () => {
    const query = new URLSearchParams();
    query.append("year", String(activeYearList[activeYear]));
    if (search === "") {
      if (activeTab == intheNewsSection?.tabName) {
        setData(
          intheNewsSection?.intheNewsYearSection?.[activeYear]?.details?.points
        );
        return;
      } else {
        setData(
          pressNewsSection?.pressReleaseSection?.[activeYear]?.details?.points
        );
        return;
      }
    }
    query.append("search", String(search));

    if (activeTab === intheNewsSection?.tabName) {
      try {
        const { data } = await searchNews({ params: query.toString() });
        // setData(data?.details?.points);
        handleNewsSectionData(data)
      } catch (error) {
        throw new Error("Failed to fetch News");
      }
    } else if (activeTab === pressNewsSection?.tabName) {
      try {
        const { data } = await searchPress({ params: query.toString() });
        // setData(data?.details?.points);
        handlePressSectionData(data)
      } catch (error) {
        throw new Error("Failed to fetch Press Releases");
      }
    }
  };

  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    const SortedData = intheNewsSection?.intheNewsYearSection?.[
      activeYear
    ]?.details?.points.sort((a: any, b: any) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
    setData(SortedData)
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  return (
    <>
      <section className="w-full bg-black text-white px-6 pt-6 pb-84 max-sm:px-[20px]">
        {/* Search Bar */}
        <motion.div
          className="max-md:px-[20px] max-sm:-mt-5 relative z-10 mb-20"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Search Bar */}
          <div className="flex w-full max-w-[712px] mx-auto items-center bg-white overflow-hidden">
            <input
              type="text"
              onChange={(e) => {
                setSearch(e.target.value);
              }}
              value={search}
              placeholder="Search Here..."
              className="flex-1 px-4 py-3 text-[18px] max-sm:text-[14px] font-light leading-[100%] tracking-[-3%] italic text-[#A3A3A3] outline-none"
            />
            <button
              onClick={() => {
                handleSearch();
              }}
              className="bg-[#EE1C25] p-3 flex items-center justify-center cursor-pointer transition-all duration-300"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              <Image
                src="/images/search_icon_white.svg"
                alt="search"
                width={28}
                height={28}
                style={{
                  filter: hovered
                    ? "brightness(0) saturate(100%) invert(0%) sepia(0%) saturate(7500%) hue-rotate(149deg) brightness(100%) contrast(100%)"
                    : "none",
                  transition: "filter 0.3s ease",
                }}
              />
            </button>
          </div>
        </motion.div>
        <motion.h1
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-white text-center text-[46px] max-xl:text-[35px] max-lg:text-[34px] italic font-normal leading-[105%] tracking-[-1%] uppercase mb-10"
        >
          Eveready News & Updates
        </motion.h1>
        <div className="max-w-[1316px] w-full mx-auto">
          {/* Top Tabs */}
          <div className="flex items-center justify-center gap-8 max-sm:gap-4 mb-8">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTab(tab)}
                className={`uppercase text-[36px] max-md:text-[26px] max-sm:text-[20px] text-white italic leading-[100%] tracking-[-3%] pb-2 cursor-pointer transition-all duration-500 ease-in-out border-b-2 ${activeTab === tab
                  ? "font-bold border-[#EE1C25]"
                  : "font-light border-transparent"
                  }`}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Year Tabs */}
          <div className="flex justify-center gap-3 mb-0 max-w-[957px] w-full mx-auto overflow-auto  max-sm:justify-start">
            {activeYearList.map((year: any, index: number) => (
              <button
                key={year}
                onClick={() => handleYear(index)}
                className={`px-1.5 py-1.5 text-[26px] max-md:text-[20px] max-sm:text-[14px] italic leading-[100%] tracking-[-3%] cursor-pointer transition-all duration-300 ease-in-out ${activeYear === index
                  ? "bg-red-600 text-white font-bold"
                  : "text-[#A3A3A3] font-light"
                  }`}
              >
                {year}
              </button>
            ))}
          </div>
          <div className="w-full flex justify-center mb-10">
            <Image
              src={"/images/devider_line.png"}
              alt="devider_line"
              width={958}
              height={2}
              priority
            />
          </div>
          {/* News List */}
          <div className="flex flex-col">
            {
              (data.length !== 0) ?
                data?.slice(0, visibleCount).map((item: any, idx: number) => {
                  return (
                    <motion.div

                      key={idx}
                      className="group flex gap-10 max-xl:gap-5 max-sm:gap-2 mb-6 max-sm:mb-3 border-b border-[#585858] hover:bg-[#2e2e2e] hover:border hover:border-[#585858] transition-all duration-300 ease-in-out items-center"
                      initial={{ opacity: 0, y: 50 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{
                        duration: 0.6,
                        ease: "easeOut",
                        delay: idx * 0.1,
                      }}
                      onClick={() => {
                        if (activeTab === intheNewsSection?.tabName) {
                          setSelectedData(item);
                          setIsOpen(true);
                          setActiveIndex(0);
                        }
                      }}
                    >
                      {/* Date */}
                      <div className="flex flex-col items-center justify-center w-20 max-sm:w-16 pl-6 max-lg:pl-0">
                        <span className="flex flex-col items-center text-[#585858] font-bold italic leading-[150%] tracking-[-2%]">
                          {/* Day */}
                          <span className="text-[62px] leading-[110%] tracking-[-2%] max-xl:text-[38px] max-sm:text-[24px]">
                            {new Date(item?.date).getDate()}
                          </span>

                          {/* Month */}
                          <span className="text-[16px] max-xl:text-[14px] max-sm:text-[12px] uppercase">
                            {new Date(item?.date).toLocaleString("default", {
                              month: "short",
                            })}
                          </span>
                        </span>
                      </div>

                      {/* Image */}
                      {item?.groupData &&
                        item?.groupData.length !== 0 &&
                        item?.groupData[0]?.image?.url && (
                          <div className="relative w-[268px] max-xl:w-[268px] max-lg:w-[200px] h-[150px] max-md:w-[150px] max-md:h-[120px] max-sm:max-h-[80px] max-sm:mb-3 flex items-start overflow-hidden">
                            {item?.groupData[0]?.image?.url && (
                              <Image
                                src={item?.groupData[0]?.image?.url}
                                alt={item?.groupData[0]?.image?.alt}
                                width={268}
                                height={150}
                                className="object-cover w-full"
                              />
                            )}

                            {item?.groupData[0]?.type === "video" && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                                <Image
                                  src={"/images/news_video_icon.png"}
                                  alt=""
                                  width={62}
                                  height={62}
                                  className="max-sm:w-[31px] max-sm-[31px]"
                                  priority
                                />
                              </div>
                            )}
                          </div>
                        )}

                      {/* Content */}
                      <div className="flex-1 py-2">
                        {activeTab === pressNewsSection?.tabName &&
                          item?.publication && (
                            <p className="text-xs max-sm:text-[10px] font-normal italic text-white leading-[150%] tracking-[-2%] mb-1">
                              Digital Publication :-{" "}
                              <span className="font-bold">{item?.publication}</span>
                            </p>
                          )}

                        <h3
                          className={`text-[20px] max-sm:text-[14px] font-normal text-white leading-[150%] tracking-[-2%] max-w-[600px] max-2xl:max-w-[500px] max-xl:max-w-[300px] max-lg:w-[250px] max-sm:w-[180px] line-clamp-2
                        ${activeTab === pressNewsSection?.tabName && item?.publication
                              ? "!max-w-[800px] max-xl:!max-w-[600px] max-lg:!max-w-[400px] max-md:!max-w-[400px] max-sm:!max-w-[200px] max-lg:!w-full"
                              : ""
                            }
                      `}
                        >
                          {item?.heading}
                        </h3>
                      </div>

                      {/* Explore Button */}
                      <div className="flex items-center pr-8 max-lg:pr-0 max-md:hidden transform transition-all duration-500 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0">
                        <a
                          className="btn_red !px-12 !py-3.5 max-xl:!px-3"
                          {...(activeTab === pressNewsSection?.tabName
                            ? { href: `${item?.link}`, target: "_blank" }
                            : {})}
                        >
                          Explore More
                        </a>
                      </div>
                    </motion.div>
                  );
                })
                :
                (
                  <NotFoundNews />
                )
            }
          </div>

          {/* Load More */}
          <motion.div
            className="flex justify-center pt-6 pb-12"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {visibleCount < data?.length && (
              <button
                onClick={handleLoadMore}
                className="text-red-600 flex gap-4 items-center cursor-pointer text-[18px] font-bold"
              >
                <Image
                  priority
                  src="/images/load_right.svg"
                  alt="load_right"
                  width={43}
                  height={14}
                />
                Load More
                <Image
                  priority
                  src="/images/load_left.svg"
                  alt="load_left"
                  width={43}
                  height={14}
                />
              </button>
            )}
          </motion.div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            onClick={() => setIsOpen(false)}
          >
            {/* Modal content (slide right to center) */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative bg-white text-black w-full max-w-[884px] p-8 max-lg:p-4 z-50 border-6 border-[#EE1C25] overflow-hidden aspect-video"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close button */}
              <button
                className="absolute top-0 right-0 bg-[#EE1C25] z-20 text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">
                  ✕
                </span>
              </button>
              <div className="w-full flex items-start overflow-auto h-[370px]">
                {selectedData &&
                  selectedData.groupData[activeIndex]?.type === "video" && (
                    <iframe
                      src={selectedData.groupData[activeIndex]?.url}
                      className="w-full h-full min-h-[422px] max-md:min-h-[320px] max-sm:min-h-[190px]"
                      allow="autoplay; encrypted-media"
                      allowFullScreen
                      aspect-video
                    ></iframe>
                  )}

                {selectedData &&
                  selectedData.groupData[activeIndex].type === "image" && (
                    <Image
                      src={selectedData.groupData[activeIndex]?.image?.url}
                      alt={selectedData.groupData[activeIndex]?.image?.alt}
                      priority
                      quality={100}
                      width={500}
                      height={425}
                      className="object-cover object-left-top w-full"
                    />
                  )}
              </div>
              <div className="flex flex-wrap bg-[#ee1c25] gap-2 h-[80px] absolute bottom-0 p-[10px] left-0 right-0 overflow-x-hidden overflow-y-auto">
                {selectedData?.groupData.map(
                  (
                    val: {
                      publication: string;
                      type: string;
                      image: { url: string; alt: string };
                      url: string;
                    },
                    id: number
                  ) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(id);
                      }}
                      className={`bg-transparent text-white font-semibold text-[14px] leading-none tracking-normal px-4 py-2 cursor-pointer transition duration-300 hover:bg-black uppercase ${id === activeIndex ? "!bg-black" : null}`}
                    >
                      {val?.publication}
                    </button>
                  )
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
