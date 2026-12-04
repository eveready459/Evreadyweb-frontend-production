import Slider from 'react-slick';
import { useState, useRef } from 'react';
import Image from 'next/image';

const CustomNext = ({ onClick, disabled }: { onClick?: () => void; disabled: boolean }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-[49px] h-[49px] absolute top-9 -right-8 flex items-center justify-center z-10 max-lg:top-6
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
  >
    <Image src="/images/arrow_right.svg" alt="Next" width={8} height={8} />
  </button>
);

const CustomPrev = ({ onClick, disabled }: { onClick?: () => void; disabled: boolean }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={`w-[49px] h-[49px] absolute top-9 -left-8 flex items-center justify-center z-10 max-lg:top-6
      ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
  >
    <Image src="/images/arrow_left.svg" alt="Prev" width={8} height={8} />
  </button>
);

export default function GalleryPopup({
  show,
  onClose,
  media,
  activeIndex,
  setActiveIndex,
}: any) {
  if (!show) return null;
  const sliderRef = useRef<any>(null); // <-- Add this
  
  const sortedMediaItems = media.sort((a:any, b:any) => {
    const aIsVideo = a.mediaFile.mimeType.startsWith("video/");
    const bIsVideo = b.mediaFile.mimeType.startsWith("video/");
    if (aIsVideo === bIsVideo) return 0;
    return aIsVideo ? -1 : 1;
  });  

const [currentSlide, setCurrentSlide] = useState(0);
  const slidesToShow = media.length >= 4 ? 4 : media.length;

  const settings = {
    dots: false,
    infinite: false,
    speed: 2000,
    slidesToShow: media.length >= 4 ? 4 : media.length,
    slidesToScroll: 1,
    autoplay: false,
    autoplaySpeed: 3000,
    arrows: true,
    beforeChange: (_: number, next: number) => {
    setCurrentSlide(next);
    setActiveIndex(next);
  },
    nextArrow: (
      <CustomNext
        disabled={currentSlide >= media.length - slidesToShow}
      />
    ),
    prevArrow: (
      <CustomPrev
        disabled={currentSlide === 0}
      />
    ),
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 4,
        },
      },
      {
        breakpoint: 767,
        settings: {
          autoplay: false,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 3,
        },
      },
    ],
  };

  return (
    <div className="fixed inset-0 bg-[#0000008a] z-50 flex items-center justify-center">

      <div className="bg-white border-4 border-[#EE1C25] p-6 max-w-3xl w-full relative">
        <button onClick={onClose} className="absolute top-0 right-0 bg-[#EE1C25] text-white w-10 h-10 flex items-center justify-center cursor-pointer"><span className='transition-transform duration-500 rotate-0 hover:-rotate-180'>✕</span></button>
        {/* Main Display */}
        <div className="mb-6">
          {sortedMediaItems[activeIndex].mediaFile?.mimeType.split("/")[0] === 'image' ? (
            <Image priority
              src={sortedMediaItems[activeIndex].mediaFile?.url}
              alt={sortedMediaItems[activeIndex].mediaFile?.alt}
              className="w-full h-[380px] object-cover"
              width={380}
              height={380}
            />
          ) : (
            <iframe
              src={sortedMediaItems[activeIndex].mediaFile?.url}
              title="Video"
              allowFullScreen
              className="w-full h-[380px]"
            />
          )}
        </div>

        {/* Thumbnails Slider */}
        <Slider ref={sliderRef} {...settings}>
          {sortedMediaItems.map((item: any, index: number) => (
            <div key={index} className="px-2 max-md:px-1">
              <Image priority
                width={160}
                height={120}
                src={item?.thumbnail?.url}
                alt={item?.thumbnail?.alt}
                onClick={() => {
                  setActiveIndex(index);
                  sliderRef.current?.slickGoTo(index); // optional: sync slider with click
                }}
                className={`w-full h-[120px] object-cover cursor-pointer border-4 max-md:h-[90px] transition-all duration-300 hover:border-red-600 ${activeIndex === index ? 'border-red-600' : 'border-transparent'
                  }`}
              />
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
}
