"use client"
import Image from "next/image";
import Breadcrumbs from "../common/Breadcrumbs";

const MosquitoRacquetLiquidVaporiserHero = ({ data }: any) => {
  return (
    <div className="relative w-full">
      {/* Breadcrumbs */}
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        {/* <Link href="/" className="underline">
          Home
        </Link>{" "}
        &gt;
        <Link href="/" className="underline">
          Products
        </Link>{" "}
        &gt;
        <span>Mosquito Racquet</span> */}
        <Breadcrumbs />
      </div>
      <div className="relative w-full bg-black mosquito_banner_h">
        {
          data?.desktop?.url &&
          <Image
            src={data?.desktop?.url}
            alt={data?.desktop?.alt}
            fill
            className="object-cover max-md:hidden"
            quality={100}
          />
        }
        {
          data?.mobile?.url &&
          <Image
            src={data?.mobile?.url}
            alt={data?.mobile?.url}
            fill
            className="object-cover max-md:block hidden"
            quality={100}
          />
        }
      </div>
    </div>
  );
};

export default MosquitoRacquetLiquidVaporiserHero;


// "use client";
// import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import Image from "next/image";
// import Breadcrumbs from "../common/Breadcrumbs";

// const MosquitoRacquetLiquidVaporiserHero = ({ data }: any) => {
//   console.log("myhero",data)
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
