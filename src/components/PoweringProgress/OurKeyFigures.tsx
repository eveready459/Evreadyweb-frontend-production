export default function OurKeyFigures({ data }: any) {
    return (
        <section className="bg-[#EE1C25] text-white py-4 px-8 w-full -mt-[70px] relative z-10">
            <div className="w-full text-center flex gap-6 items-center max-md:flex-wrap">
                <h2 className="text-[50px] max-2xl:text-[40px] max-xl:text-[30px] max-md:text-[26px] text-white font-extrabold leading-[94%] tracking-[-4%] italic text-left uppercase mb-0">
                    {data?.featuresHeading}
                </h2>
                <div className="grid grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8 text-left md:text-center max-md:w-full">
                    {
                        data?.featuresList.map((item: any, index: number) => (
                            <div key={index}>
                                <p className="text-[36px] max-2xl:text-[30px] max-xl:text-[24px] max-md:text-[19px] text-white font-extrabold leading-[94%] tracking-[-4%] italic text-left uppercase mb-2">{item?.listHeading}</p>
                                <p className="text-[20px] max-2xl:text-[18px] max-xl:text-[16px] text-black font-light leading-[103%] tracking-[-4%] italic text-left uppercase mb-0 pr-10 max-md:pr-0 max-md:text-[14px]">{item?.listDescription}</p>
                            </div>
                        ))
                    }
                </div>
            </div>
        </section>
    )
}
