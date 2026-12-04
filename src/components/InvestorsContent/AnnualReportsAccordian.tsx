'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import LexicalViewer from "@/components/common/LexicalViewer";
export default function AnnualReportsAccordian({ subsidiaryComapnies, associateAccounts }: any) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [subdiaryComapniesIndex, setSubsidiaryComapniesIndex] = useState<number>(0);
    const [associateAccountsIndex, setAssociateAccountsIndex] = useState<number>(0);

    const sortedSubsidiaryDocs = subsidiaryComapnies?.subsidiaryCompanyDocuments.sort((a: any, b: any) => {
        const yearA = a.reportYear?.year || '';
        const yearB = b.reportYear?.year || '';

        // Extract the starting year (e.g., "2024" from "2024-2025")
        const startA = parseInt(yearA.split('-')[0], 10);
        const startB = parseInt(yearB.split('-')[0], 10);

        return startB - startA; // descending order
    });


    const sortedAssociateDocs = associateAccounts?.associateAccountDocuments.sort((a: any, b: any) => {
        const yearA = a.reportYear?.year || '';
        const yearB = b.reportYear?.year || '';

        // Extract the starting year (e.g., "2024" from "2024-2025")
        const startA = parseInt(yearA.split('-')[0], 10);
        const startB = parseInt(yearB.split('-')[0], 10);

        return startB - startA; // descending order
    });

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="bg-[#2F2F2F] text-white">
            {/* Subsidiary Companies */}
            <div className="border-b-2 border-black">
                <button
                    className="w-full flex justify-between items-center p-10 max-md:px-5 text-left cursor-pointer"
                    onClick={() => toggle(0)}
                >
                    <span className="text-[30px] max-lg:text-[24px] max-md:text-[20px] text-white uppercase leading-[100%] tracking-[-2%] font-normal italic">
                        {subsidiaryComapnies?.subsidiaryCompaniesHeading}
                    </span>
                    <Image
                        src="/images/accordian_arrow.svg"
                        alt="arrow"
                        width={18}
                        height={18}
                        priority
                        className={`transition-transform duration-300 ${openIndex === 0 ? "rotate-180" : ""}`}
                    />
                </button>

                <div
                    className={`overflow-hidden transition-all duration-800 ease-in-out 
                        ${openIndex === 0 ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}
                >
                    <div className="flex flex-wrap gap-6 px-10 max-md:px-5 pb-10 pt-2">
                        {/* Example Card */}
                        {
                            sortedSubsidiaryDocs[subdiaryComapniesIndex]?.documents.map((value: any, index: number) => (
                                <Link
                                    key={`${value?.file?.url}-${index}`}
                                    href={value?.file?.url}
                                    target="_blank"
                                    className="relative [width:calc(25%-20px)] max-xl:[width:calc(33.33%-20px)] max-lg:[width:calc(50%-20px)] max-md:w-full bg-[#3F3F3F] border-[4px] border-[#3F3F3F] px-6 py-8 min-h-[129px] flex items-center justify-between group transition-all duration-300 ease-in-out hover:border-[#EE1C25] hover:bg-[#171717] max-xl:border-[#EE1C25]"
                                >
                                    <div className="text-[20px] font-extrabold italic leading-[120%] tracking-[-3%] text-[#DFDFDF] uppercase max-xl:text-[15px] max-lg:text-[14px]">
                                        <LexicalViewer value={value?.documentHeading} />
                                    </div>
                                    <div className="absolute -top-[4px] -right-[4px]">
                                        <div className="w-[43px] h-[43px] bg-red-600 flex items-center justify-center overflow-hidden">
                                            <Image
                                                src="/images/arrow_rotate.svg"
                                                alt="Go"
                                                width={20}
                                                height={20}
                                                className="transition-all duration-500 group-hover:-translate-y-10 group-hover:translate-x-10"
                                                priority
                                            />
                                            <Image
                                                src="/images/arrow_rotate.svg"
                                                alt="Go"
                                                width={20}
                                                height={20}
                                                className="transition-all duration-300 translate-y-5 -translate-x-5 opacity-0 absolute group-hover:translate-y-0 group-hover:opacity-100 group-hover:translate-x-0"
                                                priority
                                            />
                                        </div>
                                    </div>
                                </Link>
                            ))
                        }
                    </div>
                    <div className="flex justify-end items-center p-10 pt-0 max-md:flex-wrap max-md:justify-center max-md:gap-4">
                        <div className="flex gap-4 max-md:flex-wrap max-md:justify-center">
                            <select
                                className="btn_red"
                                onChange={(e) => { setSubsidiaryComapniesIndex(e.target.selectedIndex) }}
                            >
                                {
                                    sortedSubsidiaryDocs?.map((value: any, index: number) => {
                                        const year = value?.reportYear?.year;
                                        const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';
                                        return (
                                            <option key={`${value?.reportYear?.year}-${index}`}>FY {formattedValue}</option>
                                        )
                                    }
                                    )
                                }
                            </select>
                        </div>
                    </div>
                </div>
            </div>

            {/* Associates */}
            <div>
                <button
                    className="w-full flex justify-between items-center p-10 max-md:px-5 text-left cursor-pointer"
                    onClick={() => toggle(1)}
                >
                    <span className="text-[30px] max-lg:text-[24px] max-md:text-[20px] text-white uppercase leading-[100%] tracking-[-2%] font-normal italic">
                        {associateAccounts?.associateAccountsHeading}
                    </span>
                    <Image
                        src="/images/accordian_arrow.svg"
                        alt='arrow'
                        width={18}
                        height={18}
                        priority
                        className={`transition-transform duration-300 ${openIndex === 1 ? "rotate-180" : ""}`}
                    />
                </button>

                <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out 
                        ${openIndex === 1 ? "max-h-[1000px] opacity-100" : "max-h-0 opacity-0"}`}
                >
                    <div className="flex flex-wrap gap-6 px-10 max-md:px-5 pb-10 pt-2">
                        {
                            sortedAssociateDocs[associateAccountsIndex].documents?.map((value: any, index: number) => (
                                <div key={`${index} ${value?.file?.alt}`} className='w-full'
                                >

                                    <Link
                                        href={value?.file?.url}
                                        target="_blank"
                                        className="relative [width:calc(25%-20px)] max-xl:[width:calc(33.33%-20px)] max-lg:[width:calc(50%-20px)] max-md:w-full bg-[#3F3F3F] border-[4px] border-[#3F3F3F] px-6 py-8 min-h-[129px] flex items-center justify-between group transition-all duration-300 ease-in-out hover:border-[#EE1C25] hover:bg-[#171717] max-xl:border-[#EE1C25]"
                                    >
                                        <div className="text-[20px] font-extrabold italic leading-[120%] tracking-[-3%] text-[#DFDFDF] uppercase max-xl:text-[15px] max-lg:text-[14px]">
                                            <LexicalViewer value={value?.documentHeading} />
                                        </div>
                                        <div className="absolute -top-[4px] -right-[4px]">
                                            <div className="w-[43px] h-[43px] bg-red-600 flex items-center justify-center overflow-hidden">
                                                <Image
                                                    src="/images/arrow_rotate.svg"
                                                    alt="Go"
                                                    width={20}
                                                    height={20}
                                                    className="transition-all duration-500 group-hover:-translate-y-10 group-hover:translate-x-10"
                                                    priority
                                                />
                                                <Image
                                                    src="/images/arrow_rotate.svg"
                                                    alt="Go"
                                                    width={20}
                                                    height={20}
                                                    className="transition-all duration-300 translate-y-5 -translate-x-5 opacity-0 absolute group-hover:translate-y-0 group-hover:opacity-100 group-hover:translate-x-0"
                                                    priority
                                                />
                                            </div>
                                        </div>
                                    </Link>
                                    <p className='pt-5 text-[14px] text-white mb-0'>{value?.note}</p>

                                </div>
                            ))
                        }
                    </div>
                    <div className="flex justify-end items-center p-10 pt-0 max-md:flex-wrap max-md:justify-center max-md:gap-4">
                        <div className="flex gap-4 max-md:flex-wrap max-md:justify-center">
                            <select
                                className="btn_red"
                                onChange={(e) => { setAssociateAccountsIndex(e.target.selectedIndex) }}
                            >
                                {sortedAssociateDocs?.map((value: any, index: number) => {
                                    const year = value?.reportYear?.year;
                                    const formattedValue = year ? `${year.split('-')[0]}-${year.split('-')[1]}` : '';
                                    return (
                                        <option key={`${value?.reportYear?.year}-${index}`}>FY {formattedValue}</option>
                                    )
                                }
                                )
                                }
                            </select>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
