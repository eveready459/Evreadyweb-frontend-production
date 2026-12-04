"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState, useRef, useEffect } from "react";
import { getBlogByTitle } from "@/lib/api/api.service"; // Reuse your existing API function

interface ArchiveBlogProps {
  archiveTitle: string;
  slug?: string; // optional: to fetch related blogs if needed
}

interface BlogItem {
  id: string;
  image: string;
  title: string;
  date: string;
  link: string;
  year: string;
}

export default function ArchieveBlog({ archiveTitle, slug }: ArchiveBlogProps) {
  const [archiveBlogs, setArchiveBlogs] = useState<BlogItem[]>([]);
  const [years, setYears] = useState<string[]>([]);
  const [selectedYear, setSelectedYear] = useState<number>(0);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);


  // Fetch archive blogs from API
  useEffect(() => {
    async function fetchArchive() {
      try {
        // If slug is provided, get blog by title and extract publishedYears
        const res = slug ? await getBlogByTitle(slug) : null;

        if (res?.data?.publishedYears) {
          const blogs: BlogItem[] = res.data.publishedYears.flatMap((yearBlock: any) =>
            yearBlock.blogs.map((b: any) => ({
              id: b.slug,
              image: b.bannerImage?.url || "/images/blogimages/frame1.png",
              title: b.title,
              date: new Date(b.publishedDate).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              }),
              link: `/blogs/${b.slug}`,
              year: yearBlock.year,
            }))
          );

          const uniqueYears = Array.from(new Set(blogs.map((b) => b.year))).sort(
            (a, b) => Number(b) - Number(a)
          );

          setArchiveBlogs(blogs);
          setYears(uniqueYears);
        }
      } catch (error) {
        console.error("Failed to fetch archive blogs", error);
      }
    }

    fetchArchive();
  }, [slug]);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Filter blogs by selected year
  const filteredBlogs = archiveBlogs.filter((b) => b.year === years[selectedYear]);
  return (
    <div className="bg-white">
      <div className="px-4 py-2 max-md:px-2">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 py-4 max-lg:flex-col max-lg:items-start">
          <h2 className="
            text-[#EE1C25] font-normal uppercase
            text-[30px] leading-[100%] tracking-[-0.03em]
            whitespace-nowrap
            max-lg:whitespace-normal
            max-2xl:text-[28px]
            max-xl:text-[24px]
            max-lg:text-[22px]
            max-sm:text-[20px]
          ">
            {archiveTitle}
          </h2>

          {/* Dropdown */}
          <div ref={dropdownRef} className="relative w-[160px] max-xl:w-[100px] max-lg:w-full max-sm:w-full">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="
                w-full flex items-center justify-between
                border border-[#EE1C25] bg-white text-[#EE1C25] font-bold
                py-5 px-10 mb-0 text-[16px]
                max-xl:px-3 max-xl:py-2.5 max-xl:text-[14px]
                max-lg:px-3 max-lg:py-2 max-lg:text-[13px]
                max-sm:px-2.5 max-sm:py-1.5 max-sm:text-[12px]
              "
            >
              {years[selectedYear] || "Select Year"}
              <Image
                src="/images/blogimages/dropdown.png"
                alt="arrow"
                width={12}
                height={12}
                className={`transition-transform ${isOpen ? "rotate-180" : ""}`}
              />
            </button>

            {isOpen && (
              <div className="absolute z-20 w-full border border-[#EE1C25] border-t-0 bg-white shadow-lg">
                {years.map((year, index) => (
                  <div
                    key={index}
                    onClick={() => {
                      setSelectedYear(index);
                      setIsOpen(false);
                    }}
                    className="px-3 py-2 cursor-pointer hover:bg-red-50 text-[14px] max-sm:text-[12px]"
                  >
                    {year}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Archive Blog List */}
        <div className={`flex flex-col gap-2 max-h-[535px] custom_srollbar overflow-auto ${filteredBlogs.length > 4 ? "max-h-[520px] max-xl:max-h-[380px] overflow-y-auto pr-2" : ""}`}>
          {filteredBlogs.map((blog) => (
            <div
              key={blog.id}
              className="flex gap-3 items-start border-t border-b border-[#D9D9D9] max-xl:flex-col max-lg:flex-row transition-all duration-500 hover:bg-[#d9d9d9]"
            >
              <div className="relative w-[167px] h-[125px] flex-shrink-0 max-xl:w-full max-lg:w-[25%] max-sm:w-[30%] max-xl:h-[180px] max-lg:h-[130px] max-sm:h-[110px]">
                <Image src={blog.image} alt={blog.title} fill className="object-cover" />
              </div>

              <div className="flex flex-col p-2">
                <span className="font-inter font-light italic text-[13px] leading-[100%] tracking-[-0.03em] capitalize text-gray-500 max-xl:text-[12px]">
                  {blog.date}
                </span>

                <h3 className="font-inter pt-3 font-light text-[18px] leading-[122%] tracking-[-0.03em] capitalize max-xl:text-[16px] max-sm:text-[14px] line-clamp-2">
                  {blog.title}
                </h3>

                <Link href={blog.link} className="mt-4 inline-flex group items-center gap-1 text-[#EE1C25] text-[16px] font-bold max-xl:text-[14px] max-sm:text-[13px]">
                  Explore More
                  <Image
                    src="/images/blogimages/Arrow 1.png"
                    alt="arrow_long"
                    width={14}
                    height={14}
                    className="transition-transform duration-300 group-hover:translate-x-2 max-sm:w-[12px]"
                  />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
