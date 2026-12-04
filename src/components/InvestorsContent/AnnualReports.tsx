'use client'
import React from 'react'
import AnnualReportsAccordian from './AnnualReportsAccordian'
import Link from 'next/link';


export default function AnnualReports({ heading, reports, subsidiaryComapnies, associateAccounts }: any) {
    const sortedDataDesc = reports.sort((a: any, b: any) => {
        const yearA = parseInt(a.reportYear.year.split("-")[0], 10);
        const yearB = parseInt(b.reportYear.year.split("-")[0], 10);
        return yearB - yearA;
    });

    const [index, setIndex] = React.useState(0);
    return (
        <>
            <div id='annual-reports' className="flex flex-col md:flex-row justify-between gap-8 bg-[#2F2F2F] px-10 max-md:px-5 pt-10 pb-10 mb-0.5">
                <div className="w-full flex flex-col justify-between space-y-6">
                    <h3 className="text-[30px] max-lg:text-[24px] max-md:text-[20px] text-white uppercase leading-[100%] tracking-[-2%] font-normal italic mb-10">
                        {heading} <span className="font-bold block">YEAR {sortedDataDesc[index]?.reportYear?.year}</span>
                    </h3>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-sm">
                        {
                            sortedDataDesc[index]?.reports?.turnover &&
                            <div>
                                <p className="text-[35px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[125%] tracking-[-3%] font-extrabold italic">
                                    <span className="text-white font-normal not-italic">₹</span>{' '}
                                    {new Intl.NumberFormat('en-IN').format(sortedDataDesc[index]?.reports?.turnover)} Cr

                                </p>
                                <p className="text-[20px] max-md:text-[13px] text-[#9D9D9D] uppercase leading-[125%] tracking-[-3%] font-normal italic">
                                    Turnover
                                </p>
                            </div>
                        }
                        {
                            sortedDataDesc[index]?.reports?.pat &&
                            <div>
                                <p className="text-[35px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[125%] tracking-[-3%] font-extrabold italic">
                                    <span className="text-white font-normal not-italic">₹</span>{' '}
                                    {new Intl.NumberFormat('en-IN').format(sortedDataDesc[index]?.reports?.pat)} Cr

                                </p>
                                <p className="text-[20px] max-md:text-[13px] text-[#9D9D9D] uppercase leading-[125%] tracking-[-3%] font-normal italic">
                                    Profit After Tax
                                </p>
                                {
                                    index == 4 &&
                                    <p className="text-[14px] max-md:text-[13px] text-[#9D9D9D] leading-[125%] tracking-[-3%] font-normal italic">
                                        *After exceptional items
                                    </p>
                                }
                            </div>
                        }
                        {
                            sortedDataDesc[index]?.reports?.eps &&
                            <div>
                                <p className="text-[35px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[125%] tracking-[-3%] font-extrabold italic">
                                    <span className="text-white font-normal not-italic">₹</span>{' '}
                                    {sortedDataDesc[index]?.reports?.eps}
                                </p>
                                <p className="text-[20px] max-md:text-[13px] text-[#9D9D9D] uppercase leading-[125%] tracking-[-3%] font-normal italic">
                                    EARNINGS PER SHARE (EPS)
                                </p>
                                {
                                    index == 4 &&
                                    <p className="text-[14px] max-md:text-[13px] text-[#9D9D9D] leading-[125%] tracking-[-3%] font-normal italic">
                                        *After exceptional items
                                    </p>
                                }
                            </div>
                        }
                        {
                            sortedDataDesc[index]?.reports?.mcap &&
                            <div>
                                <p className="text-[35px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[125%] tracking-[-3%] font-extrabold italic">
                                    <span className="text-white font-normal not-italic">₹</span>{' '}
                                    {new Intl.NumberFormat('en-IN').format(sortedDataDesc[index]?.reports?.mcap)} Cr

                                </p>
                                <p className="text-[20px] max-md:text-[13px] text-[#9D9D9D] uppercase leading-[125%] tracking-[-3%] font-normal italic">
                                    MARKET CAPITALISATION
                                </p>
                            </div>
                        }
                        {
                            sortedDataDesc[index]?.reports?.ebitda &&
                            <div>
                                <p className="text-[35px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[125%] tracking-[-3%] font-extrabold italic">
                                    <span className="text-white font-normal not-italic">₹</span>{' '}
                                    {new Intl.NumberFormat('en-IN').format(sortedDataDesc[index]?.reports?.ebitda)} Cr

                                </p>
                                <p className="text-[20px] max-md:text-[13px] text-[#9D9D9D] uppercase leading-[125%] tracking-[-3%] font-normal italic">
                                    EBTDA
                                </p>
                            </div>
                        }
                        {
                            sortedDataDesc[index]?.reports?.cfo &&
                            <div>
                                <p className="text-[35px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[125%] tracking-[-3%] font-extrabold italic">
                                    <span className="text-white font-normal not-italic">₹</span>{' '}
                                    {new Intl.NumberFormat('en-IN').format(sortedDataDesc[index]?.reports?.cfo)} Cr

                                </p>
                                <p className="text-[20px] max-md:text-[13px] text-[#9D9D9D] uppercase leading-[125%] tracking-[-3%] font-normal italic">
                                    CASH FROM OPERATIONS
                                </p>
                            </div>
                        }
                        {
                            sortedDataDesc[index]?.reports?.dps &&
                            <div>
                                <p className="text-[35px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[125%] tracking-[-3%] font-extrabold italic">
                                    <span className="text-white font-normal not-italic">₹</span>{' '}
                                    {sortedDataDesc[index]?.reports?.dps}
                                </p>
                                <p className="text-[20px] max-md:text-[13px] text-[#9D9D9D] uppercase leading-[125%] tracking-[-3%] font-normal italic">
                                    DIVIDEND PER SHARE
                                </p>
                            </div>
                        }
                    </div>


                    {/* Bottom controls */}
                    <div className="flex justify-end items-center mt-6 max-md:flex-wrap max-md:justify-center max-md:gap-4">
                        <span className="px-4 py-2 text-sm text-[#9D9D9D] uppercase italic leading-[114%] tracking-[-3%]">
                            <Link target='_blank' href={sortedDataDesc[index]?.document?.url || '#'} className={`${sortedDataDesc[index]?.document?.url ? "cursor-pointer hover:underline hover:text-[#ee1c25]" : "cursor-not-allowed pointer-events-none"}`} >
                                Download Annual Report
                            </Link>
                        </span>

                        <div className="flex gap-4 max-md:flex-wrap max-md:justify-center">
                            <select
                                className="btn_red"
                                onChange={(e) => { setIndex(e.target?.selectedIndex) }}
                            >
                                {sortedDataDesc?.map((entry: any, entryIndex: number) => {
                                    const year = entry?.reportYear?.year;
                                    const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';
                                    return (
                                        <option key={`${entryIndex}- ${formattedValue}`} value={entryIndex}>FY {formattedValue}</option>

                                    )
                                })}
                            </select>
                        </div>
                    </div>
                </div>
            </div>
            <AnnualReportsAccordian subsidiaryComapnies={subsidiaryComapnies} associateAccounts={associateAccounts} />
        </>
    )
}
