'use client';
import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, Variants } from 'framer-motion';
import LexicalViewer from "@/components/common/LexicalViewer";

export default function ExploreConsumerLighting({ types,heading }: any) {
  const fadeUp: Variants = {
    initial: { opacity: 0, y: 20, scale: 0.9 },
    hover: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: 'easeOut' },
    },
  };

  return (
    <section className='bg-white max-xl:px-5 max-md:px-2'>
      <div className="pt-[66px] w-full text-center max-md:pt-[40px]">
        <motion.h1
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#ee1c25] text-[36px] max-xl:text-[35px] max-lg:text-[34px] italic font-normal leading-[105%] tracking-[-1%]"
        >
          {heading}
        </motion.h1>
        <motion.h1
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#EE1C25] text-[36px] max-xl:text-[35px] max-lg:text-[34px] italic font-normal leading-[105%] tracking-[-1%]"
        >
          {types?.typesHeading}
        </motion.h1>
      </div>

      <div className="pt-10 pb-10 px-13 max-xl:px-0 ">
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-md:gap-1">
          {types?.points?.map((item: any, index: number) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: index > 3 ? 0 : index * 0.3, }}
              viewport={{ once: true, amount: 0.1 }}
              className="relative group overflow-hidden h-[450px] max-md:h-[230px]"
            >
              {
                item?.bgImage?.url &&
                <Image
                  src={item?.bgImage?.url}
                  alt={item?.bgImage?.alt}
                  fill
                  priority
                  className="object-cover"
                />
              }

              <div className='p-8 max-md:p-4'>
                {
                  item?.logoImage?.url &&
                  <Image
                    src={item?.logoImage?.url}
                    alt={item?.logoImage?.alt}
                    width={132}
                    height={72}
                    priority
                    quality={100}
                    className="mb-4 block relative z-10 max-md:w-[70px] max-md:h-auto max-md:mb-2"
                  />
                }
                <h3 className="text-[28px] max-2xl:text-[24px] max-xl:text-[22px] max-lg:text-[20px] max-md:text-[15px] font-normal leading-[100%] tracking-[-2%] text-white italic absolute top-26 left-8 max-md:left-5 max-md:top-15">
                  <LexicalViewer value={item?.categoryTypeName} />
                </h3>
              </div>

              <div className="absolute h-full w-full p-4 top-0 z-30 max-lg:hidden opacity-0 group-hover:opacity-100 transition duration-500">
                <motion.div
                  className="h-full text-white px-4 py-8 bg-white/80 backdrop-blur-md"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className='flex flex-col gap-4 h-full'>
                    <div className='w-full flex flex-col justify-between'>
                      <div>
                        <div className='min-h-[140px]'>
                          <motion.h3
                            variants={fadeUp}
                            className="text-[28px] max-2xl:text-[24px] max-lg:text-[20px] max-md:text-[15px] font-normal leading-[100%] tracking-[-2%] italic mb-2 text-[#ee1c25]"
                          >
                            <LexicalViewer value={item?.categoryTypeName} />
                          </motion.h3>
                          <motion.p
                            variants={fadeUp}
                            className="text-[14px] leading-[18px] font-normal mb-2 text-[#484848] scale-0 group-hover:scale-100"
                          >
                            {item.typeDescription}
                          </motion.p>
                        </div>

                        <motion.div
                          variants={fadeUp}
                          className='w-full h-[190px] flex items-center justify-center'
                        >
                          {item.categoryImage?.url && (
                            <Image
                              src={item.categoryImage?.url}
                              alt={item.categoryImage?.alt}
                              width={170}
                              height={100}
                              quality={100}
                              className="mb-4 mx-auto"
                            />
                          )}
                        </motion.div>
                      </div>

                      <Link
                        href={item?.link}
                        target={item?.linkType ? '_self' : '_blank'}
                        className="text-[#ee1c25] transition text-[18px] flex items-center gap-3 font-bold w-full text-left"
                      >
                        {item?.button}
                        <Image
                          src="/images/long-arrow.svg"
                          alt="long-arrow"
                          width={36}
                          height={20}
                        />
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
              <Link
                href={item?.link}
                target={item?.linkType ? '_self' : '_blank'}
                className="w-full z-30 absolute inset-0 cursor-pointer text-[0px] hidden max-xl:block"
              >
                {item.button}
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
