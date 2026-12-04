'use client';
import React from "react";
import Slider from "react-slick";
import Image from "next/image";
import { motion } from 'framer-motion';
import Link from "next/link";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const CustomPrev = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute top-[-82px] max-lg:top-[-70px] max-md:top-full right-[57px] border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[43%] max-md:translate-x-[-50%]"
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
        className="w-[49px] h-[49px] absolute top-[-82px] max-lg:top-[-70px] max-md:top-full right-2 border border-[#818181] flex items-center justify-center text-white cursor-pointer max-md:left-[57%] max-md:translate-x-[-50%]"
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

const NewProductsSection = ({ newLaunches }: any) => {                
    const { title, products } = newLaunches;
    const length = products.length;
    const settings = {
        dots: false,
        arrows: true,
        infinite: length > 4 ? true : false,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: false,
        autoplaySpeed: 4000,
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
                    slidesToShow: 3,
                    infinite: length > 3 ? true : false,
                    arrows: false,
                    centerMode: true,
                    centerPadding: '50px',
                },
            },
            {
                breakpoint: 575,
                settings: {
                    slidesToShow: 2,
                    infinite: length > 2 ? true : false,
                    arrows: false,
                    autoplay: true,
                    centerMode: true,
                    centerPadding: '20px',
                },
            },
        ],
    };
    return (
        <div className="pb-10 pt-0 px-[114px] max-xl:px-[30px] max-md:px-0 bg-white product-slider max-md:pb-0">
            <div className="w-full">
                <motion.h2
                    initial={{ opacity: 0, x: -100 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
                    viewport={{ once: false, amount: 0.3 }}
                    className="max-w-[88%] w-full max-md:px-[15px] text-[50px] max-xl:text-[36px] max-md:text-[34px] font-normal italic leading-[105%] tracking-[-1%] text-[#EE1C25] uppercase mb-8 max-md:max-w-full"
                >
                    {title}
                </motion.h2>
                {products.length === 0 ? (
                    <p>Loading...</p>
                ) : (
                    products.length > 0 &&
                    <Slider key={products.length} {...settings}>
                        {products.map((item: any, index: number) => (
                            <div key={index} className="p-2 max-md:p-1">
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 40 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, ease: "easeOut", delay: index > 3 ? 0 : index * 0.3, }}
                                    viewport={{ once: true, amount: 0.1 }}
                                >
                                    <div className="max-md:h-[230px] max-2xl:h-[370px] h-[384px] flex flex-col justify-between overflow-hidden relative group transition-all duration-300">
                                        <div className="pt-5 px-4">
                                            <h3 className="text-[22px] font-bold text-[#EE1C25] leading-[105%] tracking-[-4%] max-2xl:text-[18px] max-md:text-[14px] max-md:min-h-[30px]">{item?.title}</h3>
                                            <p className="mt-2 font-medium text-[16px] text-black leading-[36px] tracking-[0] xl:leading-5.5 max-2xl:text-[12px] max-2xl:leading-4 max-md:leading-[1.2] max-md:hidden">{item?.description}</p>
                                        </div>
                                        <div className="pt-0">
                                            <div className="flex justify-center px-4 transform transition-transform duration-300 group-hover:scale-120 max-md:p-2">
                                                {item?.mediafile?.url &&

                                                    < Image
                                                        src={item?.mediafile?.url}
                                                        alt={item?.mediafile?.alt}
                                                        width={195}
                                                        height={155}
                                                        className="object-contain relative z-10 transition-transform duration-300 group-hover:scale-110 max-md:h-[120px] max-md:w-auto"
                                                        priority
                                                    />
                                                }
                                            </div>
                                            <div className="px-0 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 ease-in-out max-lg:opacity-100 max-lg:translate-y-0">
                                                <Link href={item?.url} target={"_self"} className="bg-[#EE1C25] w-full flex items-center gap-4 justify-center relative z-10 text-white text-base px-6 py-3 cursor-pointer font-semibold text-[14px] max-md:!text-[12px] max-md:gap-2 max-md:!px-[10px] max-md:!py-[7px]">
                                                    Explore More
                                                    <Image
                                                        src={"/images/move-right-white.svg"}
                                                        alt="move-right-white"
                                                        priority
                                                        width={25}
                                                        height={10}
                                                        className="max-md:w-[15px]"
                                                    />
                                                </Link>
                                            </div>
                                        </div>
                                        <span className="absolute top-0 -z-10 w-full h-full">
                                            <Image
                                                src={"/images/product_bg.jpg"}
                                                alt="product_background"
                                                priority
                                                fill
                                                quality={100}
                                                className="w-full h-full object-cover transition-transform duration-300"
                                            />
                                        </span>
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </Slider>
                )}
            </div>
        </div>
    );
};
export default NewProductsSection;
