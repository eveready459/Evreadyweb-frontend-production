'use client';
import Image from 'next/image'
import { motion } from 'framer-motion';

export default function WhatMosquito({ data }: any) {
    return (
        <section className='w-full bg-white pt-10 pb-10 px-22 max-xl:px-5 max-lg:px-5 max-md:px-3 relative'>
            <motion.div
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                viewport={{ once: false, amount: 0.3 }}
                className='flex justify-center mb-10'>
                {
                    data?.bannerImage?.url &&
                    <Image
                        src={data?.bannerImage?.url}
                        alt={data?.bannerImage?.alt}
                        width={1090}
                        height={290}
                        className="object-cover max-xl:max-w-[70%] max-md:max-w-[90%]"
                        quality={100}
                    />
                }
            </motion.div>
            <div className='flex justify-between max-lg:justify-start gap-5 flex-wrap'>
                {data?.features.map((item: any, i: number) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 100 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                        viewport={{ once: false, amount: 0.3 }}
                        className='flex flex-col w-[calc(20%-1rem)] max-lg:w-[calc(33.33%-1rem)] max-md:w-[calc(50%-1rem)]'>
                        {
                            item?.icon?.url &&
                            <Image
                                src={item?.icon?.url}
                                alt={item?.icon?.alt}
                                width={78}
                                height={78}
                                className="object-cover"
                                quality={100}
                            />
                        }
                        <h5 className='text-black font-bold text-[16px] max-md:text-[14px] leading-[150%] tracking-[-2%] mb-1'>{item?.title}</h5>
                        <p className='text-black font-normal text-[16px] max-md:text-[14px] leading-[150%] tracking-[-2%] mb-1'>{item?.description}</p>
                    </motion.div>
                ))}
            </div>
        </section>
    )
}
