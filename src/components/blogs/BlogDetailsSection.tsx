"use client";

import { useEffect, useState } from "react";
import BlogContent from "./BlogContent";
import BlogSidebar from "./BlogSidebar";
import Breadcrumbs from "../common/Breadcrumbs";
import { getBlogByTitle } from "@/lib/api/api.service";
import { useParams } from "next/navigation";

export default function BlogDetailsSection() {
  const [blog, setBlog] = useState<any>(null);
  const [categories, setCategories] = useState<string[]>([]);
  const [recentBlogs, setRecentBlogs] = useState<any[]>([]);
  const [archiveBlogs, setArchiveBlogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const params = useParams();
  const title = params.id?.toString() || "";

  useEffect(() => {
    async function fetchBlog() {
      setLoading(true);
      try {
        const res = await getBlogByTitle(title);
        const data = res?.data;

        if (data) {
          setBlog(data.blog || null);

          const cats = data.categories?.map((c: any) => c.title) || [];
          setCategories(cats);

          const allBlogs = data.publishedYears
            ?.flatMap((y: any) =>
              y.blogs.map((b: any) => ({
                id: b.slug,
                title: b.title,
                date: b.publishedDate || y.year,
                image: b.bannerImage?.url,
                link: `/blogs/${b.slug}`,
              }))
            )
            .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
            .slice(0, 4) || [];
          setRecentBlogs(allBlogs);

          const archive = data.publishedYears
            ?.flatMap((y: any) =>
              y.blogs.map((b: any) => ({
                id: b.slug,
                title: b.title,
                date: y.year,
                image: b.bannerImage?.url,
                link: `/blogs/${b.slug}`,
              }))
            ) || [];
          setArchiveBlogs(archive);
        }
      } catch (error) {
        console.error("Failed to load blog", error);
        setBlog(null);
      } finally {
        setLoading(false);
      }
    }

    if (title) {
      fetchBlog();
    }
  }, [title]);

  if (loading) {
    return <p className="text-center mt-10">Loading blog...</p>;
  }

  if (!blog) {
    return <p className="text-center mt-10">Blog not found</p>;
  }

  return (
    <>
      <Breadcrumbs />

      <div className="flex flex-col lg:flex-row gap-10 max-2xl:gap-5 mt-6">
        {/* Blog Content */}
        <div className="w-[70%] max-2xl:w-[60%] max-lg:w-full pt-8">
          <BlogContent blog={blog} />
        </div>

        {/* Sidebar */}
        <div className="w-[30%] max-2xl:w-[40%] max-lg:w-full">
          <BlogSidebar
            popularTitle="POPULAR CATEGORY"
            recentTitle="RECENT BLOGS"
            categories={categories}
            recentBlogs={recentBlogs}
          />
        </div>
      </div>
    </>
  );
}
