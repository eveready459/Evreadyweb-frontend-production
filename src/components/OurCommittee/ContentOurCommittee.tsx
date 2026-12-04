import React from 'react'
import CommitteesSection from './CommitteesSection'

type committeesSection = {
    data: {
        primaryHeading: string,
        secondaryHeading: string,
        description: string,
        backgroundImage: {
            url: string,
            alt: string
        },
        dividerImage: {
            url: string,
            alt: string
        },
        committeeList: {
            committeeTitle: string,
            members: {
                memberName: string,
                memberRole: "Chairman" | "Member";
            }[]
        }[]
    }
}

export default function ContentOurCommittee({ data }: committeesSection) {
    return (
        <section className="bg-white pt-12">
            <div className="text-center max-w-[1237px] w-full mx-auto mt-5 max-xl:px-[20px]">
                <h2 className="text-[40px] max-lg:text-[35px] max-sm:text-[28px] max-sm:mb-2 leading-[94%] tracking-[-4%] font-light text-[#070707] uppercase italic">
                    {data?.primaryHeading}
                </h2>
                <h3 className="text-[40px] max-lg:text-[35px] max-sm:text-[28px] leading-[94%] tracking-[-4%] font-extrabold text-[#EE1C25] uppercase italic">
                    {data?.secondaryHeading}
                </h3>
                <p className="text-[20px] max-lg:text-[18px] max-sm:text-[16px] leading-[124%] tracking-[-4%] font-normal text-[#4B4B4B] text-center mt-4">
                    {data?.description}
                </p>
            </div>
            <CommitteesSection list={data?.committeeList} dividerImage={data?.dividerImage} backgroundImage={data?.backgroundImage} />
        </section>
    )
}
