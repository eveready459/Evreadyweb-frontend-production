"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";

type Content = {
  data: any;
};

export default function QuickLinks({ data }: Content) {
  return (
    <section className="bg-black text-white py-16 px-10 max-md:py-10 max-md:px-[20px]">
      <div className="text-center mb-8">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[54px] font-light italic leading-[105%] tracking-[-4%] text-[#FFF] uppercase max-xl:text-[40px] max-lg:text-[30px] max-md:text-[26px]">
          {data?.quickLinksHeadingOne}{" "}
          <span className="font-bold">{data?.quickLinksHeadingTwo}</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[16px] font-light leading-[168%] tracking-[-2%] text-[#DFDFDF] max-md:text-[14px]">
          {data?.quickLinksDescription}
        </motion.p>
      </div>
      <div className="flex justify-center">
        <div className="flex flex-wrap justify-center gap-6">
          {data?.quickLinksList.map((link: any, idx: number) => (
            link?.linkDocument?.url &&
            <motion.div
              initial={{ opacity: 0, y: 0 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.4 }}
              viewport={{ once: false, amount: 0.3 }}
              key={idx}
              className="[width:calc(25%-20px)] max-xl:[width:calc(33.33%-20px)] max-lg:[width:calc(50%-20px)] max-md:w-full"
            >
              <Link
                href={link?.linkDocument?.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative w-full h-full bg-[#3F3F3F] border-[4px] border-[#3F3F3F] px-6 py-8 min-h-[129px] flex items-center justify-between group transition-all duration-300 ease-in-out  hover:border-[4px] hover:border-[#EE1C25] hover:bg-[#171717] max-xl:border-[#EE1C25]"
              >
                <p className="text-[20px] font-extrabold italic leading-[120%] tracking-[-3%] text-[#DFDFDF] uppercase max-xl:text-[15px] max-lg:text-[14px]">
                  {link.linkText}
                </p>
                <div className="absolute -top-[4px] -right-[4px]">
                  <div className="w-[43px] h-[43px] bg-red-600 flex items-center justify-center overflow-hidden">
                    <Image
                      src="/images/arrow_rotate.svg"
                      alt="Go"
                      width={20}
                      height={20}
                      className="transition-all duration-500 group-hover:-translate-y-10 group-hover:translate-x-10"
                      priority
                    />
                    <Image
                      src="/images/arrow_rotate.svg"
                      alt="Go"
                      width={20}
                      height={20}
                      className="transition-all duration-300 translate-y-5 -translate-x-5 opacity-0 absolute group-hover:translate-y-0 group-hover:opacity-100 group-hover:translate-x-0"
                      priority
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
