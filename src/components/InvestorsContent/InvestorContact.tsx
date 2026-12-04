"use client";
import Image from "next/image";
import React from "react";
import LexicalViewer from "@/components/common/LexicalViewer";import dynamic from "next/dynamic";
import { motion } from "framer-motion";

// ✅ Dynamically import react-slick (disable SSR)
const Slider = dynamic(() => import("react-slick"), {
  ssr: false,
});
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";

type Contacts = {
  id: string;
  contactName: any;
  companyName: string;
  designation: any;
  subHeading: string;
  address: string;
  phone: string;
  fax: string;
  emailList: {
    email: string
  }[];
  addressIcon: {
    url: string;
    filename: string;
    alt: string;
  };
  phoneIcon: {
    url: string;
    filename: string;
    alt: string;
  };
  faxIcon: {
    url: string;
    filename: string;
    alt: string;
  };
  emailIcon: {
    url: string;
    filename: string;
    alt: string;
  };
};

type Content = {
  data: {
    sectionHeading: string;
    contactsTypeOne: any;
    contactsTypeTwo: any;
  };
};

const InvestorContact = ({ data }: Content) => {
  const settings = {
    dots: false,
    infinite: false,
    arrows: false,
    autoplay: false,
    centerMode: true,
    centerPadding: "30px",
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 1 } },
      { breakpoint: 767, settings: { slidesToShow: 1, centerPadding: "0px", } },
    ],
  };

  return (
    <section id="investor-contact" className="pt-20 max-md:pt-10 pb-20 max-sm:pb-10 invest_contact">
      <div className="px-[70px] max-xl:px-[20px]  max-md:px-0">
        <div className="max-md:px-[20px]">
          <motion.h2
            initial={{ opacity: 0, x: -100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: "easeOut", delay: 0.5 }}
            viewport={{ once: false, amount: 0.5 }}
            className="text-[54px] max-xl:text-[46px] max-lg:text-[34px] text-[#2E2E2E] uppercase leading-[105%] tracking-[-1%] font-light italic mb-10">
            {data?.sectionHeading}
          </motion.h2>
        </div>

        {/* For Desktop */}
        <div className="grid grid-cols-3 max-lg:grid-cols-2 gap-6 max-md:hidden">
          {data?.contactsTypeOne.map((c: any, idx: number) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: idx > 3 ? 0 : idx * 0.3, }}
              viewport={{ once: true, amount: 0.1 }}
              className="relative bg-[#2E2E2E] text-white py-[40px] px-[30px] max-md:px-[15px] flex flex-col max-md:min-h-[495px] max-sm:min-h-[430px]"
            >
              {/* Top Right Arrow */}
              {/* <div className="w-[43px] max-lg:w-[35px] h-[43px] max-lg:h-[35px] absolute top-0 right-0 bg-[#ee1c25] flex items-center justify-center">
                        <Image
                            src="/images/arrow_rotate.svg"
                            alt="Go"
                            width={20}
                            height={20}
                            priority
                        />
                    </div> */}

              {/* Title */}
              <h3 className="mb-10 block text-[30px] max-xl:text-[26px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] font-light uppercase leading-[100%] tracking-[0]">
                <LexicalViewer value={c?.contactType?.contactName} />
              </h3>

              {/* Company */}
              <p className="text-[20px] text-[#FFF] leading-[100%] tracking-[0%] font-extrabold italic">{c?.contactType?.name}</p>
              {c?.contactType?.designation && (
                <div className="text-[14px] text-[#FFF] leading-[120%] tracking-[0%] font-normal mt-2">
                  <LexicalViewer value={c?.contactType?.designation} />
                </div>
              )}

              {/* Address */}
              <div className="mt-3">
                <p className="text-[16px] text-[#FFF] leading-[100%] tracking-[0%] font-bold mb-1 mt-3">{c?.contactType?.subHeading}</p>
              </div>

              {/* Phone */}
              <div className="mt-3 space-y-1">
                <p className="flex gap-2 max-md:gap-1 text-[16px] text-[#FFF] leading-[140%] tracking-[0%] font-normal whitespace-pre-line mb-3">
                  {
                    c?.contactType?.addressIcon?.filename &&
                    <Image
                      src={c?.contactType?.addressIcon?.url}
                      alt={c?.contactType?.addressIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  }
                  {c?.contactType?.address}</p>
                <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-normal whitespace-pre-line mb-3">
                  {
                    c?.contactType?.phoneIcon?.filename &&
                    <Image
                      src={c?.contactType?.phoneIcon?.url}
                      alt={c?.contactType?.phoneIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  }
                  {c?.contactType?.phone}</p>
                <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-normal whitespace-pre-line mb-3">
                  {
                    c?.contactType?.faxIcon?.filename &&
                    <Image
                      src={c?.contactType?.faxIcon?.url}
                      alt={c?.contactType?.faxIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  }
                  {c?.contactType?.fax}</p>
                <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-bold whitespace-pre-line underline cursor-pointer">
                  {
                    c?.contactType?.emailIcon?.filename &&
                    <Image
                      src={c?.contactType?.emailIcon?.url}
                      alt={c?.contactType?.emailIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  }
                  <span className="flex flex-col gap-1">
                  {
                     
                    c?.contactType?.emailList.map((item: any, index: number) => (
                      <Link key={index} href={`mailto:${item?.email}`} className="underline hover:text-[#ee1c25]">{item?.email}</Link>
                    ))
                   
                  }
                   </span>
                </p>
              </div>

            </motion.div>
          ))}

          {
            data?.contactsTypeTwo.map((c: any, idx: number) => (
              <div key={idx} className="relative bg-[#2E2E2E] text-white py-[40px] px-[30px] max-md:px-[15px] flex flex-col max-md:min-h-[495px] max-sm:min-h-[430px]"
              >
                {/* <div className="w-[43px] max-lg:w-[35px] h-[43px] max-lg:h-[35px] absolute top-0 right-0 bg-[#ee1c25] flex items-center justify-center">
                          <Image
                              src="/images/arrow_rotate.svg"
                              alt="Go"
                              width={20}
                              height={20}
                              priority
                          />
                      </div> */}
                <h3 className="mb-10 block text-[30px] max-xl:text-[26px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[100%] tracking-[0]">
                  <LexicalViewer value={c?.contactTypeTwo?.contactName} />
                </h3>
                {
                  c?.contactTypeTwo?.contactInfos.map((val: any, index: number) => (
                    <div key={index}>
                      <p className="text-[20px] text-[#FFF] leading-[100%] tracking-[0%] font-extrabold italic">{c?.contactType?.name}</p>
                      {val?.name && (
                        <p className="text-[20px] text-[#FFF] leading-[100%] tracking-[0%] font-extrabold italic">
                          {
                            val?.name
                          }
                        </p>
                      )}
                      {val?.designation && (
                        <div className="text-[14px] text-[#FFF] leading-[120%] tracking-[0%] font-normal mt-2">
                          <LexicalViewer value={val?.designation} />
                        </div>
                      )}
                      <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-bold whitespace-pre-line underline cursor-pointer mb-6">
                        {
                          val?.contactEmailIcon?.filename &&
                          <Image
                            src={val?.contactEmailIcon?.url}
                            alt={val?.contactEmailIcon?.alt}
                            width={30}
                            height={30}
                            priority
                          />
                        }
                        <Link href={`mailto:${val?.contactEmail}`} className="underline hover:text-[#ee1c25]">{val?.contactEmail}</Link></p>
                    </div>
                  ))
                }
              </div>
            ))
          }
        </div>

        {/* For Mobile */}
        <Slider {...settings} className="max-md:!block !hidden">
          {data?.contactsTypeOne.map((c: any, idx: number) => (
            <div
              key={idx}
              className="relative bg-[#2E2E2E] text-white py-[40px] px-[30px] max-md:px-[15px] flex flex-col max-md:min-h-[495px] max-sm:min-h-[430px]"
            >
              {/* Top Right Arrow */}
              <div className="w-[43px] max-lg:w-[35px] h-[43px] max-lg:h-[35px] absolute top-0 right-0 bg-[#ee1c25] flex items-center justify-center">
                <Image
                  src="/images/arrow_rotate.svg"
                  alt="Go"
                  width={20}
                  height={20}
                  priority
                />
              </div>

              {/* Title */}
              <h3 className="mb-10 block text-[30px] max-xl:text-[26px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[100%] tracking-[0]">
                <LexicalViewer value={c?.contactType?.contactName} />
              </h3>

              {/* Company */}
              <p className="text-[20px] text-[#FFF] leading-[100%] tracking-[0%] font-extrabold italic">
                {c?.contactType?.name}
              </p>
              {c?.designation && (
                <div className="text-[14px] text-[#FFF] leading-[120%] tracking-[0%] font-normal mt-2">
                  <LexicalViewer value={c?.contactType?.designation} />
                </div>
              )}

              {/* Address */}
              <div className="mt-3">
                <p className="text-[16px] text-[#FFF] leading-[100%] tracking-[0%] font-bold mb-1 mt-3">
                  {c?.contactType?.subHeading}
                </p>
              </div>

              {/* Phone */}
              <div className="mt-3 space-y-1">
                <p className="flex gap-2 max-md:gap-1 text-[16px] max-sm:text-[15px] text-[#FFF] leading-[140%] tracking-[0%] font-normal whitespace-pre-line mb-3">
                  {c?.contactType?.addressIcon?.filename && (
                    <Image
                      src={c?.contactType?.addressIcon?.url}
                      alt={c?.contactType?.addressIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  )}
                  {c?.contactType?.address}
                </p>
                <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-normal whitespace-pre-line mb-3">
                  {c?.contactType?.phoneIcon?.filename && (
                    <Image
                      src={c?.contactType?.phoneIcon?.url}
                      alt={c?.contactType?.phoneIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  )}
                  {c?.contactType?.phone}
                </p>
                <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-normal whitespace-pre-line mb-3">
                  {c?.contactType?.faxIcon?.filename && (
                    <Image
                      src={c?.contactType?.faxIcon?.url}
                      alt={c?.contactType?.faxIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  )}
                  {c?.contactType?.fax}
                </p>
                <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-bold whitespace-pre-line underline cursor-pointer">
                  {c?.contactType?.emailIcon?.filename && (
                    <Image
                      src={c?.contactType?.emailIcon?.url}
                      alt={c?.contactType?.emailIcon?.alt}
                      width={30}
                      height={30}
                      priority
                    />
                  )}
                  <span className="flex flex-col gap-1">
                    {
                      c?.contactType?.emailList.map((item: any, index: number) => (
                        <Link key={index} href={`mailto:${item?.email}`} className="underline hover:text-[#ee1c25]">{item?.email}</Link>
                      ))
                    }
                  </span>
                </p>
              </div>
            </div>
          ))}

          {data?.contactsTypeTwo.map((c: any, idx: number) => (
            <div
              key={idx}
              className="relative bg-[#2E2E2E] text-white py-[40px] px-[30px] max-md:px-[15px] flex flex-col max-md:min-h-[495px] max-sm:min-h-[430px]"
            >
              <h3 className="mb-10 block text-[30px] max-xl:text-[26px] max-lg:text-[24px] max-md:text-[20px] text-[#EE1C25] uppercase leading-[100%] tracking-[0]">
                <LexicalViewer value={c?.contactTypeTwo?.contactName} />
              </h3>
              {c?.contactTypeTwo?.contactInfos.map((val: any, index: number) => (
                <div key={index}>
                  <p className="text-[20px] text-[#FFF] leading-[100%] tracking-[0%] font-extrabold italic">
                    {c?.contactType?.name}
                  </p>
                  {val?.name && (
                    <p className="text-[14px] text-[#FFF] leading-[120%] tracking-[0%] font-normal mt-2">
                      {val?.name}
                    </p>
                  )}
                  {val?.designation && (
                    <div className="text-[14px] text-[#FFF] leading-[120%] tracking-[0%] font-normal mt-2">
                      <LexicalViewer value={val?.designation} />
                    </div>
                  )}
                  <p className="flex gap-2 max-md:gap-1 items-center text-[14px] text-[#FFF] leading-[140%] tracking-[0%] font-bold whitespace-pre-line underline cursor-pointer">
                    {val?.contactEmailIcon?.filename && (
                      <Image
                        src={val?.contactEmailIcon?.url}
                        alt={val?.contactEmailIcon?.alt}
                        width={30}
                        height={30}
                        priority
                      />
                    )}
                    <Link
                      href={`mailto:${val?.contactEmail}`}
                      className="underline hover:text-[#ee1c25]"
                    >
                      {val?.contactEmail}
                    </Link>
                  </p>
                </div>
              ))}
            </div>
          ))}
        </Slider>

      </div>
    </section>
  );
};

export default InvestorContact;
