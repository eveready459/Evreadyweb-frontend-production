"use client";
import Slider from "react-slick";
import Image from "next/image";

const CustomPrev = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-27 right-2 border border-[#818181] flex items-center justify-center text-white cursor-pointer"
    >
        <Image
            src={"/images/next_icon.svg"}
            alt="next_icon"
            width={8}
            height={8}
            priority
        />
    </button>
);

const CustomNext = ({ onClick }: any) => (
    <button
        onClick={onClick}
        className="w-[49px] h-[49px] absolute -top-27 right-[57px] border border-[#818181] flex items-center justify-center text-white cursor-pointer"
    >
        <Image
            src={"/images/prev_icon.svg"}
            alt="prev_icon"
            width={8}
            height={8}
            priority
        />
    </button>
);

type Content = {
    blog: any
}
export default function BlogSection({ blog }: Content) {
    const { title1, title2, featuredBlogs } = blog
    const settings = {
        dots: false,
        arrows: true,
        infinite: true,
        speed: 500,
        slidesToShow: 2.5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        nextArrow: <CustomNext />,
        prevArrow: <CustomPrev />,
        responsive: [
            {
                breakpoint: 768, // for mobile
                settings: {
                    slidesToShow: 1.2,
                },
            },
        ],
    };

    return (
        <section className="bg-[#f0f0f0] py-18 px-4 relative overflow-hidden">
            <div className="ml-[110px] relative z-10">
                <h2 className="text-[#676767] text-[38px] italic leading-[89%] tracking-[-3%] font-normal uppercase">{title1}</h2>
                <h2 className="text-[#EE1C25] text-[70px] font-normal italic leading-[77%] tracking-[-3%] mt-3 mb-15 uppercase">
                    {title2}
                </h2>

                <Slider {...settings}>
                    {featuredBlogs.map((item:any, index:number) => (
                        <div key={index} className="px-3">
                            <div className="bg-white shadow-md overflow-hidden">
                                <div className="p-5 text-center">
                                    <h3
                                        className="text-[26px] h-[55px] italic text-[#383838] leading-[105%] tracking-[-1px] uppercase mb-2"
                                        dangerouslySetInnerHTML={{ __html: item?.blogPost?.title }}
                                    />
                                    <p className="text-[14px] text-[#010101] ">{item?.blogPost?.description}</p>
                                </div>
                                <div className="h-[200px] relative">
                                    <Image
                                        src={item?.blogPost?.mediafile?.url}
                                        alt="Slide"
                                        fill
                                        className="object-cover"
                                        priority
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
            <div className="w-full h-[278px] bg-black absolute left-0 bottom-0"></div>
        </section>
    );
}
