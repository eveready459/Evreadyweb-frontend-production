'use client'
import Breadcrumbs from '@/components/common/Breadcrumbs'
import Image from 'next/image'
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';


export default function BannerSection({ bannerDetails }: any) {    
    const settings = {
        dots: true,
        arrows: false,
        infinite: true,
        autoplay: true,
        autoplaySpeed: 5000,
        speed: 1000,
        fade: false,
    };

    return (
        <section className="relative w-full appliances_slider">
            <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
                <Breadcrumbs />
            </div>
            <Slider {...settings} className='lighting_banner '>
                {bannerDetails?.map((slide: { desktop: { url: string, alt: string }, mobile: { url: string, alt: string } }, index: number) => (
                    <div className="text-[#C2C2C2] w-full relative z-10" key={index}>
                        <div className="relative w-full">
                            {slide?.desktop?.url &&
                                <Image
                                    src={slide?.desktop?.url}
                                    alt={slide?.desktop?.alt}
                                    priority
                                    width={1600}
                                    height={400}
                                    className="w-full h-auto object-cover max-md:!hidden block"
                                    quality={100}
                                />
                            }
                            {slide?.mobile?.url &&
                                <Image
                                    src={slide?.mobile?.url}
                                    alt={slide?.mobile?.alt}
                                    priority
                                    width={1600}
                                    height={400}
                                    className="w-full h-auto object-cover max-md:!block !hidden"
                                    quality={100}
                                />
                            }
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    )
}
