"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const productsContent = {
  titleTop: "Safer & Smarter",
  titleMain: "Products",
  points: [
    "Eliminated lead and mercury in batteries, replacing them with <strong>zinc-based alloys and rare earth metals</strong>.",
    "Several battery categories are <strong>fully RoHS compliant</strong>, tested to meet global standards.",
    "Our <strong>DSIR-approved R&D center in Kolkata</strong> and <strong>NABL-accredited labs</strong> drive innovation, quality, and compliance.",
  ],
};

const peopleContent = {
  titleTop: "Health, Safety &",
  titleMain: "People First",
  points: [
    "Certified under <strong>ISO 9001, ISO 14001, and ISO 45001</strong>.",
    "Strong governance through <strong>Safety, Health & Environment (SHE)</strong> systems.",
    "<strong>Zero fatalities reported in FY 2024-25</strong>.",
    "Employees receive regular <strong>safety training, fire drills, and health check-ups</strong>.",
    "On-site <strong>medical centers, stress management programs, and insurance coverage</strong> ensure holistic well-being.",
  ],
};

// Card animation (already there)
const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// New title animation (fade-up)
const titleVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } },
};

// New list animation (staggered)
const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.3 },
  },
};

const listItemVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
};

export default function SafeHealthSection({ data }: any) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-13 py-13 max-lg:px-[20px] bg-white items-stretch">
      {
        data?.map((val: any, index: number) => (
          <motion.div
            className="relative overflow-hidden flex flex-col h-full"
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            key={index}
          >
            <div className="relative">
              {
                val?.bgImage?.url &&
                <Image
                  src={val?.bgImage?.url}
                  alt={val?.bgImage?.alt}
                  width={600}
                  height={400}
                  className="w-full h-[400px] object-cover"
                  quality={100}
                />
              }

              {/* Title Animation */}
              <motion.div
                className="absolute bottom-7 left-7"
                variants={titleVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
              >
                <h3 className="text-[26px] max-lg:text-[22px] text-[#FFF] font-light leading-[100%] tracking-[-3%] italic uppercase">
                  {val?.headingOne}
                </h3>
                <h2 className="text-[56px] max-xl:text-[46px] max-lg:text-[38px] max-md:text-[34px] text-[#FFF] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-0">
                  {val?.headingTwo}
                </h2>
              </motion.div>
            </div>

            <div className="w-full bg-[#333333] flex-1 flex items-stretch">
              <div className="relative z-10 text-white p-8 max-sm:px-4 w-full">
                {/* List Animation */}
                <motion.ul
                  className="space-y-1 text-[16px] max-md:text-[14px] text-[#FFF] font-normal leading-[165%] tracking-[0%] list-disc ml-3"
                  variants={listVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  {val?.points.map((point: any, index: number) => (
                    <motion.li
                      key={index}
                      variants={listItemVariants}
                      dangerouslySetInnerHTML={{ __html: point?.subPoints }}
                    />
                  ))}
                </motion.ul>
              </div>
            </div>
          </motion.div>
        ))
      }
    </div>
  );
}
