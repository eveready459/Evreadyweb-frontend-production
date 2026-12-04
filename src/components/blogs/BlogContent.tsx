"use client";

import Image from "next/image";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect } from "react";

interface BlogContentProps {
  blog: {
    id: string;
    title: string;
    createdAt: string;
    bannerImage?: {
      url?: string;
      alt?: string;
    };
    content?: any;
    productCategory?: {
      title?: string;
    };
  };
}

export default function BlogContent({ blog }: BlogContentProps) {
  const { id, title, createdAt, bannerImage, content, productCategory } = blog;
  const [isOpen, setIsOpen] = useState(false);

  const formattedDate = createdAt
    ? new Date(createdAt).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
    : "";

  const printSection = () => {
    const element = document.getElementById("print-area");
    if (!element) return;
    const content = element.innerHTML;
    const original = document.body.innerHTML;
    document.body.innerHTML = content;
    window.print();
    document.body.innerHTML = original;
    window.location.reload();
  };

  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <>
      <div className="w-full flex flex-col gap-2" id="print-area">
        <h1
          id={`blog-title-${id}`}
          className="text-[#EE1C25] capitalize font-inter font-normal text-[30px] max-xl:text-[28px] max-lg:text-[26px] max-md:text-[24px] max-sm:text-[22px] leading-[100%] tracking-[-0.03em]"
        >
          {title}
        </h1>

        <div className="flex gap-1 flex-wrap">
          <h2 className="font-inter text-[18px] text-black">
            Eveready Batteries
          </h2>
          <span>-</span>
          <h2 className="font-inter text-[18px] text-black">{formattedDate}</h2>
        </div>

        {bannerImage?.url && (
          <div className="relative w-full mt-4">
            <Image
              src={bannerImage.url}
              alt={bannerImage.alt || title}
              width={1280}
              height={700}
              className="object-cover w-full h-auto"
            />
          </div>
        )}

        <div className="flex flex-row justify-between items-start md:items-center gap-4 max-sm:gap-2 mt-4">
          <div className="flex items-center gap-4 flex-wrap max-sm:gap-2">
            <h2 className="italic text-[16px] text-black">{formattedDate}</h2>
            {productCategory?.title && (
              <span className="bg-gray-400 text-black px-3 py-1 rounded-full text-xs">
                {productCategory.title}
              </span>
            )}
          </div>

          <div className="flex gap-4 items-center">
            <h6 className="italic text-[16px] max-sm:text-[12px] text-black max-sm:hidden">
              Share:
            </h6>

            <button className="cursor-pointer" onClick={() => setIsOpen(true)}>
              <Image
                src="/images/blogimages/shareicon.png"
                alt="Share"
                width={24}
                height={24}
                className="max-sm:w-5 max-sm:h-5"
              />
            </button>

            <button onClick={printSection} className="cursor-pointer">
              <Image
                src="/images/blogimages/printicon.png"
                alt="Print"
                width={24}
                height={24}
                className="max-sm:w-5 max-sm:h-5"
              />
            </button>
          </div>
        </div>

        <div className="mt-6 blog_details">
          {
            content &&
            <div dangerouslySetInnerHTML={{ __html: content }} />
          }
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="relative bg-white w-full max-w-[550px] max-md:max-w-[95%] p-8 max-lg:p-4 z-50 border-4 border-[#EE1C25]"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                className="absolute top-0 right-0 z-20 bg-[#EE1C25] text-white w-10 max-lg:w-8 h-10 max-lg:h-8 flex items-center justify-center cursor-pointer"
                onClick={() => setIsOpen(false)}
              >
                <span className="transition-transform duration-500 hover:-rotate-180">
                  ✕
                </span>
              </button>
              <div>
                <h2 className="text-[#EE1C25] font-black italic uppercase text-[22px] max-lg:text-[20px]">
                  Pass the Power On
                </h2>
                <p className="mb-9 text-[#474747] font-normal text-[18px] max-lg:text-[16px] leading-relaxed pr-10">
                  Know someone who could use these tips? Share the spark!
                </p>

                {(() => {
                  const shareUrl =
                    typeof window !== "undefined" ? window.location.href : "";
                  const text = encodeURIComponent(document?.title || "");

                  return (
                    <>
                      <div className="flex items-start justify-between gap-0 mt-12">
                        <button
                          onClick={() =>
                            window.open(
                              `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`,
                              "_blank",
                            )
                          }
                          className="flex flex-col items-center gap-3 cursor-pointer"
                        >
                          <div className="w-[42px] h-[42px] max-sm:w-[32px] max-sm:h-[32px] relative">
                            <Image
                              src="/images/share-facebook.svg"
                              alt="Facebook"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-[#555] text-[16px]">
                            Facebook
                          </span>
                        </button>

                        <button
                          onClick={() =>
                            window.open(
                              `https://twitter.com/intent/tweet?url=${shareUrl}&text=${text}`,
                              "_blank",
                            )
                          }
                          className="flex flex-col items-center gap-3 cursor-pointer"
                        >
                          <div className="w-[42px] h-[42px] max-sm:w-8 max-sm:h-8 relative">
                            <Image
                              src="/images/share-Twitter.svg"
                              alt="X"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-[#555] text-[16px]">X</span>
                        </button>

                        <button
                          onClick={() =>
                            window.open(
                              `https://www.linkedin.com/sharing/share-offsite/?url=${shareUrl}`,
                              "_blank",
                            )
                          }
                          className="flex flex-col items-center gap-3 cursor-pointer"
                        >
                          <div className="w-[42px] h-[42px] max-sm:w-8 max-sm:h-8 relative">
                            <Image
                              src="/images/share-linkedin.svg"
                              alt="LinkedIn"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-[#555] text-[16px]">
                            LinkedIn
                          </span>
                        </button>

                        <button
                          onClick={() =>
                            (window.location.href = `mailto:?subject=${text}&body=${shareUrl}`)
                          }
                          className="flex flex-col items-center gap-3 cursor-pointer"
                        >
                          <div className="w-[42px] h-[42px] max-sm:w-8 max-sm:h-8 relative">
                            <Image
                              src="/images/share-mail.svg"
                              alt="Email"
                              fill
                              className="object-contain"
                            />
                          </div>
                          <span className="text-[#555] text-[16px]">
                            e-mail
                          </span>
                        </button>
                      </div>

                      <div className="flex items-center mt-14 w-full max-w-[640px] border border-[#CFCFCF] max-sm:max-w-full">
                        <input
                          readOnly
                          value={shareUrl}
                          className="flex-1 px-6 py-4 max-sm:px-4 outline-none text-[18px] text-[#555] max-sm:w-[60%] max-sm:text-[16px]"
                        />
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(shareUrl);
                            setCopied(true);
                            setTimeout(() => setCopied(false), 2000);
                          }}
                          className="bg-[#EE1C25] text-white px-10 max-sm:px-5 py-4 text-[18px] font-medium cursor-pointer max-sm:w-[40%] max-sm:text-[16px]"
                        >
                          {copied ? "Copied..." : "Copy Link"}
                        </button>
                      </div>
                    </>
                  );
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
