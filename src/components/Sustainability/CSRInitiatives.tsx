'use client';
import React, { useRef, useState, useEffect } from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

export default function CSRInitiatives({ data }: any) {
    const [activeIndex, setActiveIndex] = useState(0);
    const thumbSliderRef = useRef<Slider>(null);
    const mainSliderRef = useRef<Slider>(null);


    // ✅ Scroll active thumbnail to center when activeIndex changes (works for arrow + click)
    useEffect(() => {
        const track = thumbSliderRef.current?.innerSlider?.list;
        if (track) {
            const activeSlide = track.querySelectorAll('.slick-slide')[activeIndex] as HTMLElement;
            if (activeSlide) {
                const left =
                    activeSlide.offsetLeft -
                    track.clientWidth / 2 +
                    activeSlide.clientWidth / 2;
                track.scrollTo({ left, behavior: 'smooth' });
            }
        }
        // Reset main slider to index 0;
        mainSliderRef.current?.slickGoTo(0);

    }, [activeIndex]);

    const settings = {
        dots: false,
        arrows: false,
        infinite: true,
        slidesToShow: 4,
        slidesToScroll: 1,
        focusOnSelect: true,
        autoplay: false,
        afterChange: (current: number) => setActiveIndex(current),
        responsive: [
            {
                breakpoint: 1539,
                settings: {
                    slidesToShow: 4,
                    className: "mobile-gap-slider",
                },
            },
            {
                breakpoint: 1279,
                settings: {
                    slidesToShow: 4,
                    className: "mobile-gap-slider",
                },
            },
            {
                breakpoint: 1023,
                settings: {
                    slidesToShow: 4,
                    className: "mobile-gap-slider",
                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 3,
                    className: "mobile-gap-slider",
                },
            },
            {
                breakpoint: 639,
                settings: {
                    slidesToShow: 2,
                    className: "mobile-gap-slider",
                },
            },
            {
                breakpoint: 420,
                settings: {
                    slidesToShow: 1,
                    className: "mobile-gap-slider",
                },
            },
        ],
    };

    return (
        <section className="bg-white pt-5 pb-20 px-13 relative max-lg:pt-10 max-lg:px-[20px] overflow-hidden">
            <div className="w-full mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left: Large Image with arrows below */}
                <div className="flex flex-col items-center relative max-lg:order-2">
                    <div className="relative w-full h-[492px] max-xl:h-[436px] max-sm:h-[350px] overflow-hidden inner_gallery_slider">
                        <Slider
                            ref={mainSliderRef}
                            dots={true}
                            arrows={false}
                            infinite={true}
                            speed={700}
                            slidesToShow={1}
                            slidesToScroll={1}
                            autoplay={true}
                            autoplaySpeed={4000}
                            fade={false}

                        >
                            {data?.projects[activeIndex]?.projectImages?.map((img: { images: { url: string, alt: string } }, idx: number) => (
                                <div
                                    key={idx}
                                    className="relative w-full h-[492px] max-xl:h-[436px] max-sm:h-[350px]"
                                >
                                    {
                                        img?.images?.url &&
                                        <Image
                                            src={img?.images?.url}
                                            alt={img?.images?.alt}
                                            fill
                                            className="object-cover"
                                            quality={100}
                                        />
                                    }
                                </div>
                            ))}
                        </Slider>
                    </div>

                    {/* Slider Count + Progress Bar + Arrows */}
                    <div className="w-full mt-4 absolute left-0 -bottom-18 max-2xl:-bottom-15">
                        <div className="flex gap-2.5 items-center">
                            <div className="flex gap-2.5 items-center">
                                <div className="text-[#000] text-[32px] font-bold leading-[100%] tracking-[0] mb-2">
                                    {activeIndex + 1}
                                </div>
                                <div className="w-[130px] h-[2px] bg-[#808080] rounded-full overflow-hidden mb-4">
                                    <div
                                        className="h-full bg-[#ee1c25] transition-all duration-500"
                                        style={{
                                            width: `${((activeIndex + 1) / data?.projects?.length) * 100}%`,
                                        }}
                                    />
                                </div>
                            </div>
                            <div className="flex gap-0">
                                <button
                                    onClick={() =>
                                        setActiveIndex((prev) =>
                                            prev === 0 ? data?.projects.length - 1 : prev - 1
                                        )
                                    }
                                    className="w-[49px] h-[49px] border border-[#818181] flex items-center -mr-[1px] justify-center cursor-pointer"
                                >
                                    <Image
                                        src={'/images/arrow_left.svg'}
                                        alt="arrow_left"
                                        width={7}
                                        height={7}
                                    />
                                </button>
                                <button
                                    onClick={() =>
                                        setActiveIndex((prev) =>
                                            prev === data?.projects.length - 1 ? 0 : prev + 1
                                        )
                                    }
                                    className="w-[49px] h-[49px] border border-[#818181] flex items-center justify-center cursor-pointer"
                                >
                                    <Image
                                        src={'/images/arrow_right.svg'}
                                        alt="arrow_right"
                                        width={7}
                                        height={7}
                                    />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Content */}
                <div className="pr-20 max-lg:order-1 max-sm:pr-0">
                    <h2 className="text-[40px] font-extrabold leading-[100%] tracking-[-3%] italic uppercase mb-8 max-sm:text-center">
                        <span className="text-[#EE1C25] font-normal block">{data?.headingOne} </span>
                        <span className="font-extrabold text-black">{data?.headingTwo}</span>
                    </h2>
                    <h3 className="text-[26px] text-[#EE1C25] font-normal leading-[105%] tracking-[-3%] italic uppercase mb-3 max-sm:text-center">
                        {data?.projects[activeIndex].name}
                    </h3>
                    <p className="mt-2 mb-4 text-[#505050] text-[14px] font-bold leading-[105%] tracking-[-3%] max-sm:text-center">
                        {data?.projects[activeIndex].descHead}
                    </p>
                    <p className="mt-2 text-[#505050] text-[14px] font-normal leading-[150%] tracking-[-3%] max-sm:text-center">
                        {data?.projects[activeIndex].description}
                    </p>
                    <button
                        onClick={() => (window.location.href = `${data?.projects[activeIndex]?.url}`)}
                        className="mt-6 btn_red !py-3 !px-10 max-sm:mx-auto">
                        Know More
                    </button>
                </div>
            </div>

            {/* ✅ Thumbnails (auto scroll visible on arrow click) */}
            <div className="w-full max-w-[1100px] max-2xl:max-w-[900px] max-lg:max-w-full absolute right-0 bottom-0 max-xl:relative max-xl:mt-18 max-xl:w-full">
                <Slider ref={thumbSliderRef} {...settings}>
                    {data?.projects.map((item: { name: string, descHead: string, description: string, url: string, image: { alt: string, url: string }, projectImages: { alt: string, url: string }[] }, index: number) => (
                        <div key={index} onClick={() => setActiveIndex(index)}>
                            <div
                                className={`relative w-[255px] h-[157px] max-2xl:w-[210px] max-lg:w-full max-lg:h-[180px] max-md:w-full max-md:h-[180px] max-sm:w-full max-sm:h-[180px] overflow-hidden group 
                                ${activeIndex === index ? 'border-8 border-[#EE1C25]' : ''}`}
                            >
                                {
                                    item?.image?.url &&
                                    <Image
                                        src={item.image?.url}
                                        alt={item.image?.alt}
                                        fill
                                        className="object-cover cursor-pointer transform transition-transform duration-500 group-hover:scale-115 group-hover:origin-top-left"
                                        quality={100}
                                    />
                                }
                                <div className="absolute bottom-0 left-0 right-0 text-white text-base font-semibold pt-7 pb-3 px-4 bg-gradient-to-b from-transparent via-black/60 to-black">
                                    {item.name}
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </section>
    );
}
