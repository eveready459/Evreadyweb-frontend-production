import React from 'react'

export default function ProjectDurgaHead({ data }: any) {
    return (
        <section className="relative w-full bg-black py-13 px-13 max-md:px-[20px]">
            <h3 className="text-[50px] max-lg:text-[40px] max-md:text-[28px] text-[#C2C2C2] font-normal mx-auto leading-[100%] tracking-[-3%] uppercase italic text-center mb-2">
                {data?.title}
            </h3>
            <p className="text-[18px] max-lg:text-[16px] max-md:text-[15px] text-[#DFDFDF] font-normal mx-auto leading-[168%] tracking-[-2%] text-center">
                {data?.summary}
            </p>
        </section>
    )
}
