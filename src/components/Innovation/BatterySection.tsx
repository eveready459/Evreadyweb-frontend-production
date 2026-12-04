"use client";
import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function BatterySection() {
    const [activeTab, setActiveTab] = useState("battery");
    return (
        <>
            {/* Content */}

            <div className="flex flex-col gap-10 items-center w-full relative z-10 pb-18 max-md:pb-0 max-md:pt-2">
                <h3 className="text-[26px] max-sm:text-[22px] font-bold leading-[150%] tracking-[-2%] mb-4">
                    An Electrochemical Wonder
                </h3>
                    <div className="relative w-full max-sm:max-w-[360px] max-sm:mx-auto max-md:hidden block">
                        {/* Left Side - Image & Labels */}
                        <motion.div
                            key={activeTab}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5 }}
                            className="relative flex justify-center"
                        >
                            <Image
                                src="/images/dry_cell_battery.png" // Replace with your image file
                                alt="Dry Cell Battery Diagram"
                                width={107}
                                height={452}
                                className="object-contain"
                                quality={100}
                            />
                        </motion.div>

                        {/* Example Annotations */}
                        <div className="w-full max-w-[600px] h-[452px] mx-auto absolute top-0 left-0 right-0 z-10">
                            <div className="absolute top-[30px] -left-[65px] max-md:left-[34px]">
                                <div className="relative w-full">
                                    <div className="text-white flex flex-col text-right max-sm:-ml-[25px] max-sm:mt-5">
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[13px] font-normal leading-[89%] tracking-[-3%] uppercase italic">Cathode Mixture</span>
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[14px] font-extrabold leading-[98%] tracking-[-3%] uppercase italic  max-w-[230px]">(MnO2 + Carbon + Electrolyte + Additives)</span>
                                        <span className="text-[16px] max-md:text-[14px] max-sm:text-[11px] font-normal leading-[130%] tracking-[-2%]">(Positive Electrode)</span>
                                    </div>
                                    <div className="absolute top-4 -right-15 after:content-[''] after:absolute after:w-[105px] max-sm:after:w-[70px] after:h-[2px] after:bg-[#FFF] after:top-[40px] max-sm:after:top-[0px] after:left-[52px] max-sm:after:-left-[50px]">
                                        <Image
                                            src="/images/battery_left_curve.png"
                                            alt=""
                                            width={53}
                                            height={41}
                                            className="max-sm:hidden"
                                            priority
                                            quality={100}
                                        />
                                        <div className="absolute -top-[7px] -right-[147px] max-sm:-right-[76px] max-sm:-top-[47px]">
                                            <div className="relative w-24 h-24 flex items-center justify-center after:content-[''] after:absolute after:w-[16px] after:h-[16px] after:rounded-full after:bg-[#FFF] after:top-[40px] after:left-[40px]">
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-[46%] -left-[63px] max-md:-left-[15px] max-sm:-left-[0px]">
                                <div className="relative w-full">
                                    <div className="text-white flex flex-col text-right">
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[13px] font-normal leading-[89%] tracking-[-3%] uppercase italic">Separator</span>
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[12px] font-extrabold leading-[98%] tracking-[-3%] uppercase italic max-w-[230px]">(Coted / infused with Starch + Electrolyte)</span>
                                        {/* <span className="text-[16px] max-md:text-[14px] max-sm:text-[11px] font-normal leading-[130%] tracking-[-2%]">(Electrolyte)</span> */}
                                    </div>
                                    <div className="absolute top-4 -right-15 after:content-[''] after:absolute after:w-[115px] max-sm:after:w-[70px] after:h-[2px] after:bg-[#FFF] after:top-[40px] after:left-[51px] max-sm:after:top-[0px] max-sm:after:-left-[50px]">
                                        <Image
                                            src="/images/battery_left_curve.png"
                                            alt=""
                                            width={53}
                                            height={41}
                                            className="max-sm:hidden"
                                            priority
                                            quality={100}
                                        />
                                        <div className="absolute -top-[7px] -right-[163px] max-sm:-right-[72px] max-sm:-top-[47px]">
                                            <div className="relative w-24 h-24 flex items-center justify-center after:content-[''] after:absolute after:w-[16px] after:h-[16px] after:rounded-full after:bg-[#FFF] after:top-[40px] after:left-[40px]">
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-[35px] left-[76px] max-md:left-[90px] max-sm:left-[37px] max-sm:bottom-[2px]">
                                <div className="relative w-full">
                                    <div className="text-white flex flex-col text-right">
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[13px] font-normal leading-[89%] tracking-[-3%] uppercase italic">Metal</span>
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[14px] font-extrabold leading-[98%] tracking-[-3%] uppercase italic">Bottom</span>
                                    </div>
                                    <div className="absolute top-4 -right-15 after:content-[''] after:absolute after:w-[78px] after:h-[2px] after:bg-[#FFF] after:top-[40px] after:left-[52px] max-sm:after:top-[0px] max-sm:after:-left-[50px]">
                                        <Image
                                            src="/images/battery_left_curve.png"
                                            alt=""
                                            width={53}
                                            height={41}
                                            className="max-sm:hidden"
                                            priority
                                            quality={100}
                                        />
                                        <div className="absolute -top-[7px] -right-[130px] max-sm:-right-[72px] max-sm:-top-[47px]">
                                            <div className="relative w-24 h-24 flex items-center justify-center after:content-[''] after:absolute after:w-[16px] after:h-[16px] after:rounded-full after:bg-[#FFF] after:top-[40px] after:left-[40px] ">
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-[22px] right-[101px] max-md:right-[115px] max-sm:right-[40px] max-sm:top-[0px]">
                                <div className="relative w-full">
                                    <div className="text-white flex flex-col text-left">
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[13px] font-normal leading-[89%] tracking-[-3%] uppercase italic">Metal</span>
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[14px] font-extrabold leading-[98%] tracking-[-3%] uppercase italic">Cap</span>
                                    </div>
                                    <div className="absolute -top-4 -left-9.5 before:content-[''] before:absolute before:w-[78px] before:h-[2px] before:bg-[#FFF] before:top-[0px] before:left-[-78px] max-sm:before:top-[22px] max-sm:before:-left-[50px]">
                                        <Image
                                            src="/images/battery_right_curve.png"
                                            alt=""
                                            width={32}
                                            height={38}
                                            className="max-sm:hidden"
                                            priority
                                            quality={100}
                                        />
                                        <div className="absolute -top-[46px] -left-[130px] max-sm:-left-[105px] max-sm:-top-[27px]">
                                            <div className="relative w-24 h-24 flex items-center justify-center after:content-[''] after:absolute after:w-[16px] after:h-[16px] after:rounded-full after:bg-[#FFF] after:top-[40px] after:left-[40px]">
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute top-[212px] right-[20px] max-md:right-[40px] max-sm:right-[10px] max-sm:top-[120px]">
                                <div className="relative w-full">
                                    <div className="text-white flex flex-col text-left">
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[13px] font-normal leading-[89%] tracking-[-3%] uppercase italic">Carbon</span>
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[14px] font-extrabold leading-[98%] tracking-[-3%] uppercase italic">Rod</span>
                                        <span className="text-[16px] max-md:text-[14px] max-sm:text-[11px] font-normal leading-[130%] tracking-[-2%]">(Positive Terminal)</span>
                                    </div>
                                    <div className="absolute -top-4 -left-9.5 before:content-[''] before:absolute before:w-[89px] max-sm:before:w-[60px] before:h-[2px] before:bg-[#FFF] before:top-[0px] before:left-[-89px] max-sm:before:top-[32px] max-sm:before:-left-[30px]">
                                        <Image
                                            src="/images/battery_right_curve.png"
                                            alt=""
                                            width={32}
                                            height={38}
                                            className="max-sm:hidden"
                                            priority
                                            quality={100}
                                        />
                                        <div className="absolute -top-[46px] -left-[137px] max-sm:-left-[75px] max-sm:-top-[15px]">
                                            <div className="relative w-24 h-24 flex items-center justify-center after:content-[''] after:absolute after:w-[16px] after:h-[16px] after:rounded-full after:bg-[#FFF] after:top-[40px] after:left-[40px]">
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="absolute bottom-[28px] right-[12px] max-md:right-[32px] max-sm:right-[5px] max-sm:bottom-[75px]">
                                <div className="relative w-full">
                                    <div className="text-white flex flex-col text-left">
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[13px] font-normal leading-[89%] tracking-[-3%] uppercase italic">Zinc</span>
                                        <span className="text-[20px] max-md:text-[16px] max-sm:text-[14px] font-extrabold leading-[98%] tracking-[-3%] uppercase italic">Anode</span>
                                        <span className="text-[16px] max-md:text-[14px] max-sm:text-[11px] font-normal leading-[130%] tracking-[-2%]">(Negative Electrode)</span>
                                    </div>
                                    <div className="absolute -top-4 -left-9.5 before:content-[''] before:absolute before:w-[57px] max-sm:before:w-[16px] before:h-[2px] before:bg-[#FFF] before:top-[0px] before:left-[-57px] max-sm:before:top-[32px] max-sm:before:left-[20px]">
                                        <Image
                                            src="/images/battery_right_curve.png"
                                            alt=""
                                            width={32}
                                            height={38}
                                            className="max-sm:hidden"
                                            priority
                                            quality={100}
                                        />
                                        <div className="absolute -top-[46px] -left-[100px] max-sm:-left-[30px] max-sm:-top-[15px]">
                                            <div className="relative w-24 h-24 flex items-center justify-center after:content-[''] after:absolute after:w-[16px] after:h-[16px] after:rounded-full after:bg-[#FFF] after:top-[40px] after:left-[40px]">
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                                <span className="circle"></span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                <div className='max-md:block hidden'>
                    <Image
                        src="/images/electrochemical-wonder-img.png"
                        alt="Dry Cell Battery"
                        width={627}
                        height={452}
                        className="object-cover max-md:px-5 relative"
                        quality={100}
                    />
                </div>

            </div>
            {/* Background Image */}
            <div className="max-md:w-full max-md:order-1 max-md:bg-[#000]">
                <Image
                    src="/images/eveready_innovation_bg.png"
                    alt=""
                    fill
                    className="object-cover max-md:hidden block"
                    priority
                    quality={100}
                />
                <Image
                    src="/images/eveready_innovation_bg_mob.jpg"
                    alt=""
                    fill
                    className="object-cover max-md:block hidden"
                    priority
                    quality={100}
                />
            </div>
            {/* Right Side - Description */}
            <motion.div
                key={activeTab + "-text"}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute  max-xl:relative max-md:relative right-0 bottom-0 max-md:-bottom-[30px] max-md:z-20 max-w-[475px] max-2xl:max-w-[340px] max-xl:max-w-full max-xl:mx-14 max-sm:mx-4 bg-[linear-gradient(-90deg,rgba(44,43,43,0),rgba(44,43,43,1))] border border-[transparent] [border-image:linear-gradient(125.91deg,#FFFFFF_1.93%,#000000_36.13%)_1] p-7 max-md:p-4"
            >
                <p className="text-[20px] max-2xl:text-[16px] max-xl:text-[18px] max-md:text-[14px] font-normal leading-[124%] tracking-[-4%]">
                    Manufacturing of dry cell batteries requires robust R&D. At Eveready, we use 30-35 raw materials for making these cells, each undergoing over 315 physico-chemical checks before the actual production begins. During the manufacturing process, 110-120 process parameters are verified, ensuring 100% compliance. Additionally, every battery undergoes rigorous voltage and amperage testing to prevent defects. Backed by our advanced R&D Centre, these processes help ensure safe, reliable, and high-performance batteries for every customer.
                </p>
            </motion.div>

        </>
    )
}
