// 'use client';
// import Slider from 'react-slick';
// import Image from 'next/image';
// import 'slick-carousel/slick/slick.css';
// import 'slick-carousel/slick/slick-theme.css';
// import LexicalViewer from "@/components/common/LexicalViewer";
// import { motion, Variants } from 'framer-motion';
// import Link from 'next/link';

// const CustomPrev = ({ onClick }: any) => (
//   <button
//     onClick={onClick}
//     className="w-[49px] h-[49px] absolute -top-22 max-lg:-top-20 max-md:top-full right-[57px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[43%] max-md:translate-x-[-50%]"
//   >
//     <Image
//       src={"/images/arrow_left.svg"}
//       alt="arrow_left"
//       width={6}
//       height={6}
//       priority
//     />
//   </button>
// );

// const CustomNext = ({ onClick }: any) => (
//   <button
//     onClick={onClick}
//     className="w-[49px] h-[49px] absolute -top-22 max-lg:-top-20 max-md:top-full right-2 border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[57%] max-md:translate-x-[-50%]"
//   >
//     <Image
//       src={"/images/arrow_right.svg"}
//       alt="arrow_right"
//       width={6}
//       height={6}
//       priority
//     />
//   </button>
// );

// export default function ChooseWeapon({ data }: any) {
//   const settings = {
//     dots: false,
//     arrows: true,
//     nextArrow: <CustomNext />,
//     prevArrow: <CustomPrev />,
//     infinite: false,
//     speed: 500,
//     slidesToShow: 2,
//     slidesToScroll: 1,
//     responsive: [
//       { breakpoint: 1199, settings: { slidesToShow: 2 } },
//       { breakpoint: 768, settings: { slidesToShow: 2 } },
//       { breakpoint: 767, settings: "unslick" as "unslick" },
//     ],
//   };

//   const fadeUp: Variants = {
//     initial: { opacity: 0, y: 20, scale: 0.9 },
//     hover: {
//       opacity: 1,
//       y: 0,
//       scale: 1,
//       transition: { duration: 0.5, ease: 'easeOut' }
//     }
//   };

//   return (
//     <section className='bg-white'>
//       <div className="pt-[66px] w-full text-center max-md:pt-[40px] max-lg:text-left max-md:text-center max-lg:max-w-[80%] max-lg:pl-2 max-md:pl-3 max-md:px-3 max-md:max-w-full">
//         <motion.h1
//           initial={{ opacity: 0, x: -50 }}
//           whileInView={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
//           viewport={{ once: false, amount: 0.3 }}
//           className="text-[#ee1c25] text-[54px] max-xl:text-[35px] max-lg:text-[34px] italic  leading-[105%] tracking-[-1%]  px-[20px]">
//           {data?.categoryHeading}
//         </motion.h1>
//       </div>
//       <div className="pt-10 pb-5 px-10 max-xl:px-2 max-md:pt-7 max-md:pb-0">
//         <Slider {...settings} className='max-md:flex flex-wrap justify-center'>
//           {data?.productsType.map((item: any, index: any) => (
//             <motion.div
//               key={index}
//               initial={{ opacity: 0, y: 40 }}
//               whileInView={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.6, ease: "easeOut", delay: index > 3 ? 0 : index * 0.3, }}
//               viewport={{ once: false, amount: 0.1 }}
//               className="px-3 max-md:px-[2px] max-md:py-[2px] max-md:w-1/2">

//               <motion.div
//                 className="relative group overflow-hidden h-[450px] max-md:h-[230px]"
//                 initial="initial"
//                 whileHover="hover"
//               >
//                 <Image
//                   src={`${item?.bgImage?.url}`}
//                   alt={item?.bgImage?.alt}
//                   fill
//                   priority
//                   className="object-cover max-md:!hidden"
//                   quality={100}
//                 />
//                 <Image
//                   src={`${item?.mobileBgImage?.url}`}
//                   alt={item?.mobileBgImage?.alt}
//                   fill
//                   priority
//                   className="object-cover max-md:!block !hidden"
//                 />
//                 <div className='p-8 max-md:p-4'>
//                   <Image
//                     src={`${item?.logoImage?.url}`}
//                     alt={item?.logoImage?.alt}
//                     width={132}
//                     height={72}
//                     priority
//                     className="mb-4 block relative z-10 max-md:w-[70px] max-md:h-auto max-md:mb-2"
//                   />
//                   <h3
//                     className="text-[30px] max-lg:text-[20px] max-md:text-[15px] leading-[100%] tracking-[-2%] text-white italic absolute top-26 left-8 max-md:left-5 max-md:top-15"
//                   >
//                     <LexicalViewer value={item?.categoryTypeName} />
//                   </h3>
//                 </div>

//                 {/* Hover Overlay */}
//                 <div className="absolute h-full w-full p-6 max-xl:p-4 top-0 z-30 max-lg:hidden opacity-0 group-hover:opacity-100 transition duration-500">
//                   <motion.div
//                     className="h-full text-white px-6 py-10 max-xl:px-4 max-xl:py-6 max-md:p-0 bg-white/80 backdrop-blur-md"
//                     initial={{ opacity: 0 }}
//                     whileHover={{ opacity: 1 }}
//                     transition={{ duration: 0.3 }}
//                   >
//                     <div className='flex flex-row gap-4 h-full items-center'>
//                       <div className='w-[60%] flex flex-col justify-between h-full'>
//                         <div>
//                           <motion.h3
//                             variants={fadeUp}
//                             className="text-[30px] max-2xl:text-[26px] max-xl:text-[24px] leading-[100%] tracking-[-2%] italic mb-4 text-[#ee1c25]"
//                           >
//                             <LexicalViewer value={item?.categoryTypeName} />
//                           </motion.h3>
//                           {/* <motion.p
//                             variants={fadeUp}
//                             className="text-[16px] max-2xl:text-[14px] max-xl:text-[12px] leading-[24px] max-xl:leading-[20px] tracking-[0] font-normal mb-4 text-[#484848] scale-0 group-hover:scale-100"
//                           >
//                             {item?.typeDescription}
//                           </motion.p> */}
//                           {/* New ...dots For Extra Content */}
//                           <motion.p
//                             variants={fadeUp}
//                             className="text-[16px] max-2xl:text-[14px] max-xl:text-[12px] leading-[24px] max-xl:leading-[20px] tracking-[0] font-normal mb-4 text-[#484848] scale-0 group-hover:scale-100 overflow-hidden text-ellipsis [display:-webkit-box] [-webkit-line-clamp:6] [-webkit-box-orient:vertical]"
//                           >
//                             {item?.typeDescription}
//                           </motion.p>
//                         </div>
//                         <Link
//                           href={item.link}
//                           target={item.linkType ? '_self' : '_blank'}
//                           className="text-[#ee1c25] transition text-[18px] max-2xl:text-[16px] leading-[100%] tracking-[0] flex items-center gap-3 font-bold w-full text-left"
//                         >

//                           {item.button}
//                           <Image
//                             src="/images/long-arrow.svg"
//                             alt="long-arrow"
//                             width={36}
//                             height={20}
//                           />
//                         </Link>

//                       </div>
//                       <motion.div
//                         variants={fadeUp}
//                         className='w-[40%]'
//                       >
//                         <Image
//                           src={`${item?.categoryImage?.url}`}
//                           alt={item?.categoryImage?.alt}
//                           width={272}
//                           height={304}
//                           className="mb-4 mx-auto"
//                         />
//                       </motion.div>
//                     </div>
//                   </motion.div>
//                 </div>
//                 <Link
//                   href={item.link}
//                   target={item.linkType ? '_self' : '_blank'}
//                   className="w-full z-30 absolute inset-0 cursor-pointer text-[0px] hidden max-xl:block"
//                 >

//                   {item.button}
//                 </Link>
//               </motion.div>

//             </motion.div>
//           ))}
//         </Slider>
//       </div>
//     </section>
//   );
// }

"use client";

import Slider from "react-slick";
import Image from "next/image";
import Link from "next/link";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import LexicalViewer from "@/components/common/LexicalViewer";

import { motion, Variants, useReducedMotion } from "framer-motion";

// =============================================
// CUSTOM PREVIOUS ARROW
// =============================================

const CustomPrev = ({ onClick }: any) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Previous product"
    disabled={!onClick}
    className="
      absolute
      z-20
      right-[56px]
      -top-[64px]
      flex
      h-[44px]
      w-[44px]
      items-center
      justify-center
      border
      border-[#818181]
      bg-white
      cursor-pointer
      appearance-none
      transition-colors
      hover:bg-gray-100
      disabled:opacity-40
      disabled:cursor-default
      lg:h-[49px]
      lg:w-[49px]
      lg:right-[61px]
      max-md:!hidden
    "
  >
    <Image src="/images/arrow_left.svg" alt="" width={6} height={6} />
  </button>
);

// =============================================
// CUSTOM NEXT ARROW
// =============================================

const CustomNext = ({ onClick }: any) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Next product"
    disabled={!onClick}
    className="
      absolute
      z-20
      right-1
      -top-[64px]
      flex
      h-[44px]
      w-[44px]
      items-center
      justify-center
      border
      border-[#818181]
      bg-white
      cursor-pointer
      appearance-none
      transition-colors
      hover:bg-gray-100
      disabled:opacity-40
      disabled:cursor-default
      lg:h-[49px]
      lg:w-[49px]
      max-md:!hidden
    "
  >
    <Image src="/images/arrow_right.svg" alt="" width={6} height={6} />
  </button>
);

// =============================================
// CHOOSE WEAPON COMPONENT
// =============================================

// export default function ChooseWeapon({ data }: any) {
//   const reduceMotion = useReducedMotion();
//   console.log("my cat data is", data);

//   const products = Array.isArray(data?.productsType) ? data.productsType : [];

//   const settings = {
//     dots: false,
//     arrows: products.length > 2,

//     nextArrow: <CustomNext />,
//     prevArrow: <CustomPrev />,

//     infinite: false,
//     speed: reduceMotion ? 0 : 500,

//     slidesToShow: Math.min(2, products.length || 1),
//     slidesToScroll: 1,

//     swipe: true,
//     draggable: true,
//     touchMove: true,

//     adaptiveHeight: false,
//     variableWidth: false,

//     responsive: [
//       {
//         breakpoint: 768,
//         settings: "unslick" as const,
//       },
//     ],
//   };

//   // ===========================================
//   // ANIMATION
//   // ===========================================

//   const fadeUp: Variants = {
//     initial: {
//       opacity: reduceMotion ? 1 : 0,
//       y: reduceMotion ? 0 : 15,
//       scale: reduceMotion ? 1 : 0.97,
//     },

//     hover: {
//       opacity: 1,
//       y: 0,
//       scale: 1,

//       transition: {
//         duration: reduceMotion ? 0 : 0.4,
//         ease: "easeOut",
//       },
//     },
//   };

//   if (!products.length) {
//     return null;
//   }

//   return (
//     <section
//       className="
//         relative
//         w-full
//         min-w-0
//         max-w-full
//         bg-white
//         box-border
//         [-webkit-text-size-adjust:100%]
//         [text-size-adjust:100%]
//       "
//     >
//       {/* =====================================
//           SECTION HEADING
//       ===================================== */}

//       <div
//         className="
//           mx-auto
//           w-full
//           max-w-[1920px]
//           min-w-0
//           px-4
//           pt-8
//           sm:px-6
//           sm:pt-10
//           md:px-8
//           md:pt-12
//           lg:px-10
//           lg:pt-14
//           xl:px-12
//           xl:pt-[66px]
//         "
//       >
//         <motion.h1
//           initial={reduceMotion ? false : { opacity: 0, y: 20 }}
//           whileInView={{
//             opacity: 1,
//             y: 0,
//           }}
//           transition={{
//             duration: reduceMotion ? 0 : 0.7,
//             ease: "easeOut",
//           }}
//           viewport={{
//             once: true,
//             amount: 0.2,
//           }}
//           className="
//             mx-auto
//             w-full
//             max-w-[1500px]
//             text-center
//             text-[#ee1c25]
//             text-[clamp(1.375rem,3.2vw,3.375rem)]
//             italic
//             leading-[1.15]
//             tracking-[-0.01em]
//             whitespace-normal
//             break-words
//           "
//         >
//           {data?.categoryHeading}
//         </motion.h1>
//       </div>

//       {/* =====================================
//           RESPONSIVE PRODUCT CONTAINER
//       ===================================== */}

//       <div
//         className={`
//           relative
//           mx-auto
//           w-full
//           min-w-0
//           max-w-[1920px]
//           px-3
//           pb-5
//           pt-6
//           sm:px-5
//           md:px-6
//           lg:px-8
//           xl:px-10

//           ${products.length > 2 ? "md:pt-[80px]" : "md:pt-8 lg:pt-10"}

//           [&_.slick-list]:min-w-0
//           [&_.slick-list]:overflow-hidden
//           [&_.slick-track]:flex
//           [&_.slick-slide]:h-auto
//           [&_.slick-slide>div]:h-full
//         `}
//       >
//         <Slider
//           {...settings}
//           className="
//             relative
//             w-full
//             min-w-0
//             max-md:!grid
//             max-md:!grid-cols-2
//             max-md:gap-2
//             max-[359px]:!grid-cols-1
//           "
//         >
//           {products.map((item: any, index: number) => {
//             const desktopBg = item?.bgImage?.url
//               ? item.bgImage
//               : item?.mobileBgImage;

//             const mobileBg = item?.mobileBgImage?.url
//               ? item.mobileBgImage
//               : item?.bgImage;

//             return (
//               <motion.div
//                 key={item?.id ?? index}
//                 initial={reduceMotion ? false : { opacity: 0, y: 25 }}
//                 whileInView={{
//                   opacity: 1,
//                   y: 0,
//                 }}
//                 transition={{
//                   duration: reduceMotion ? 0 : 0.5,
//                   ease: "easeOut",
//                   delay: reduceMotion ? 0 : Math.min(index * 0.1, 0.3),
//                 }}
//                 viewport={{
//                   once: true,
//                   amount: 0.1,
//                 }}
//                 className="
//                   h-full
//                   w-full
//                   min-w-0
//                   px-0
//                   md:px-2
//                   lg:px-3
//                 "
//               >
//                 {/* ===========================
//                     RESPONSIVE PRODUCT CARD
//                 =========================== */}

//                 <motion.div
//                   initial="initial"
//                   whileHover="hover"
//                   whileFocus="hover"
//                   className="
//                     group
//                     relative
//                     isolate
//                     w-full
//                     min-w-0
//                     overflow-hidden
//                     bg-[#742020]

//                     aspect-[4/5]
//                     md:aspect-[16/10]
//                     xl:aspect-[16/9]

//                     md:max-h-[450px]
//                     2xl:max-h-[520px]
//                   "
//                 >
//                   {/* =========================
//                       DESKTOP BACKGROUND
//                   ========================= */}

//                   {desktopBg?.url && (
//                     <div
//                       className="
//                         absolute
//                         inset-0
//                         !hidden
//                         md:!block
//                       "
//                     >
//                       <Image
//                         src={desktopBg.url}
//                         alt={desktopBg.alt || "Eveready product"}
//                         fill
//                         sizes="(min-width: 1920px) 960px, 50vw"
//                         className="
//                           !h-full
//                           !w-full
//                           object-cover
//                           object-center
//                         "
//                       />
//                     </div>
//                   )}

//                   {/* =========================
//                       MOBILE BACKGROUND
//                   ========================= */}

//                   {mobileBg?.url && (
//                     <div
//                       className="
//                         absolute
//                         inset-0
//                         !block
//                         md:!hidden
//                       "
//                     >
//                       <Image
//                         src={mobileBg.url}
//                         alt={mobileBg.alt || "Eveready product"}
//                         fill
//                         sizes="(max-width: 359px) 100vw, 50vw"
//                         className="
//                           !h-full
//                           !w-full
//                           object-cover
//                           object-center
//                         "
//                       />
//                     </div>
//                   )}

//                   {/* =========================
//                       LOGO AND PRODUCT TITLE
//                   ========================= */}

//                   <div
//                     className="
//                       pointer-events-none
//                       relative
//                       z-10
//                       flex
//                       w-full
//                       min-w-0
//                       flex-col
//                       items-start
//                       gap-1.5
//                       p-2.5
//                       sm:gap-2
//                       sm:p-4
//                       md:p-4
//                       lg:p-5
//                       xl:p-7
//                       2xl:p-8
//                     "
//                   >
//                     {item?.logoImage?.url && (
//                       <Image
//                         src={item.logoImage.url}
//                         alt={item.logoImage.alt || "Eveready Ultima"}
//                         width={132}
//                         height={72}
//                         className="
//                           block
//                           h-auto
//                           w-[60px]
//                           max-w-full
//                           sm:w-[85px]
//                           md:w-[90px]
//                           lg:w-[110px]
//                           xl:w-[132px]
//                           object-contain
//                         "
//                       />
//                     )}

//                     <div
//                       className="
//                         w-full
//                         min-w-0
//                        max-w-[80%]
//                        md:max-w-[70%]
//     lg:max-w-[65%]
//     text-white
//     italic
//     leading-[1.15]
//     tracking-[-0.02em]
//     whitespace-normal
//     break-words

//     [&_h2]:text-[clamp(1.5rem,5.5vw,2.20rem)]
//     [&_h2]:font-bold
//     [&_h2]:italic
//     [&_h2]:leading-[1.15]
//     [&_h2]:m-0
//     [&_h2]:mb-0

//     [&_p]:text-[clamp(0.75rem,2.1vw,1.2rem)]
//     [&_p]:font-normal
//     [&_p]:italic
//     [&_p]:leading-[1.3]
//     [&_p]:m-0
//                       "
//                     >
//                       <LexicalViewer value={item?.categoryTypeName} />
//                     </div>
//                   </div>

//                   {/* =========================
//                       DESKTOP HOVER OVERLAY
//                   ========================= */}

//                   <motion.div
//                     variants={fadeUp}
//                     className="
//                       absolute
//                       inset-0
//                       z-30
//                       hidden
//                       p-3
//                       lg:p-4
//                       xl:p-5
//                       2xl:p-6

//                       lg:[@media(hover:hover)_and_(pointer:fine)]:block

//                       pointer-events-none
//                       group-hover:pointer-events-auto
//                       group-focus-within:pointer-events-auto
//                     "
//                   >
//                     <div
//                       className="
//                         grid
//                         h-full
//                         w-full
//                         min-w-0
//                         grid-cols-[minmax(0,3fr)_minmax(0,2fr)]
//                         items-center
//                         gap-3
//                         xl:gap-4
//                         2xl:gap-6

//                         bg-white/90
//                         backdrop-blur-md

//                         p-3
//                         lg:p-4
//                         xl:p-5
//                         2xl:p-6
//                       "
//                     >
//                       {/* Overlay Content */}

//                       <div
//                         className="
//                           flex
//                           h-full
//                           min-h-0
//                           min-w-0
//                           flex-col
//                           justify-between
//                           gap-2
//                           overflow-y-auto
//                         "
//                       >
//                         <div className="min-w-0">
//                           <motion.div
//                             variants={fadeUp}
//                             className="
//                               mb-2
//                               text-[#ee1c25]
//                               italic
//                               text-[clamp(1rem,1.6vw,1.875rem)]
//                               leading-[1.15]
//                               tracking-[-0.02em]
//                               break-words
//                             "
//                           >
//                             <LexicalViewer value={item?.categoryTypeName} />
//                           </motion.div>

//                           <motion.p
//                             variants={fadeUp}
//                             className="
//                               text-[#484848]
//                               text-[clamp(0.75rem,0.95vw,1rem)]
//                               leading-relaxed
//                               font-normal
//                               break-words
//                               line-clamp-4
//                               xl:line-clamp-6
//                             "
//                           >
//                             {item?.typeDescription}
//                           </motion.p>
//                         </div>

//                         {/* Product Button */}

//                         {item?.link && (
//                           <Link
//                             href={item.link}
//                             target={item.linkType ? "_self" : "_blank"}
//                             rel={
//                               item.linkType ? undefined : "noopener noreferrer"
//                             }
//                             className="
//                               inline-flex
//                               w-full
//                               min-h-[36px]
//                               shrink-0
//                               items-center
//                               gap-2
//                               xl:gap-3
//                               text-[#ee1c25]
//                               text-xs
//                               xl:text-sm
//                               2xl:text-base
//                               font-bold
//                               leading-tight
//                               break-words
//                             "
//                           >
//                             <span className="min-w-0">{item.button}</span>

//                             <Image
//                               src="/images/long-arrow.svg"
//                               alt=""
//                               width={36}
//                               height={20}
//                               className="
//                                 h-auto
//                                 w-6
//                                 xl:w-8
//                                 2xl:w-9
//                                 shrink-0
//                               "
//                             />
//                           </Link>
//                         )}
//                       </div>

//                       {/* Overlay Product Image */}

//                       <motion.div
//                         variants={fadeUp}
//                         className="
//                           relative
//                           flex
//                           h-full
//                           min-h-0
//                           min-w-0
//                           items-center
//                           justify-center
//                         "
//                       >
//                         {item?.categoryImage?.url && (
//                           <Image
//                             src={item.categoryImage.url}
//                             alt={item.categoryImage.alt || "Eveready product"}
//                             fill
//                             sizes="20vw"
//                             className="
//                               object-conver
//                               object-center
//                             "
//                           />
//                         )}
//                       </motion.div>
//                     </div>
//                   </motion.div>

//                   {/* =========================
//                       FULL CARD PRODUCT LINK
//                   ========================= */}

//                   {item?.link && (
//                     <Link
//                       href={item.link}
//                       target={item.linkType ? "_self" : "_blank"}
//                       rel={item.linkType ? undefined : "noopener noreferrer"}
//                       className="
//                         absolute
//                         inset-0
//                         z-20
//                         block
//                         cursor-pointer
//                         focus-visible:outline-2
//                         focus-visible:outline-red-600
//                         focus-visible:outline-offset-[-2px]
//                       "
//                     >
//                       <span className="sr-only">
//                         {item.button || "Explore More"}
//                       </span>
//                     </Link>
//                   )}
//                 </motion.div>
//               </motion.div>
//             );
//           })}
//         </Slider>
//       </div>
//     </section>
//   );
// }

// Replacement for the existing ChooseWeapon function.
// Keep the imports and CustomNext / CustomPrev definitions in your current file.
// Uses Tailwind CSS v4 class names (wrap-break-word, aspect-4/5).
// Slick base and theme styles must already be loaded in the frontend.
// If Variants was imported solely for this function, remove that unused import.

export default function ChooseWeapon({ data }: any) {
  const reduceMotion = useReducedMotion();

  const products = Array.isArray(data?.productsType) ? data.productsType : [];

  const settings = {
    dots: false,
    arrows: products.length > 2,

    nextArrow: <CustomNext />,
    prevArrow: <CustomPrev />,

    infinite: false,
    speed: reduceMotion ? 0 : 500,

    slidesToShow: Math.min(2, products.length || 1),
    slidesToScroll: 1,

    accessibility: true,
    swipe: true,
    swipeToSlide: true,
    draggable: true,
    touchMove: true,

    adaptiveHeight: false,
    variableWidth: false,

    responsive: [
      {
        breakpoint: 767,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: products.length > 1,
          dots: products.length > 1,
          infinite: false,
          swipe: true,
          draggable: true,
          touchMove: true,
        },
      },
    ],
  };

  if (!products.length) {
    return null;
  }

  return (
    <section
      className="
        relative
        w-full
        min-w-0
        max-w-full
        bg-white
        box-border
        [-webkit-text-size-adjust:100%]
        [text-size-adjust:100%]
      "
    >
      {/* =====================================
          SECTION HEADING
      ===================================== */}

      <div
        className="
          mx-auto
          w-full
          max-w-480
          min-w-0
          px-4
          pt-8
          sm:px-6
          sm:pt-10
          md:px-8
          md:pt-12
          lg:px-10
          lg:pt-14
          xl:px-12
          xl:pt-16.5
        "
      >
        <motion.h1
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: reduceMotion ? 0 : 0.7,
            ease: "easeOut",
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          className="
            mx-auto
            w-full
            max-w-375
            text-center
            text-[#ee1c25]
            text-[clamp(1.375rem,3.2vw,3.375rem)]
            italic
            leading-[1.15]
            tracking-[-0.01em]
            whitespace-normal
            wrap-break-word
          "
        >
          {data?.categoryHeading}
        </motion.h1>
      </div>

      {/* =====================================
          RESPONSIVE PRODUCT CONTAINER
      ===================================== */}

      <div
        className={`
          relative
          mx-auto
          w-full
          min-w-0
          max-w-480
          px-3
          pb-5
          sm:px-5
          md:px-6
          lg:px-8
          xl:px-10

          ${products.length > 1 ? "pt-16" : "pt-6"}
          ${products.length > 2 ? "md:pt-20" : "md:pt-8 lg:pt-10"}

          [&_.slick-list]:min-w-0
          [&_.slick-list]:overflow-hidden
          [&_.slick-list]:touch-pan-y
          [&_.slick-track]:flex
          [&_.slick-slide]:h-auto
          [&_.slick-slide]:shrink-0
          [&_.slick-slide>div]:h-full
          [&_.slick-dots]:static
          [&_.slick-dots]:mt-3
          [&_.slick-dots]:mb-0
        `}
      >
        <Slider
          {...settings}
          className="
            relative
            w-full
            min-w-0
          "
        >
          {products.map((item: any, index: number) => {
            const desktopBg = item?.bgImage?.url
              ? item.bgImage
              : item?.mobileBgImage;

            const mobileBg = item?.mobileBgImage?.url
              ? item.mobileBgImage
              : item?.bgImage;

            return (
              <motion.div
                key={item?.id ?? index}
                initial={reduceMotion ? false : { opacity: 0, y: 25 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: reduceMotion ? 0 : 0.5,
                  ease: "easeOut",
                  delay: reduceMotion ? 0 : Math.min(index * 0.1, 0.3),
                }}
                viewport={{
                  once: true,
                  amount: 0.1,
                }}
                className="
                  h-full
                  w-full
                  min-w-0
                  px-0
                  md:px-2
                  lg:px-3
                "
              >
                {/* ===========================
                    RESPONSIVE PRODUCT CARD
                =========================== */}

                <motion.div
                  className="
                    group
                    relative
                    isolate
                    w-full
                    min-w-0
                    overflow-hidden
                    bg-[#742020]

                    aspect-4/5
                    md:aspect-16/10
                    xl:aspect-video

                    md:max-h-112.5
                    2xl:max-h-130
                  "
                >
                  {/* =========================
                      DESKTOP BACKGROUND
                  ========================= */}

                  {desktopBg?.url && (
                    <div
                      className="
                        absolute
                        inset-0
                        hidden
                        md:block
                      "
                    >
                      <Image
                        src={desktopBg.url}
                        alt={desktopBg.alt || "Eveready product"}
                        fill
                        sizes="(min-width: 1920px) 960px, 50vw"
                        className="
                          h-full
                          w-full
                          object-cover
                          object-center
                        "
                      />
                    </div>
                  )}

                  {/* =========================
                      MOBILE BACKGROUND
                  ========================= */}

                  {mobileBg?.url && (
                    <div
                      className="
                        absolute
                        inset-0
                        block
                        md:hidden
                      "
                    >
                      <Image
                        src={mobileBg.url}
                        alt={mobileBg.alt || "Eveready product"}
                        fill
                        sizes="100vw"
                        className="
                          h-full
                          w-full
                          object-cover
                          object-center
                        "
                      />
                    </div>
                  )}

                  {/* =========================
                      LOGO AND PRODUCT TITLE
                  ========================= */}

                  <div
                    className="
                      pointer-events-none
                      relative
                      z-10
                      flex
                      w-full
                      min-w-0
                      flex-col
                      items-start
                      gap-1.5
                      p-2.5
                      sm:gap-2
                      sm:p-4
                      lg:p-5
                      xl:p-7
                      2xl:p-8
                    "
                  >
                    {item?.logoImage?.url && (
                      <Image
                        src={item.logoImage.url}
                        alt={item.logoImage.alt || "Eveready Ultima"}
                        width={132}
                        height={72}
                        className="
                          block
                          h-auto
                          w-15
                          max-w-full
                          sm:w-21.25
                          md:w-22.5
                          lg:w-27.5
                          xl:w-33
                          object-contain
                        "
                      />
                    )}

                    <div
                      className="
                        w-full
                        min-w-0
                        max-w-[80%]
                        md:max-w-[70%]
                        lg:max-w-[65%]
                        text-white
                        italic
                        leading-tight
                        tracking-[-0.02em]
                        whitespace-normal
                        wrap-break-word

                        [&_h1]:m-0
                        [&_h1]:text-[clamp(1.5rem,3.5vw,2.2rem)]
                        [&_h1]:font-bold
                        [&_h1]:leading-[1.05]

                        [&_h2]:m-0
                        [&_h2]:text-[clamp(1.5rem,3.5vw,2.2rem)]
                        [&_h2]:font-bold
                        [&_h2]:leading-[1.05]

                        [&_p]:m-0
                        [&_p]:text-[clamp(0.75rem,1.5vw,1.2rem)]
                        [&_p]:font-normal
                        [&_p]:leading-[1.1]
                      "
                    >
                      <LexicalViewer value={item?.categoryTypeName} />
                    </div>
                  </div>

                  {/* =========================
                      DESKTOP HOVER OVERLAY
                  ========================= */}

                  <motion.div
                    className="
                      invisible
                      absolute
                      inset-0
                      z-30
                      hidden
                      opacity-0
                      translate-y-2
                      transition-[opacity,translate]
                      duration-300
                      motion-reduce:transition-none
                      p-3
                      lg:p-4
                      xl:p-5
                      2xl:p-6

                      lg:[@media(hover:hover)_and_(pointer:fine)]:block

                      pointer-events-none
                      group-hover:visible
                      group-hover:opacity-100
                      group-hover:translate-y-0
                      group-hover:pointer-events-auto
                      group-focus-within:visible
                      group-focus-within:opacity-100
                      group-focus-within:translate-y-0
                      group-focus-within:pointer-events-auto
                    "
                  >
                    <div
                      className="
                        grid
                        h-full
                        w-full
                        min-w-0
                        grid-cols-[minmax(0,3fr)_minmax(0,2fr)]
                        grid-rows-[minmax(0,1fr)]
                        items-stretch
                        overflow-hidden
                        gap-3
                        xl:gap-4
                        2xl:gap-6

                        bg-white/90
                        backdrop-blur-md

                        p-3
                        lg:p-4
                        xl:p-5
                        2xl:p-6
                      "
                    >
                      {/* Overlay Content: compact stack, no inner scrollbar */}

                      <div
                        className="
                          flex
                          h-full
                          min-h-0
                          min-w-0
                          flex-col
                          items-start
                          justify-start
                          gap-1.5
                          overflow-hidden
                        "
                      >
                        <motion.div
                          className="
                            w-full
                            min-w-0
                            shrink-0
                            h-auto!
                            min-h-0!
                            m-0!
                            p-0!
                            text-[#ee1c25]
                            italic
                            text-[clamp(1rem,1.6vw,1.875rem)]
                            leading-[1.1]
                            tracking-[-0.02em]
                            wrap-break-word

                            [&_div]:m-0!
                            [&_div]:p-0!
                            [&_div]:h-auto!
                            [&_div]:min-h-0!
                            [&_div]:gap-0!
                            [&_div]:space-y-0!
                            [&_div]:justify-start!

                            [&_h1]:m-0!
                            [&_h1]:p-0!
                            [&_h1]:font-bold
                            [&_h1]:text-[clamp(1rem,1.6vw,1.875rem)]
                            [&_h1]:leading-[1.1]!

                            [&_h2]:m-0!
                            [&_h2]:p-0!
                            [&_h2]:font-bold
                            [&_h2]:text-[clamp(1rem,1.6vw,1.875rem)]
                            [&_h2]:leading-[1.1]!

                            [&_p]:m-0!
                            [&_p]:p-0!
                            [&_p]:h-auto!
                            [&_p]:min-h-0!
                            [&_p]:text-[0.8em]
                            [&_p]:font-normal
                            [&_p]:leading-[1.15]!
                            [&_p:empty]:hidden
                            [&_p:has(>br:only-child)]:hidden
                          "
                        >
                          <LexicalViewer value={item?.categoryTypeName} />
                        </motion.div>

                        <motion.p
                          className="
                            w-full
                            min-w-0
                            min-h-0!
                            h-auto!
                            shrink
                            m-0!
                            p-0!
                            overflow-hidden
                            text-[#484848]
                            text-[clamp(0.75rem,0.95vw,1rem)]
                            leading-[1.35]!
                            font-normal
                            wrap-break-word
                            line-clamp-4
                            xl:line-clamp-6
                          "
                        >
                          {item?.typeDescription}
                        </motion.p>

                        {/* Product Button */}

                        {item?.link && (
                          <Link
                            href={item.link}
                            target={item.linkType ? "_self" : "_blank"}
                            rel={
                              item.linkType ? undefined : "noopener noreferrer"
                            }
                            className="
                              inline-flex
                              w-full
                              min-h-8
                              shrink-0
                              items-center
                              gap-2
                              xl:gap-3
                              text-[#ee1c25]
                              text-xs
                              xl:text-sm
                              2xl:text-base
                              font-bold
                              leading-tight
                              wrap-break-word
                            "
                          >
                            <span className="min-w-0">{item.button}</span>

                            <Image
                              src="/images/long-arrow.svg"
                              alt=""
                              width={36}
                              height={20}
                              className="
                                h-auto
                                w-6
                                xl:w-8
                                2xl:w-9
                                shrink-0
                              "
                            />
                          </Link>
                        )}
                      </div>

                      {/* Overlay Product Image */}

                      <motion.div
                        className="
                          relative
                          flex
                          h-full
                          min-h-0
                          min-w-0
                          items-center
                          justify-center
                        "
                      >
                        {item?.categoryImage?.url && (
                          <Image
                            src={item.categoryImage.url}
                            alt={item.categoryImage.alt || "Eveready product"}
                            fill
                            sizes="20vw"
                            className="
                              object-contain
                              object-center
                            "
                          />
                        )}
                      </motion.div>
                    </div>
                  </motion.div>

                  {/* =========================
                      FULL CARD PRODUCT LINK
                  ========================= */}

                  {item?.link && (
                    <Link
                      href={item.link}
                      target={item.linkType ? "_self" : "_blank"}
                      rel={item.linkType ? undefined : "noopener noreferrer"}
                      className="
                        absolute
                        inset-0
                        z-20
                        block
                        cursor-pointer
                        focus-visible:outline-2
                        focus-visible:outline-red-600
                        focus-visible:-outline-offset-2
                      "
                    >
                      <span className="sr-only">
                        {item.button || "Explore More"}
                      </span>
                    </Link>
                  )}
                </motion.div>
              </motion.div>
            );
          })}
        </Slider>
      </div>
    </section>
  );
}

