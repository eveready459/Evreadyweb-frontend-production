"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import BlogCategorySection from "./BlogCategorySection";
import FilterButtonMenu from "../common/FliterButtonMenu";
import ErrorBoundary from "../common/ErrorBoundary";
import { getBlogsPageCategoryBlogs } from "@/lib/api/api.service";
import NotFoundBlog from "../common/NotFoundBlog";
import Loader from "../common/Loader";

type Category = {
  id?: string;
  title: string;
};

export default function BlogCategory() {
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [active, setActive] = useState<Category>({ title: "All" });
  const [page, setPage] = useState<number>(1);
  const [isNextPage, setIsNextPage] = useState<boolean>(false);

  const [blogs, setBlogs] = useState<any[]>([]);
  const [category, setCategory] = useState<Category[]>([]);

  const [loading, setLoading] = useState(false);
  const [noData, setNoData] = useState(false);

  const listRef = useRef<HTMLUListElement | null>(null);
  const btnRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchBlogs = async ({
    page: page,
    categoryId,
    searchText,
    loadCategories = true,
  }: {
    page: Number
    categoryId?: string;
    searchText?: string;
    loadCategories?: boolean;
  }) => {
    try {
      setLoading(true);
      setNoData(false);

      const query = new URLSearchParams();

      if (categoryId) query.append("category", categoryId);
      if (searchText) query.append("search", searchText);
      if (page) {
        query.append('page', page.toString());
      }

      const result = await getBlogsPageCategoryBlogs({
        params: query.toString(),
      });


      setIsNextPage(result?.hasNextPage || false)

      const fetchedBlogs = result?.categoryBlogs || [];
      // setBlogs((prev) => [...prev, ...fetchedBlogs]);
      if (page == 1) {
        setBlogs(fetchedBlogs)
      } else {
        setBlogs((prev) => {
          const combined = [...prev, ...fetchedBlogs];
          return combined.filter(
            (item, index, self) =>
              index === self.findIndex((b) => b.id === item.id)
          );
        });
      }




      if (result?.category) {
        setCategory(result.category);
      }

      setNoData(fetchedBlogs.length === 0);
    } catch (err) {
      console.error("Error fetching blogs:", err);
      setNoData(true);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryChange = (category: Category) => {
    setActive(category);
    setPage(1)
    fetchBlogs({
      page: 1,
      categoryId: category?.id,
      searchText: debouncedSearch,
    });
  };

  const handlePageChange = () => {
    setPage((prev) => prev + 1);
    fetchBlogs({
      page: Number(page + 1),
      categoryId: active?.id,
      searchText: debouncedSearch,
    });
  }

  useEffect(() => {
    setActive({ title: "All" });
    fetchBlogs({
      page: page,
      searchText: debouncedSearch,
    });
  }, [debouncedSearch]);

  const resetSearch = () => {
    setSearch("");
    setDebouncedSearch("");
    setActive({ title: "All" });
    fetchBlogs({
      page: page,
    });
  };

  useEffect(() => {
    const key = active.id || active.title;
    const el = btnRefs.current[key];
    if (el) {
      el.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [active]);

  return (
    <>
      <div className="w-full pt-15">
        <h2 className="max-2xl:px-5 max-md:px-2.5 text-[30px] font-light uppercase italic text-[#EE1C25] mb-2">
          Popular Category
        </h2>
      </div>

      <div className="grid grid-cols-12 max-lg:grid-cols-1 gap-6 max-lg:gap-1 items-center max-2xl:px-6 max-xl:px-4 max-md:px-4 max-sm:px-2 max-lg:pb-5">
        <div className="col-span-8 max-lg:col-span-1 before:content-[''] before:inline-block before:w-full before:h-[1px] before:absolute before:bottom-[8px] before:left-0 before:right-0 before:bg-black relative">
          <ul
            ref={listRef}
            className="flex items-center h-[53px] overflow-x-auto min-h-[70px] scrollbar-hide"
          >
            <li className="shrink-0">
              <FilterButtonMenu
                ref={(el: HTMLButtonElement | null) => {
                  btnRefs.current["All"] = el;
                }}
                label="All"
                active={active.title === "All"}
                onClick={() => handleCategoryChange({ title: "All" })}
              />
            </li>

            {category.map((item: Category, index: number) => {
              const key = item.id || item.title;
              return (
                <li key={index} className="shrink-0">
                  <FilterButtonMenu
                    ref={(el: HTMLButtonElement | null) => {
                      btnRefs.current[key] = el;
                    }}
                    label={item.title}
                    active={active.id === item.id}
                    onClick={() => handleCategoryChange(item)}
                  />
                </li>
              );
            })}
          </ul>
        </div>

        <aside className="col-span-4 max-lg:col-span-1 mt-2 2xl:mt-0 px-1 max-lg:px-0">
          <div className="relative w-full">
            <input
              type="text"
              placeholder="Search Articles"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full italic font-light border border-[#B5B5B5] bg-[#D9D9D9] pl-4 pr-[70px] h-[53px] transition duration-300 focus:outline-0 focus:border-[#EE1C25]"
            />

            {search === "" ? (
              <button className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] h-[53px] flex items-center justify-center rounded-r cursor-pointer">
                <Image
                  src="/images/search_icon_white.svg"
                  alt="search"
                  width={28}
                  height={28}
                />
              </button>
            ) : (
              <button
                onClick={resetSearch}
                className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] h-[53px] flex items-center justify-center rounded-r cursor-pointer"
              >
                <Image
                  src="/images/cross-icon-main.svg"
                  alt="clear"
                  width={28}
                  height={28}
                />
              </button>
            )}
          </div>
        </aside>
      </div>

      <div className="max-lg:px-4 max-sm:px-2 max-md:px-2 max-xl:px-4 max-2xl:px-6">
        <ErrorBoundary>
          {loading ? (
            <Loader />
          ) : noData ? (
            <NotFoundBlog />
          ) : (
            <BlogCategorySection data={blogs} handlePageChange={handlePageChange} isNextPage={isNextPage} />
          )}
        </ErrorBoundary>
      </div>
    </>
  );
}
