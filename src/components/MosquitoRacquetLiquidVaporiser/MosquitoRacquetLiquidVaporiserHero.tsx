// // Single Banner Image Code 

// import Image from "next/image";
// import Breadcrumbs from "../common/Breadcrumbs";

// const MosquitoRacquetLiquidVaporiserHero = ({ data }: any) => {
//   return (
//     <div className="relative w-full">
//       {/* Breadcrumbs */}
//       <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
//         {/* <Link href="/" className="underline">
//           Home
//         </Link>{" "}
//         &gt;
//         <Link href="/" className="underline">
//           Products
//         </Link>{" "}
//         &gt;
//         <span>Mosquito Racquet</span> */}
//         <Breadcrumbs />
//       </div>
//       <div className="relative w-full bg-black mosquito_banner_h">
//         {
//           data?.desktop?.url &&
//           <Image
//             src={data?.desktop?.url}
//             alt={data?.desktop?.alt}
//             fill
//             className="object-cover max-md:hidden"
//             quality={100}
//           />
//         }
//         {
//           data?.mobile?.url &&
//           <Image
//             src={data?.mobile?.url}
//             alt={data?.mobile?.url}
//             fill
//             className="object-cover max-md:block hidden"
//             quality={100}
//           />
//         }
//       </div>
//     </div>
//   );
// };

// export default MosquitoRacquetLiquidVaporiserHero;


// Multiple Banner Images Code

// "use client";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Image from "next/image";
// import Breadcrumbs from "../common/Breadcrumbs";

// const MosquitoRacquetLiquidVaporiserHero = ({ data }: any) => {
//   const settings = {
//     dots: true,
//     infinite: true,
//     autoplay: true,
//     autoplaySpeed: 4000,
//     slidesToShow: 1,
//     slidesToScroll: 1,
//     arrows: false,
//   };
//   return (
//     <div className="relative w-full appliances_slider">
//       <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
//         <Breadcrumbs />
//       </div>
//       <Slider {...settings} className="relative lighting_banner">
//         {data.map((slide: any) => (
//           <div key={slide.id}>
//             <div className="relative w-full bg-black mobile_acc_h">
//               {/* Background Image */}
//               {
//                 slide?.bg?.url &&
//                 <Image
//                   src={slide?.bg?.url}
//                   alt={slide?.bg?.alt}
//                   fill
//                   className="object-cover max-md:!hidden"
//                   quality={100}
//                 />
//               }
//               {
//                 slide?.mobileBg?.url &&
//                 <Image
//                   src={slide.mobileBg?.url}
//                   alt={slide?.mobileBg?.alt}
//                   fill
//                   className="object-cover max-md:!block !hidden"
//                   quality={100}
//                 />
//               }
//             </div>
//           </div>
//         ))}
//       </Slider>
//     </div>
//   );
// };

// export default MosquitoRacquetLiquidVaporiserHero;



import Image from "next/image";
import Breadcrumbs from "../common/Breadcrumbs";

const MosquitoRacquetLiquidVaporiserHero = ({
  data,
}: any) => {
  const desktopImage = data?.desktop;
  const mobileImage = data?.mobile;

  // Fallback if one image is missing from CMS
  const desktopBanner = desktopImage?.url
    ? desktopImage
    : mobileImage;

  const mobileBanner = mobileImage?.url
    ? mobileImage
    : desktopImage;

  if (!desktopBanner?.url && !mobileBanner?.url) {
    return null;
  }

  return (
    <section
      className="
        relative
        isolate
        w-full
        min-w-0
        max-w-full
        bg-black
        [-webkit-text-size-adjust:100%]
      "
    >
      {/* Breadcrumbs */}
      <div
        className="
          absolute
          inset-x-0
          top-0
          z-20
          flex
          flex-wrap
          items-center
          gap-1
          px-4
          py-2
          sm:px-6
          sm:py-3
          md:px-8
          lg:px-10
          xl:px-12
          2xl:px-16
          text-[10px]
          sm:text-[11px]
          md:text-xs
          font-light
          italic
          text-white
          leading-relaxed
          break-words
        "
      >
        <Breadcrumbs />
      </div>

      {/* Responsive Banner */}
      <div
        className="
          relative
          block
          w-full
          min-w-0
          max-w-full
          h-auto
          bg-black
        "
      >
        {/* Desktop and Tablet Banner */}
        {desktopBanner?.url && (
          <Image
            src={desktopBanner.url}
            alt={
              desktopBanner.alt ||
              "Eveready Mosquito Protection"
            }
            width={desktopBanner.width || 1920}
            height={desktopBanner.height || 800}
            sizes="100vw"
            priority
            className="
              hidden
              md:block
              w-full
              max-w-full
              h-auto
              object-contain
              object-center
              align-middle
            "
          />
        )}

        {/* Mobile Banner */}
        {mobileBanner?.url && (
          <Image
            src={mobileBanner.url}
            alt={
              mobileBanner.alt ||
              "Eveready Mosquito Protection"
            }
            width={mobileBanner.width || 750}
            height={mobileBanner.height || 1000}
            sizes="100vw"
            loading="eager"
            className="
              block
              md:hidden
              w-full
              max-w-full
              h-auto
              object-contain
              object-center
              align-middle
            "
          />
        )}
      </div>
    </section>
  );
};

export default MosquitoRacquetLiquidVaporiserHero;
