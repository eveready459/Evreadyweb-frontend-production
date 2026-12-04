"use client";
import Image from "next/image";
import Link from "next/link";
import ArchieveBlog from "./ArchiveBlog";

interface BlogSidebarProps {
  popularTitle: string;
  recentTitle: string;
  categories: string[];
  recentBlogs: {
    id: number | string;
    image: string;
    title: string;
    date: string;
    link: string;
  }[];
}

export default function BlogSidebar({
  popularTitle,
  recentTitle,
  categories,
  recentBlogs,
}: BlogSidebarProps) {
  return (
    <div className="flex flex-col gap-8 pt-4">
      {/* Popular Categories */}
      <div>
        <div className="px-4 py-7 max-md:py-4 max-md:px-2 border border-[#D7D7D7] border-b-0">
          <h2 className="text-[#EE1C25] font-inter font-normal text-[30px] leading-[100%] tracking-[-0.03em] uppercase mb-4 max-2xl:text-[28px] max-xl:text-[26px] max-lg:text-[22px]">
            {popularTitle}
          </h2>

          <div className="flex flex-wrap gap-2 mt-6">
            {categories.map((cat, index) => (
              <button
                key={index}
                className="border border-[#D7D7D7] rounded-full px-3 py-1 text-[14px] font-normal hover:bg-gray-100 hover:text-black transition-colors duration-300 max-md:px-2 max-md:text-[13px] max-sm:px-2 max-sm:text-[12px] max-lg:px-2 max-lg:text-[11px]"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Recent Blogs */}
        <div className="bg-[#EAEAEA]">
          <div className="px-4 py-7 max-md:py-4 max-md:px-2">
            <h2 className="pb-3 text-[#EE1C25] font-inter font-normal text-[30px] leading-[100%] tracking-[-0.03em] uppercase mb-4 max-2xl:text-[28px] max-xl:text-[26px] max-lg:text-[22px]">
              {recentTitle}
            </h2>

            <div
              className={`flex flex-col gap-2 max-h-[535px] custom_srollbar overflow-auto ${recentBlogs.length > 4
                ? "max-h-[520px] max-xl:max-h-[380px] overflow-y-auto pr-2"
                : ""
                }`}
            >
              {recentBlogs.map((blog) => (
                <div
                  key={blog.id}
                  className="flex gap-3 items-start border-t border-b border-[#D9D9D9] max-xl:flex-col max-lg:flex-row transition-all duration-500 hover:bg-[#d9d9d9]"
                >
                  <div className="relative w-[167px] h-[125px] flex-shrink-0 max-xl:w-full max-lg:w-[25%] max-sm:w-[30%] max-xl:h-[180px] max-lg:h-[130px] max-sm:h-[110px]">
                    <Image src={blog.image} alt={blog.title} fill className="object-cover" />
                  </div>

                  <div className="flex flex-col p-2">
                    <span className="font-inter font-light italic text-[13px] leading-[100%] tracking-[-0.03em] capitalize text-gray-500 max-xl:text-[12px]">
                      {/* {blog.date} */}
                      {
                        new Date(blog?.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })
                      }
                    </span>

                    <h3 className="font-inter pt-3 font-light text-[18px] leading-[122%] tracking-[-0.03em] capitalize max-xl:text-[16px] max-sm:text-[14px] line-clamp-2">
                      {blog.title}
                    </h3>

                    <Link
                      href={blog.link}
                      className="mt-4 inline-flex group items-center gap-1 text-[#EE1C25] text-[16px] font-bold max-xl:text-[14px] max-sm:text-[13px]"
                    >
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
      </div>

      {/* Archive Blogs with AI-powered fetching */}
      <ArchieveBlog archiveTitle="Archive Blog" slug="what-is-facade-lighting" />
    </div>
  );
}
