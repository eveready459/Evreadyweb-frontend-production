"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function LookingAhead({ data }: any) {
  return (
    <div className="relative max-md:unset bg-[#2a3a39] text-white py-17 max-xl:py-13 max-lg:py-10 px-13 max-lg:px-[20px] overflow-hidden max-md:flex max-md:flex-col max-md:px-0 max-md:py-0">
      <div className="relative max-md:unset flex h-full flex-wrap max-md:order-2">
        {/* Left Text Section */}
        <div className="max-w-[570px] max-lg:max-w-[490px] relative max-md:unset z-10 flex-1 max-md:px-[20px] max-md:pb-12">
          {/* Heading */}
          <motion.h2
            className="text-[56px] max-xl:text-[46px] max-md:text-[34px] text-[#FFF] font-light leading-[100%] tracking-[-3%] italic uppercase mb-3"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {data?.heading}
          </motion.h2>

          {/* Paragraph 1 */}
          <motion.p
            className="text-[16px] max-lg:text-[14px] text-[#FFF] font-normal leading-[165%] max-lg:leading-[140%] tracking-[0%] mb-2"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {data?.points}
          </motion.p>

          {/* Paragraph 2 */}
          <motion.p
            className="text-[16px] max-lg:text-[14px] text-[#FFF] font-normal leading-[165%] max-lg:leading-[140%] tracking-[0%] mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {data?.areasHeading}
          </motion.p>

          {/* Icons Grid */}
          <motion.div
            className="grid grid-cols-2 gap-8 max-xl:gap-4 mb-6"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={{
              hidden: { opacity: 0 },
              visible: {
                opacity: 1,
                transition: { staggerChildren: 0.2 },
              },
            }}
          >
            {data?.focusAreas?.map((item: any, index: number) => (
              <motion.div
                key={index}
                className="flex gap-3 items-center justify-start"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
                }}
              >
                {
                  item?.icon?.url &&
                  <Image
                    src={item?.icon?.url}
                    alt={item?.icon?.alt}
                    width={45}
                    height={45}
                    className="object-cover"
                    priority
                    quality={100}
                  />
                }
                <p dangerouslySetInnerHTML={{ __html: item.point }} className="text-[16px] max-lg:text-[14px] text-[#FFF] font-normal leading-[114%] tracking-[0%]" />
              </motion.div>
            ))}
          </motion.div>

          {/* Final Paragraph */}
          <motion.p
            className="text-[16px] max-lg:text-[14px] text-[#FFF] font-normal leading-[165%] max-lg:leading-[140%] tracking-[0%]"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.3, delay: 0.2 }}
            viewport={{ once: true, amount: 0.3 }}
          >
            {data?.description}
          </motion.p>
        </div>
      </div>

      {/* Background Image */}
      <div className="max-md:w-full max-md:order-1 max-md:bg-[#2a3a39]">
        {
          data?.desktop?.url &&
          < Image
            src={data?.desktop?.url}
            alt={data?.desktop?.alt}
            fill
            className="object-cover max-md:hidden block"
            priority
            quality={100}
          />
        }
        {
          data?.mobile?.url &&
          <Image
            src={data?.mobile?.url}
            alt={data?.mobile?.alt}
            width={767}
            height={912}
            className="object-cover max-md:block hidden max-md:!unset"
            priority
            quality={100}
          />
        }
      </div>
    </div>
  );
}
