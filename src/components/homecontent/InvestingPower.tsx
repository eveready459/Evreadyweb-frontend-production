'use client';
import Image from "next/image";
import { motion, Variants } from "framer-motion";

// Variants for parent (controls staggered children)
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3, // delay between children
    },
  },
};

// Variants for each child
const itemVariants: Variants = {
  hidden: { opacity: 0, x: 100 }, // start from right
  show: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut" as any, // ✅ quick fix
      // better way: ease: [0.25, 0.1, 0.25, 1] (cubic-bezier curve)
    },
  },
};

// Variants for bottom-to-top
const bgVariants: Variants = {
  hidden: { opacity: 0 }, // fully hidden
  show: {
    opacity: 1, // fade in
    transition: {
      duration: 1,
      ease: "easeInOut",
    },
  },
  exit: {
    opacity: 0, // fade out when leaving
    transition: {
      duration: 0.8,
      ease: "easeInOut",
    },
  },
};

type Content = {
  investing: any;
};
export default function InvestingPower({ investing }: Content) {
  return (
    <section className="business_vertical_section w-full h-auto bg-[#000]">
      <div className="w-full flex flex-col justify-end py-48 max-2xl:py-35 relative max-md:py-[70px] max-lg:py-[80px]">
        <div className="relative z-10 max-md:order-2 max-md:px-[20px] max-md:pt-[40px]">
          <div className="w-full flex justify-end max-lg:pr-[40px] max-md:justify-start max-md:pr-0">
            <div className="max-w-[720px] max-lg:max-w-[450px] w-full flex flex-col justify-end mr-20 max-2xl:max-w-[650px] max-xl:max-w-[550px] max-lg:mr-0">
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.7 }}
                className=""
              >
                <motion.h6
                  variants={itemVariants}
                  className="flex flex-col text-white italic text-[50px] max-xl:text-[35px] max-md:text-[26px] mb-4 leading-[100%]  uppercase max-md:text-start"
                >
                  <span>{investing?.investingHeadingone}</span>{" "}
                  {investing?.investingHeadingtwo}
                </motion.h6>
                <motion.p
                  variants={itemVariants}
                  className="text-white text-[18px] pr-[120px] font-normal leading-[165%] tracking-[0] mb-10 max-lg:pr-0 max-md:text-start max-xl:text-[16px] max-md:leading-[1.2]"
                >
                  {investing?.investingDescription}
                </motion.p>
                <motion.div
                  variants={itemVariants}
                  className="flex flex-row gap-4 max-md:justify-start"
                >
                  {investing?.investingbuttons.map((item: any, index: number) => (
                    <a
                      href={item.buttonUrl}
                      target={item?.isInternalLink ? "_self" : "_blank"}
                      key={index}
                      className="btn_white !text-[14px] lg:text-base max-md:!text-[12px] !font-medium max-sm:!px-[12px]"
                    >
                      {item?.buttonText}
                    </a>
                  ))}
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>
        <motion.div
          className="!absolute max-md:!static max-md:order-1 inset-0"
          variants={bgVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: false, amount: 0.3 }} // animate every scroll
        >
          {investing?.investingbg?.url && (
            <Image
              src={investing?.investingbg?.url}
              alt={investing?.investingbg?.alt}
              fill
              className="object-cover bg-center hidden md:!static md:block"
              priority
            />
          )}
          {investing?.investingMobilebg?.url && (
            <Image
              src={investing?.investingMobilebg?.url}
              alt={investing?.investingMobilebg?.alt}
              fill
              className="object-cover bg-center max-lg:!static max-md:!static md:hidden block"
              priority
            />
          )}
        </motion.div>
      </div>
    </section>
  );
}
