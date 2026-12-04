'use client';
import React, { useState } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export default function Gallery({ data }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [videoUrl, setVideoUrl] = useState('');

  // Group items in chunks of 4 for each slide
  const chunkedItems = [];
  for (let i = 0; i < data?.points.length; i += 4) {
    chunkedItems.push(data?.points.slice(i, i + 4));
  }
  
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    appendDots: (dots: React.ReactNode) => (
      <div>
        <ul className="flex justify-center gap-1 mt-6">{dots}</ul>
      </div>
    ),
    customPaging: () => (
      <div className="w-3 h-3 rounded-full bg-white border-2 border-[#EE1C25]"></div>
    ),
  };

  return (
    <section className="w-full pt-24 pb-12 px-13 max-xl:pt-12 max-lg:px-[20px] max-lg:pt-10">
      <div className="w-full mx-auto px-0">
        <h2 className="text-center text-[56px] max-lg:text-[48px] max-sm:text-[38px] text-[#000] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-8">
          {data?.heading}
        </h2>

        <Slider {...settings}>
          {chunkedItems.map((group, slideIndex) => (
            <div key={slideIndex} className="px-2">
              <div className="grid grid-cols-3 max-sm:grid-cols-1 gap-4 h-[473px] max-lg:h-[320px] max-sm:h-[1100px]">
                {/* Left big image */}
                {group[0] && (
                  <div className="relative col-span-1">
                    {
                      group[0].thumbnail?.url &&
                      <Image
                        src={group[0].thumbnail?.url}
                        alt={`gallery-${slideIndex}-0`}
                        fill
                        className="object-cover"
                      />
                    }
                    {group[0].type === 'video' && (
                      <button
                        onClick={() => {
                          setVideoUrl(group[0].video?.url!);
                          setIsOpen(true);
                        }}
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      >
                        <Image
                          src="/images/gallery_video_icon.png"
                          alt=""
                          width={66}
                          height={66}
                          quality={100}
                          className="object-cover"
                        />
                      </button>
                    )}
                  </div>
                )}

                {/* Center two stacked images */}
                <div className="flex flex-col gap-4">
                  {group[1] && (
                    <div className="relative flex-1 h-[50%]">
                      <Image
                        src={group[1].thumbnail?.url}
                        alt={`gallery-${slideIndex}-1`}
                        fill
                        className="object-cover  max-sm:!h-[234px] !relative"
                      />
                      {group[1].type === 'video' && (
                        <button
                          onClick={() => {
                            setVideoUrl(group[1].video?.url!);
                            setIsOpen(true);
                          }}
                          className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        >
                          <Image
                            src="/images/gallery_video_icon.png"
                            alt=""
                            width={66}
                            height={66}
                            quality={100}
                            className="object-cover"
                          />
                        </button>
                      )}
                    </div>
                  )}
                  {group[2] && (
                    <div className="relative flex-1">
                      <Image
                        src={group[2].thumbnail?.url}
                        alt={`gallery-${slideIndex}-2`}
                        fill
                        className="object-cover"
                      />
                      {group[2].type === 'video' && (
                        <button
                          onClick={() => {
                            setVideoUrl(group[2].video?.url!);
                            setIsOpen(true);
                          }}
                          className="absolute inset-0 flex items-center justify-center cursor-pointer"
                        >
                          <Image
                            src="/images/gallery_video_icon.png"
                            alt=""
                            width={66}
                            height={66}
                            quality={100}
                            className="object-cover"
                          />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Right big image */}
                {group[3] && (
                  <div className="relative col-span-1">
                    <Image
                      src={group[3].thumbnail?.url}
                      alt={`gallery-${slideIndex}-3`}
                      fill
                      className="object-cover"
                    />
                    {group[3].type === 'video' && (
                      <button
                        onClick={() => {
                          setVideoUrl(group[3].video?.url!);
                          setIsOpen(true);
                        }}
                        className="absolute inset-0 flex items-center justify-center cursor-pointer"
                      >
                        <Image
                          src="/images/gallery_video_icon.png"
                          alt=""
                          width={66}
                          height={66}
                          quality={100}
                          className="object-cover"
                        />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </Slider>
      </div>

      {/* Popup for video */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative bg-white w-full max-w-[884px] p-8 z-50 border-4 border-[#EE1C25] aspect-video">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer"
            >
              <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">✕</span>
            </button>
            <iframe
              className="w-full h-full"
              src={videoUrl}
              title="Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}


// 'use client';
// import React, { useState } from 'react';
// import Image from 'next/image';

// export default function Gallery() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [videoUrl, setVideoUrl] = useState('');

//   const galleryItems = [
//     { type: 'video', thumbnail: '/images/gallery-01.jpg', video: 'https://www.youtube.com/embed/9_pFA_gF70c' },
//     { type: 'image', thumbnail: '/images/gallery-02.jpg' },
//     { type: 'image', thumbnail: '/images/gallery-03.jpg' },
//     { type: 'image', thumbnail: '/images/gallery-04.jpg' },
//     { type: 'image', thumbnail: '/images/gallery-01.jpg' },
//     { type: 'image', thumbnail: '/images/gallery-02.jpg' },
//     { type: 'image', thumbnail: '/images/gallery-03.jpg' },
//     { type: 'image', thumbnail: '/images/gallery-04.jpg' },
//   ];

//   // Just use the first 4 items (one section)
//   const group = galleryItems.slice(0, 4);

//   return (
//     <section className="w-full pt-24 pb-12 px-13 max-xl:pt-12 max-lg:px-[20px] max-lg:pt-10">
//       <div className="w-full mx-auto px-0">
//         <h2 className="text-center text-[56px] max-lg:text-[48px] max-sm:text-[38px] text-[#000] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-8">
//           Gallery
//         </h2>

//         <div className="px-2">
//           <div className="grid grid-cols-3 max-sm:grid-cols-1 gap-4 h-[473px] max-lg:h-[320px] max-sm:h-[800px]">
//             {/* Left big image */}
//             {group[0] && (
//               <div className="relative col-span-1">
//                 <Image
//                   src={group[0].thumbnail}
//                   alt={`gallery-0`}
//                   fill
//                   className="object-cover"
//                 />
//                 {group[0].type === 'video' && (
//                   <button
//                     onClick={() => {
//                       setVideoUrl(group[0].video!);
//                       setIsOpen(true);
//                     }}
//                     className="absolute inset-0 flex items-center justify-center cursor-pointer"
//                   >
//                     <Image
//                       src="/images/gallery_video_icon.png"
//                       alt=""
//                       width={66}
//                       height={66}
//                       quality={100}
//                       className="object-cover"
//                     />
//                   </button>
//                 )}
//               </div>
//             )}

//             {/* Center two stacked images */}
//             <div className="flex flex-col gap-4">
//               {group[1] && (
//                 <div className="relative flex-1">
//                   <Image
//                     src={group[1].thumbnail}
//                     alt={`gallery-1`}
//                     fill
//                     className="object-cover"
//                   />
//                   {group[1].type === 'video' && (
//                     <button
//                       onClick={() => {
//                         setVideoUrl(group[1].video!);
//                         setIsOpen(true);
//                       }}
//                       className="absolute inset-0 flex items-center justify-center cursor-pointer"
//                     >
//                       <Image
//                         src="/images/gallery_video_icon.png"
//                         alt=""
//                         width={66}
//                         height={66}
//                         quality={100}
//                         className="object-cover"
//                       />
//                     </button>
//                   )}
//                 </div>
//               )}
//               {group[2] && (
//                 <div className="relative flex-1">
//                   <Image
//                     src={group[2].thumbnail}
//                     alt={`gallery-2`}
//                     fill
//                     className="object-cover"
//                   />
//                   {group[2].type === 'video' && (
//                     <button
//                       onClick={() => {
//                         setVideoUrl(group[2].video!);
//                         setIsOpen(true);
//                       }}
//                       className="absolute inset-0 flex items-center justify-center cursor-pointer"
//                     >
//                       <Image
//                         src="/images/gallery_video_icon.png"
//                         alt=""
//                         width={66}
//                         height={66}
//                         quality={100}
//                         className="object-cover"
//                       />
//                     </button>
//                   )}
//                 </div>
//               )}
//             </div>

//             {/* Right big image */}
//             {group[3] && (
//               <div className="relative col-span-1">
//                 <Image
//                   src={group[3].thumbnail}
//                   alt={`gallery-3`}
//                   fill
//                   className="object-cover"
//                 />
//                 {group[3].type === 'video' && (
//                   <button
//                     onClick={() => {
//                       setVideoUrl(group[3].video!);
//                       setIsOpen(true);
//                     }}
//                     className="absolute inset-0 flex items-center justify-center cursor-pointer"
//                   >
//                     <Image
//                       src="/images/gallery_video_icon.png"
//                       alt=""
//                       width={66}
//                       height={66}
//                       quality={100}
//                       className="object-cover"
//                     />
//                   </button>
//                 )}
//               </div>
//             )}
//           </div>
//         </div>
//       </div>

//       {/* Popup for video */}
//       {isOpen && (
//         <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
//           <div className="relative bg-white w-full max-w-[884px] p-8 z-50 border-4 border-[#EE1C25] aspect-video">
//             <button
//               onClick={() => setIsOpen(false)}
//               className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer"
//             >
//               <span className="transition-transform duration-500 rotate-0 hover:-rotate-180">✕</span>
//             </button>
//             <iframe
//               className="w-full h-full"
//               src={videoUrl}
//               title="Video"
//               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//               allowFullScreen
//             ></iframe>
//           </div>
//         </div>
//       )}
//     </section>
//   );
// }
