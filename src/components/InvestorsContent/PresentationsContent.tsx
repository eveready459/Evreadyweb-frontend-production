import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function PresentationsContent({ heading, reports, index }: any) {
    return (
        <div className='w-full'>
            <h4 className="text-[30px] max-lg:text-[24px] max-md:text-[20px] text-white uppercase leading-[100%] tracking-[-2%] font-normal italic mb-8">
                {
                    heading
                }
            </h4>
            <div className="flex flex-wrap gap-6 pt-4">
                {
                    reports[index]?.reportDocuments.map((value: any, index: number) => (
                        <Link
                            key={`${index} ${value?.documentFile?.alt}`}
                            href={value?.documentFile?.url}
                            target="_blank"
                            className="relative [width:calc(25%-20px)] max-xl:[width:calc(33.33%-20px)] max-lg:[width:calc(50%-20px)] max-md:w-full bg-[#3F3F3F] border-[4px] border-[#3F3F3F] px-6 py-8 min-h-[129px] flex items-center justify-between group transition-all duration-300 ease-in-out  hover:border-[4px] hover:border-[#EE1C25] hover:bg-[#171717] max-xl:border-[#EE1C25]"
                        >
                            <p className="text-[20px] font-extrabold italic leading-[120%] tracking-[-3%] text-[#DFDFDF] uppercase max-xl:text-[15px] max-lg:text-[14px]">
                                {
                                    value?.documentTitle
                                }
                            </p>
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
        </div>
    )
}
