import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function BannerCreditRating() {
    return (
        <section className="relative w-full h-full">
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
                <Link href="/" className="underline text-[12px] font-light text-[#FFF] italic">Home</Link> &gt;
                <Link href="/" className="underline text-[12px] font-light text-[#FFF] italic">Investor</Link> &gt;
                <span className='text-[12px] font-light text-[#FFF] italic'>Credit Rating, Events, Dividend, Annual Return, Forms for Physical Shareholders, Transfer of Shares to IEPF</span>
            </div>
            <div className="text-[#C2C2C2] w-full relative z-10">
                <div className="relative w-full h-[510px]">
                    <div className="relative z-20 max-w-[700px] w-full pt-22 px-13 text-left">
                        <div className='flex flex-row gap-2.5 justify-between pt-8'>
                            <h2 className="text-[44px] text-[#FFF] leading-[105%] tracking-[-1%] font-light uppercase italic">Credit Rating</h2>
                            <div className='flex gap-3 items-center'>
                                <span className="text-[14px] text-[#FFF] leading-[150%] tracking-[-2%] font-bold">
                                    Select Year
                                </span>
                                <select
                                    className="bg-black border border-[#EE1C25] text-[#EE1C25] text-[18px] max-lg:text-[16px] max-md:text-[12px] font-bold leading-[100%] tracking-[0%] px-6 py-3 focus:outline-0"
                                >
                                    <option>
                                        FY 24-25
                                    </option>
                                </select>
                            </div>
                        </div>
                        <div className='flex flex-col mt-8 max-w-[360px]'>
                            <span className='text-[16px] text-[#FFF] leading-[100%] tracking-[0%] font-regular'>1st August 2024</span>
                            <h4 className='text-[30px] text-[#FFF] leading-[100%] tracking-[0%] font-semibold mt-5 mb-8'>Change in Long Term Credit Ratings</h4>
                            <button className="btn_red !py-4 gap-1.5 w-[204px]">Download PDF <Image
                                src={"/images/pdf_icon.svg"}
                                alt="PDF"
                                priority
                                width={18}
                                height={18}
                                quality={100}
                            />
                            </button>
                        </div>
                    </div>
                    <Image
                        src={"/images/credit_rating_bg.jpg"}
                        alt="Credit Rating"
                        priority
                        fill
                        className="object-cover"
                        quality={100}
                    />

                </div>
            </div>
        </section>
    )
}
