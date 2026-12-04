'use client';
import React from 'react';
import Slider from 'react-slick';
import Image from 'next/image';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const CustomPrev = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-25 max-lg:-top-20 max-md:top-full right-[57px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[43%] max-md:translate-x-[-50%]"
    >
        <Image
            src={"/images/arrow_left.svg"}
            alt="arrow_left"
            width={6}
            height={6}
            priority
        />
    </button>
);

const CustomNext = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute top-[-100px] max-lg:-top-20 max-md:top-full right-2 border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[57%] max-md:translate-x-[-50%]"
    >
        <Image
            src={"/images/arrow_right.svg"}
            alt="arrow_right"
            width={6}
            height={6}
            priority
        />
    </button>
);


type content = {
    data: any
}
export default function NewLightingSection({ data }: content) {

    const length = data?.products.lenght;
    const settings = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        nextArrow: <CustomNext />,
        prevArrow: <CustomPrev />,
        responsive: [
            {
                breakpoint: 1199,
                settings: {
                    slidesToShow: 4,
                    infinite: length > 4 ? true : false,

                },
            },
            {
                breakpoint: 991,
                settings: {
                    slidesToShow: 3,
                    infinite: length > 3 ? true : false,

                },
            },
            {
                breakpoint: 767,
                settings: {
                    slidesToShow: 3.5,
                    infinite: length > 3.5 ? true : false,
                    arrows: false,
                },
            },
            {
                breakpoint: 575,
                settings: {
                    slidesToShow: 2.25,
                    infinite: length > 2.25 ? true : false,
                    arrows: false,
                    autoplay: true,
                },
            },
        ],
    };

    return (
        <section className="pb-10 pt-10 px-[114px] max-xl:px-[30px] max-md:px-0 bg-white product-slider max-md:pb-0 max-md:pt-5">
            <h2 className="max-w-[88%] w-full max-md:px-[15px] text-[50px] max-xl:text-[36px] max-md:text-[34px] font-normal italic leading-[105%] tracking-[-1%] text-[#EE1C25] uppercase mb-8 max-md:max-w-full">
                {data?.sectionTitle}
            </h2>

            <Slider {...settings}>
                {data?.products.map((item: any, index: number) => (
                    <div key={index} className="p-2 max-md:p-1">
                        <div className="max-md:h-[230px] max-2xl:h-[400px] h-[405px] flex flex-col justify-between overflow-hidden relative group transition-all duration-300">
                            <div className="pt-5 px-4">
                                <h3 className="text-[22px] font-bold text-[#EE1C25] leading-[105%] tracking-[-4%] max-2xl:text-[18px] max-md:text-[14px] max-md:min-h-[30px]">{item?.product?.title}</h3>
                                <p className="mt-2 font-medium text-[16px] text-black leading-[36px] tracking-[0] xl:leading-5.5 max-2xl:text-[12px] max-2xl:leading-4 max-md:leading-[1.2] max-md:hidden min-h-[88px]">{item?.product?.description}</p>
                            </div>
                            <div className="pt-0">
                                <div className="flex justify-center p-4 pt-6 max-lg:pt-4 transform transition-transform duration-500 group-hover:scale-120 max-md:p-2">
                                    {
                                        item?.product?.mediafile.url &&
                                        <Image
                                            src={`${item?.product?.mediafile?.url}`}
                                            alt={item?.product?.mediafile?.alt}
                                            width={195}
                                            height={155}
                                            className="object-contain relative z-10 transition-transform duration-300 group-hover:scale-110 max-md:h-[120px] max-md:w-auto"
                                        />
                                    }
                                </div>
                                <div className="px-0 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out max-lg:opacity-100 max-lg:translate-y-0">
                                    <a
                                        href={item?.product?.link}
                                        target={item?.product?.isInternal ? '_self' : '_blank'}
                                        className="bg-[#EE1C25] w-full flex items-center gap-4 justify-center relative z-10 text-white text-base px-6 py-3 cursor-pointer font-semibold text-[14px] max-md:!text-[12px] max-md:gap-2 max-md:!px-[10px] max-md:!py-[7px]"
                                    >
                                        Explore More <Image priority
                                            src={"/images/move-right-white.svg"}
                                            alt="move-right-white"
                                            width={25}
                                            height={10}
                                            className="max-md:w-[15px]"
                                        />
                                    </a>
                                </div>
                            </div>
                            <span className="absolute top-0 -z-10 w-full h-full">
                                <Image priority
                                    src={"/images/product_bg.jpg"}
                                    alt="product_background"
                                    className="w-full h-full object-cover transition-transform duration-300"
                                    fill
                                    quality={100}
                                />
                            </span>
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    );
}
