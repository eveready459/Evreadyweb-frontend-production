// "use client";

// import React from "react";
// import Slider from "react-slick";
// import Image from "next/image";
// import { motion, Variants } from "framer-motion";
// import Link from "next/link";
// import LexicalViewer from "@/components/common/LexicalViewer";

// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";

// const CustomPrev = ({ onClick }: any) => (
//   <button
//     onClick={onClick}
//     className="w-[49px] h-[49px] absolute -top-20 right-[70px] max-xl:right-[100px] border border-[#818181] flex items-center justify-center z-50 cursor-pointer max-md:top-full max-md:left-[43%] max-md:-translate-x-1/2"
//   >
//     <Image
//       src={"/images/arrow_left.svg"}
//       alt="arrow_left"
//       width={6}
//       height={6}
//     />
//   </button>
// );

// const CustomNext = ({ onClick }: any) => (
//   <button
//     onClick={onClick}
//     className="w-[49px] h-[49px] absolute -top-20 right-[10px] max-xl:right-[40px] border border-[#818181] flex items-center justify-center z-50 cursor-pointer max-md:top-full max-md:left-[57%] max-md:-translate-x-1/2"
//   >
//     <Image
//       src={"/images/arrow_right.svg"}
//       alt="arrow_right"
//       width={6}
//       height={6}
//     />
//   </button>
// );

// export default function ChooseWeapon({ data, heading }: any) {
//   const fadeUp: Variants = {
//     initial: { opacity: 0, y: 20, scale: 0.9 },
//     hover: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.5, ease: "easeOut" },
//     },
//   };

//   const settings = {
//     dots: false,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 2,
//     slidesToScroll: 1,
//     nextArrow: <CustomNext />,
//     prevArrow: <CustomPrev />,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//         },
//       },
//       {
//         breakpoint: 767,
//         settings: {
//           slidesToShow: 1,
//         },
//       },
//     ],
//   };

//   return (
//     <section className="bg-white w-full mb-10">
//       <div className="px-13 max-xl:px-2 pt-[66px] w-full text-left max-md:pt-[40px] max-lg:text-left max-md:text-center max-w-[90%] max-xl:max-w-[85%] max-lg:pl-2 max-md:pl-3 max-md:px-3 max-md:max-w-full">
//         <motion.h1
//           initial={{ opacity: 0, x: -100 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
//           viewport={{ once: false, amount: 0.3 }}
//           className="text-[#ee1c25] text-[44px] max-xl:text-[35px] max-lg:text-[34px] italic font-light leading-[105%] tracking-[-1%] mb-0"
//         >
//           {heading}
//         </motion.h1>

//         <motion.h2
//           initial={{ opacity: 0, x: -50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
//           viewport={{ once: false, amount: 0.3 }}
//           className="text-[#2E2E2E] text-[54px] max-xl:text-[35px] max-lg:text-[34px] italic font-extrabold leading-[105%] tracking-[-1%] uppercase px-[20px]"
//         >
//           {data?.categoryHeading}
//         </motion.h2>
//       </div>

//       {/* SLIDER */}
//       <div className="pt-10 pb-5 px-13 max-xl:px-2 max-md:pt-7 max-md:pb-20">
//         <Slider {...settings}>
//           {data?.productsType.map((item: any, i: number) => (
//             <div key={i} className="px-3 max-md:px-1">
//               <motion.div
//                 initial={{ opacity: 0, y: 40 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{
//                   duration: 0.6,
//                   ease: "easeOut",
//                   delay: i * 0.2,
//                 }}
//                 viewport={{ once: false, amount: 0.1 }}
//               >
//                 <motion.div
//                   className="relative group overflow-hidden h-[450px] max-md:h-[230px]"
//                   initial="initial"
//                   whileHover="hover"
//                 >
//                   {/* Background */}
//                   {item?.bgImage?.url && (
//                     <Image
//                       src={item.bgImage?.url}
//                       alt={item?.bgImage?.alt}
//                       fill
//                       priority
//                       className="object-cover max-md:!hidden"
//                       quality={100}
//                     />
//                   )}

//                   {item?.mobileBgImage?.url && (
//                     <Image
//                       src={item.mobileBgImage?.url}
//                       alt={item?.mobileBgImage?.alt}
//                       fill
//                       priority
//                       className="object-cover max-md:!block !hidden"
//                       quality={100}
//                     />
//                   )}

//                   {/* Logo + Title */}
//                   <div className="p-8 max-md:p-4">
//                     {item?.logoImage?.url && (
//                       <Image
//                         src={item?.logoImage?.url}
//                         alt={item?.logoImage?.alt}
//                         width={132}
//                         height={72}
//                         priority
//                         className="mb-4 block relative z-10 max-md:w-[70px] max-md:h-auto max-md:mb-2"
//                       />
//                     )}

//                     <div className="text-[30px] max-lg:text-[20px] max-md:text-[15px] leading-[100%] tracking-[-2%] text-white italic absolute top-26 left-8 max-md:left-5 max-md:top-15">
//                       <LexicalViewer value={item?.categoryTypeName} />
//                     </div>
//                   </div>

//                   {/* Hover Overlay */}
//                   <div className="absolute h-full w-full p-6 max-xl:p-4 top-0 z-30 max-lg:hidden opacity-0 group-hover:opacity-100 transition duration-500">
//                     <motion.div
//                       className="h-full text-white px-6 py-10 max-xl:px-4 max-xl:py-6 bg-white/80 backdrop-blur-md"
//                       initial={{ opacity: 0 }}
//                       whileHover={{ opacity: 1 }}
//                       transition={{ duration: 0.3 }}
//                     >
//                       <div className="flex flex-row gap-4 h-full items-center">
//                         <div className="w-[60%] flex flex-col justify-between h-full">
//                           <div>
//                             <motion.div
//                               variants={fadeUp}
//                               className="text-[30px] max-2xl:text-[26px] max-xl:text-[24px] leading-[100%] tracking-[-2%] italic mb-4 text-[#ee1c25]"
//                             >
//                               <LexicalViewer
//                                 value={item?.categoryTypeName}
//                               />
//                             </motion.div>

//                             <motion.p
//                               variants={fadeUp}
//                               className="text-[16px] max-2xl:text-[14px] max-xl:text-[12px] leading-[24px] max-xl:leading-[20px] font-normal mb-4 text-[#484848]"
//                             >
//                               {item?.typeDescription}
//                             </motion.p>
//                           </div>

//                           <Link
//                             href={item?.link}
//                             target={item?.linkType ? "_self" : "_blank"}
//                             className="text-[#ee1c25] transition text-[18px] max-2xl:text-[16px] flex items-center gap-3 font-bold"
//                           >
//                             {item?.button}

//                             <Image
//                               src="/images/long-arrow.svg"
//                               alt="long-arrow"
//                               width={36}
//                               height={20}
//                             />
//                           </Link>
//                         </div>

//                         <motion.div
//                           variants={fadeUp}
//                           className="w-[40%]"
//                         >
//                           {item?.categoryImage?.url && (
//                             <Image
//                               src={item.categoryImage?.url}
//                               alt={item?.categoryImage?.alt}
//                               width={272}
//                               height={304}
//                               className="mb-4 mx-auto"
//                             />
//                           )}
//                         </motion.div>
//                       </div>
//                     </motion.div>
//                   </div>
//                 </motion.div>
//               </motion.div>
//             </div>
//           ))}
//         </Slider>
//       </div>
//     </section>
//   );
// }


"use client";
import Image from "next/image";
import { motion, Variants } from "framer-motion";
import Link from "next/link";
import LexicalViewer from "@/components/common/LexicalViewer";
export default function ChooseWeapon({ data, heading }: any) {
  const fadeUp: Variants = {
    initial: { opacity: 0, y: 20, scale: 0.9 },
    hover: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 0.5, ease: "easeOut" },
    },
  };

  return (
    <section className="bg-white w-full mb-10">
      <div className="pt-[66px] w-full text-center max-md:pt-[40px] max-lg:text-left max-md:text-center max-lg:max-w-[80%] max-lg:pl-2 max-md:pl-3 max-md:px-3 max-md:max-w-full">
        <motion.h1
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#ee1c25] text-[44px] max-xl:text-[35px] max-lg:text-[34px] italic font-light leading-[105%] tracking-[-1%] mb-4"
        >
          {heading}
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#2E2E2E] text-[54px] max-xl:text-[35px] max-lg:text-[34px] italic font-extrabold leading-[105%] tracking-[-1%] uppercase px-[20px]"
        >
          {data?.categoryHeading}
        </motion.h2>
      </div>

      <div className="pt-10 pb-5 px-13 max-xl:px-2 max-md:pt-7 max-md:pb-0">
        <div className="flex flex-wrap justify-between gap-6 max-lg:gap-4 max-md:gap-1">
          {data?.productsType.map((item: any, i: number) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: i * 0.3 }}
              viewport={{ once: false, amount: 0.1 }}
              // className="max-md:py-[2px] w-[calc(50%-15px)] max-lg:w-[calc(50%-10px)] max-md:w-[calc(50%-5px)]"
              className={`max-md:py-[2px] 
    w-[calc(50%-15px)] 
    max-lg:w-[calc(50%-10px)] 
    max-md:w-[calc(50%-5px)] 
    ${i === 2 ? "mx-auto" : ""}`}
            >
              <motion.div
                className="relative group overflow-hidden h-[450px] max-md:h-[230px]"
                initial="initial"
                whileHover="hover"
              >
                {/* Background */}
                {item?.bgImage?.url && (
                  <Image
                    src={item.bgImage?.url}
                    alt={item?.bgImage?.alt}
                    fill
                    priority
                    className="object-cover max-md:!hidden"
                    quality={100}
                  />
                )}

                {item?.mobileBgImage?.url && (
                  <Image
                    src={item.mobileBgImage?.url}
                    alt={item?.mobileBgImage?.alt}
                    fill
                    priority
                    className="object-cover max-md:!block !hidden"
                    quality={100}
                  />
                )}

                {/* Logo + Title */}
                <div className="p-8 max-md:p-4">
                  {item?.logoImage?.url && (
                    <Image
                      src={item?.logoImage?.url}
                      alt={item?.logoImage?.alt}
                      width={132}
                      height={72}
                      priority
                      className="mb-4 block relative z-10 max-md:w-[70px] max-md:h-auto max-md:mb-2"
                    />
                  )}
                  <div className="text-[30px] max-lg:text-[20px] max-md:text-[15px] leading-[100%] tracking-[-2%] text-white italic absolute top-26 left-8 max-md:left-5 max-md:top-15">
                    <LexicalViewer value={item?.categoryTypeName} />
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute h-full w-full p-6 max-xl:p-4 top-0 z-30 max-lg:hidden opacity-0 group-hover:opacity-100 transition duration-500">
                  <motion.div
                    className="h-full text-white px-6 py-10 max-xl:px-4 max-xl:py-6 max-md:p-0 bg-white/80 backdrop-blur-md"
                    initial={{ opacity: 0 }}
                    whileHover={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="flex flex-row gap-4 h-full items-center">
                      <div className="w-[60%] flex flex-col justify-between h-full">
                        <div>
                          <motion.div
                            variants={fadeUp}
                            className="text-[30px] max-2xl:text-[26px] max-xl:text-[24px] leading-[100%] tracking-[-2%] italic mb-4 text-[#ee1c25]"
                          >
                            <LexicalViewer value={item?.categoryTypeName} />
                          </motion.div>
                          <motion.p
                            variants={fadeUp}
                            className="text-[16px] max-2xl:text-[14px] max-xl:text-[12px] leading-[24px] max-xl:leading-[20px] tracking-[0] font-normal mb-4 text-[#484848] scale-0 group-hover:scale-100"
                          >
                            {item?.typeDescription}
                          </motion.p>
                        </div>
                        <Link
                          href={item?.link}
                          target={item?.linkType ? "_self" : "_blank"}
                          className="text-[#ee1c25] transition text-[18px] max-2xl:text-[16px] leading-[100%] tracking-[0] flex items-center gap-3 font-bold w-full text-left"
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
                      <motion.div variants={fadeUp} className="w-[40%]">
                        {item?.categoryImage?.url && (
                          <Image
                            src={item.categoryImage?.url}
                            alt={item?.categoryImage?.alt}
                            width={272}
                            height={304}
                            className="mb-4 mx-auto"
                          />
                        )}
                      </motion.div>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}