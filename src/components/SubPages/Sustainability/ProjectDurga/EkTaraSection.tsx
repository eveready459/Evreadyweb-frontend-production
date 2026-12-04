import React from 'react'
import ProjectDurgaSlider from './ProjectDurgaSlider'
import LexicalViewer from "@/components/common/LexicalViewer";
export default function EkTaraSection({ data }: any) {
    return (
        <section className="relative w-full bg-white pt-10">
            {
                data?.map((item: any, index: number) => (
                    <div key={index}>
                        <div className='max-w-[1120px] mx-auto max-xl:px-[20px] mb-10'>
                            <h3 className="text-[50px] max-lg:text-[40px] max-md:text-[28px] text-[#EE1C25] font-normal mx-auto leading-[100%] tracking-[-3%] uppercase italic text-center mb-2">
                                {item?.sectionTitle}
                            </h3>
                            <div className="text-[18px] max-lg:text-[16px]  max-md:text-[15px] text-[#000] font-normal mx-auto leading-[168%] tracking-[-2%] text-center">
                                <LexicalViewer value={item?.mainContent} />
                            </div>
                            <div className="text-[18px] max-lg:text-[16px] max-md:text-[15px] text-[#000] font-bold mx-auto leading-[168%] tracking-[-2%] text-center">
                                <LexicalViewer value={item?.additionalContent} />
                            </div>
                        </div>
                        <ProjectDurgaSlider data={item?.initiatives} />
                    </div>
                ))
            }
        </section>
    )
}
