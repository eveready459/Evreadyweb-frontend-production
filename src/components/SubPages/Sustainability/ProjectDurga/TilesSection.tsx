import React from 'react'

export default function TilesSection({ data }: any) {
    return (
        <div className="flex flex-wrap gap-4 justify-between">
            {/* Card 1 */}
            {
                data?.map((item: any, index: number) => (
                    <div key={index} className="bg-red-600 text-white p-6 flex-1 max-lg:w-1/2 max-lg:flex-auto">
                        <h3 className="font-bold text-[18px] max-xl:text-[16px] leading-[168%] tracking-[-2%] mb-1">{item?.siteName}</h3>
                        <ul className="font-normal text-[18px] max-xl:text-[16px] leading-[168%] tracking-[-2%] list-disc ml-[28px]">
                            {
                                item?.rationalePoints.map((point: any, ind: number) => (
                                    <li key={ind}>{point?.point}</li>
                                ))
                            }
                        </ul>
                    </div>
                ))
            }
        </div>

    )
}
