"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";



export default function BlogCategorySection({ data, handlePageChange, isNextPage }: any) {
  const [visiblePosts, setVisiblePosts] = useState(data);
  return (
    <section className="w-full bg-white pb-10">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-lg:gap-6 max-md:gap-6 max-sm:gap-8 pt-5">
        {visiblePosts.map((post: any, id: number) => (
          <div key={id} className="flex flex-col w-full h-full">
            {/* Image */}
            <div className="relative w-full overflow-hidden">
              <Image
                src={post?.bannerImage?.url}
                alt={post?.bannerImage?.alt}
                width={470}
                height={350}
                className="w-full h-[270px] max-sm:h-[170px] max-lg:h-[230px] max-xl:h-[250px] object-top object-cover transform transition-transform duration-500 ease-in-out hover:scale-110"
              />
            </div>

            {/* Content block with flex-grow */}
            <div className="flex flex-col flex-grow mt-4">
              {/* Date + Category */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="italic text-[16px] max-lg:text-[15px] max-md:text-[14px] max-sm:text-[12px] font-light text-black">
                  {
                    new Date(post?.publishedDate).toLocaleDateString("en-US", {
                      month: "long",
                      day: "numeric",
                      year: "numeric",
                    })
                  }
                </span>

                <span className="bg-gray-400 text-black font-normal px-2 py-1 rounded-full text-xs max-sm:text-[10px]">
                  {post?.productCategory?.title}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-3 max-lg:mt-2 font-normal text-[20px] max-lg:text-[18px] max-md:text-[16px] max-sm:text-[14px] leading-[112%] tracking-[-0.03em] capitalize font-sans text-gray-900">
                {post?.title}
              </h3>

              {/* Explore link pinned to bottom */}
              <Link
                href={`/blogs/${post.slug}`}
                className="mt-auto pt-3 text-[#EE1C25] inline-flex items-center gap-1 text-[16px] max-lg:text-[15px] max-md:text-[14px] max-sm:text-[12px] font-bold group"
              >
                Explore More
                <Image
                  src="/images/blogimages/Arrow 1.png"
                  alt="arrow_long"
                  width={14}
                  height={14}
                  className="transition-transform duration-300 group-hover:translate-x-2 max-sm:w-[12px] max-sm:h-[12px]"
                  priority
                />
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Load more */}
      {
        isNextPage &&
        <div className="flex justify-center pt-10 max-md:pt-6">
          <button
            className="text-red-600 flex gap-2 items-center cursor-pointer font-semibold"
            onClick={handlePageChange}
          >
            <Image
              priority
              src="/images/load_right.svg"
              alt="load_right"
              width={30}
              height={10}
              className="max-sm:w-[20px] max-sm:h-[8px]"
            />
            Load More
            <Image
              priority
              src="/images/load_left.svg"
              alt="load_left"
              width={30}
              height={10}
              className="max-sm:w-[20px] max-sm:h-[8px]"
            />
          </button>
        </div>
      }
    </section>
  );
}
