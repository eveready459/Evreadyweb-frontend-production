"use client";
import Image from 'next/image';
import Link from 'next/link';
import { useState } from "react";
import { motion } from "framer-motion";
import Breadcrumbs from '../common/Breadcrumbs';


export default function NewsBanner({ newsBannerSection }: any) {
  
  return (
    <section className="relative w-full bg-black max-sm:pb-4">
      {/* Breadcrumb */}
      <div className="mb-2 absolute top-0 w-full z-10 px-[40px] py-3 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>
      <div className="relative w-full min-h-[548px] max-lg:min-h-[420px] max-md:min-h-[360px] max-md:h-[360px] max-sm:h-[200px] max-sm:min-h-[200px]">
        {newsBannerSection?.newsBannerImage?.url &&
          <Image
            src={newsBannerSection?.newsBannerImage?.url}
            alt={newsBannerSection?.newsBannerImage?.alt}
            fill
            className="object-cover"
            quality={100}
          />
        }
        {newsBannerSection?.newsBannerImageMobile?.url &&
          <Image
            src={newsBannerSection?.newsBannerImageMobile?.url}
            alt={newsBannerSection?.newsBannerImageMobile?.alt}
            priority
            fill
            className="object-cover max-md:block hidden"
            quality={100}
          />
        }
      </div>
      
    </section>
  )
}
