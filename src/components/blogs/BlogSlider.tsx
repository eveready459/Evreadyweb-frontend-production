"use client";
import React, { useRef, useState, useEffect } from "react";
import Slider from "react-slick";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Link from "next/link";
import Breadcrumbs from "../common/Breadcrumbs";
import { getBlogsPage } from "@/lib/api/api.service";

interface BlogType {
  id: string;
  publishedDate: string;
  productCategory: { title: string };
  title: string;
  description: string;
  bannerImage: { url: string; alt: string };
  slug: string
}

interface BlogSliderProps {
  data: BlogType[];
}

interface SliderItem {
  id: string;
  mediafile: { url: string; alt: string };
  date: string;
  category: string;
  title: string;
  description: string;
  slug: string
}

const BlogSlider: React.FC<BlogSliderProps> = ({ data }) => {
  const sliderRef = useRef<Slider>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [contentHeight, setContentHeight] = useState<number | null>(null);
  const [sliderItems, setSliderItems] = useState<SliderItem[]>([]);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0); // 1 = next, -1 = prev

  useEffect(() => {
    if (data && data.length > 0) {
      const mapped = data?.map((blog: BlogType) => ({
        id: blog?.id,
        mediafile: {
          url: blog?.bannerImage?.url,
          alt: blog?.bannerImage?.alt,
        },
        date:
          new Date(blog?.publishedDate).toLocaleDateString("en-US", {
            month: "long",
            day: "numeric",
            year: "numeric",
          }),
        category: blog?.productCategory?.title,
        title: blog?.title,
        description: blog?.description,
        slug: blog?.slug
      }));
      setSliderItems(mapped);
    } else {
      const fetchBlogs = async () => {
        try {
          const query = new URLSearchParams();
          query.append("category", '');
          query.append("search", '');
          const res = await getBlogsPage();
          const blogs: BlogType[] = res.data.data;
          const mapped = blogs.map((blog) => ({
            id: blog.id,
            mediafile: {
              url: blog?.bannerImage.url,
              alt: blog?.bannerImage.alt,
            },
            date: new Date(blog?.publishedDate).toLocaleDateString("en-US", {
              month: "long",
              day: "numeric",
              year: "numeric",
            }),
            category: blog?.productCategory.title,
            title: blog?.title,
            description: blog?.description,
            slug: blog?.slug
          }));

          setSliderItems(mapped);
        } catch (error) {
          console.error("Failed to fetch blogs:", error);
        }
      };
      fetchBlogs();
    }
  }, [data]);

  useEffect(() => {
    if (contentRef.current) setContentHeight(contentRef.current.offsetHeight);

    const handleResize = () => {
      if (contentRef.current)
        setContentHeight(contentRef.current.offsetHeight);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [sliderItems]);

  if (!sliderItems || sliderItems.length === 0) return null;

  const totalSlides = sliderItems.length;

  const settings = {
    dots: false,
    arrows: false,
    infinite: totalSlides > 1,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    beforeChange: (_: number, next: number) => {
      setDirection(next > currentSlide ? 1 : -1);
      setCurrentSlide(next);
    },
  };

  const contentVariants = {
    enter: (dir: number) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir: number) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  const numberVariants = {
    enter: (dir: number) => ({ y: dir > 0 ? 20 : -20, opacity: 0 }),
    center: { y: 0, opacity: 1 },
    exit: (dir: number) => ({ y: dir > 0 ? -20 : 20, opacity: 0 }),
  };

  return (
    <div className="relative max-2xl:px-6 max-xl:px-4 max-lg:px-4 max-md:px-4 max-sm:px-2">
      <div className="my-4 py-3">
        <Breadcrumbs />
      </div>

      <div className="bg-white">
        <div className="flex flex-col md:flex-row relative">
          <div className="md:w-1/2 w-full">
            <Slider ref={sliderRef} {...settings}>
              {sliderItems.map((item) => (
                <div key={item.id}>
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                  >
                    <Image
                      src={item.mediafile.url}
                      alt={item.mediafile.alt}
                      width={738}
                      height={556}
                      className="object-cover w-full h-[570px] max-xl:h-[520px] max-lg:h-[500px] max-md:h-[450px] max-sm:h-[330px] object-top"
                      priority
                    />
                  </motion.div>
                </div>
              ))}
            </Slider>
          </div>

          <div className="md:w-1/2 w-full flex flex-col justify-between items-start p-8 max-xl:p-6 max-lg:p-5 max-md:p-4 max-sm:p-3 gap-6 relative overflow-hidden border border-[#A3A3A3] bg-[#F5F5F5] h-[570px] max-xl:h-[520px] max-lg:h-[500px] max-md:h-[350px] max-sm:h-[400px] max-md:mt-[-6px]">
            <div
              style={{ height: contentHeight ?? "auto" }}
              className="relative w-full pt-16 max-xl:pt-14 max-md:pt-12 max-sm:pt-10"
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  ref={contentRef}
                  key={currentSlide}
                  custom={direction}
                  variants={contentVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  className="absolute w-full"
                >
                  <div className="flex items-center gap-2 max-sm:flex-wrap max-sm:gap-2 text-sm text-gray-500 ">
                    <span className="italic text-[16px] max-xl:text-[15px] max-md:text-[14px] max-sm:text-[13px] font-light text-black">
                      {sliderItems[currentSlide].date}
                    </span>
                    <div className="flex gap-2">
                      <span className="italic text-[16px] max-xl:text-[15px] max-md:text-[14px] max-sm:text-[13px] font-light text-black">
                        Tags:
                      </span>
                      <span className="bg-gray-300 text-black px-3 max-xl:px-2 max-md:px-2 max-sm:px-1 py-1 rounded-full text-xs max-xl:text-[11px] max-md:text-[10px] max-sm:text-[9px]">
                        {sliderItems[currentSlide].category}
                      </span>
                    </div>

                  </div>

                  <h2 className="mt-6 max-w-[621px] font-inter font-light italic text-[36px] max-xl:text-[32px] max-lg:text-[30px] max-md:text-[28px] max-sm:text-[24px] leading-[100%] tracking-[-0.03em] capitalize">
                    {sliderItems[currentSlide].title}
                  </h2>

                  <p className="mt-4 max-w-[621px] font-inter font-light text-[16px] max-xl:text-[15px] max-md:text-[14px] max-sm:text-[13px] leading-[130%] tracking-[-0.03em] capitalize text-black line-clamp-3">
                    {sliderItems[currentSlide].description}
                  </p>

                  <Link
                    href={`/blogs/${sliderItems[currentSlide].slug}`}
                    className="mt-4 inline-flex items-center gap-1 text-[#EE1C25] text-[16px] max-xl:text-[15px] max-md:text-[14px] max-sm:text-[13px] font-bold group"
                  >
                    Explore More
                    <Image
                      src="/images/blogimages/Arrow 1.png"
                      alt="arrow_long"
                      width={14}
                      height={14}
                      className="transition-transform duration-300 group-hover:translate-x-2"
                    />
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Controls */}
            <div className="w-full ">
              <div className="flex gap-24 max-xl:gap-6 max-md:gap-12 items-center max-lg:justify-between">
                {/* Index + Progress */}
                <div className="flex gap-2.5 items-center max-md:justify-between">
                  <div className="relative w-10 h-10 max-xl:w-9 max-md:w-[30px] max-xl:h-9 max-md:h-[30px] overflow-hidden">
                    <AnimatePresence mode="wait" initial={false} custom={direction}>
                      <motion.div
                        key={currentSlide}
                        custom={direction}
                        variants={numberVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="absolute text-black text-[32px] max-xl:text-[28px] max-md:text-[24px] font-bold leading-[100%]"
                      >
                        {String(currentSlide + 1).padStart(2, "0")}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  <div className="w-[130px] max-xl:w-[110px] max-md:w-[100px] h-0.5 bg-[#808080] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#ee1c25] transition-all duration-500"
                      style={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Arrows */}
                <div className="flex ">
                  <button
                    onClick={() => {
                      setDirection(-1);
                      sliderRef.current?.slickPrev();
                    }}
                    className="w-[49px] max-xl:w-[45px] max-md:w-10 h-[49px] max-xl:h-[45px] max-md:h-10 border border-[#818181] flex items-center justify-center cursor-pointer"
                  >
                    <Image src="/images/arrow_left.svg" alt="arrow_left" width={7} height={7} />
                  </button>

                  <button
                    onClick={() => {
                      setDirection(1);
                      sliderRef.current?.slickNext();
                    }}
                    className="w-[49px] max-xl:w-[45px] max-md:w-10 h-[49px] max-xl:h-[45px] max-md:h-10 border border-[#818181] flex items-center justify-center cursor-pointer"
                  >
                    <Image src="/images/arrow_right.svg" alt="arrow_right" width={7} height={7} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogSlider;
