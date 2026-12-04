"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { ChevronRight } from "lucide-react";
import LexicalViewer from "@/components/common/LexicalViewer";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import EvereadyChat from "./EvereadyChat";

interface FooterProps {
  navmenus: any;
  socialmedia: any;
  quickactions: any;
  copyright: any;
  buylinks: {
    heading: string;
    subHeading: string;
    ecommercelinks: {
      icon: {
        url: string;
        alt: string;
      };
      url: string;
      text: string;
    }[];
  };
}

export function SubMenus({ menus }: any) {
  return menus.map((item: any, index: number) => (
    <li key={index}>
      <Link
        href={item?.submenuLinkPath}
        target={item?.useInternalLink ? "_self" : "_blank"}
        className="text-[#77808B] hover:underline hover:text-white"
      >
        - {item?.submenuLabel}
      </Link>
    </li>
  ));
}

export default function Footer({
  navmenus,
  socialmedia,
  quickactions,
  copyright,
  buylinks,
}: FooterProps) {
  const [openIndexes, setOpenIndexes] = useState<number[]>([]);
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [openChat, setOpenChat] = useState(false);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const toggleMenu = (i: number) => {
    setOpenIndexes((prev) => (prev[0] === i ? [] : [i]));
  };

  const handleClick = () => {
    const wrapper = document.querySelector(
      ".df_messanger_wrap",
    ) as HTMLElement | null;

    if (wrapper) {
      wrapper.style.display = "block";
    }

    const tryOpenChat = () => {
      const dfMessenger = document.querySelector(
        "df-messenger",
      ) as HTMLElement | null;

      if (dfMessenger && (dfMessenger as any).shadowRoot) {
        const widgetIcon = (dfMessenger as any).shadowRoot.querySelector(
          "#widgetIcon",
        ) as HTMLElement | null;

        if (widgetIcon) {
          widgetIcon.click(); // ✅ no TS error
          return true;
        }
      }
      return false;
    };

    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (tryOpenChat() || attempts > 10) {
        clearInterval(interval);
      }
    }, 300);
  };

  return (
    <>
      <footer className="bg-black text-white pb-20 md:pb-0">
        <div className="hidden md:grid max-w-7xl mx-auto px-4 py-12 grid-cols-2 md:grid-cols-5 gap-8 text-sm">
          {navmenus?.map((item: any, i: number) => (
            <div key={i}>
              <h4 className="font-normal text-base mb-4">
                {item?.footermenu?.title}
              </h4>
              <ul className="space-y-2">
                {item.footerSubMenus.map((subitem: any, j: number) => (
                  <li key={j}>
                    <Link
                      href={subitem?.link}
                      className="text-[#77808B] hover:underline hover:text-white"
                    >
                      {subitem?.title}
                    </Link>
                    {subitem?.hasInternalMenus && (
                      <ul className="mt-2 space-y-1">
                        <SubMenus menus={subitem?.internalMenuItems} />
                      </ul>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="font-medium mb-4">FOLLOW EVEREADY</h4>
            <ul className="space-y-4">
              {socialmedia.map((item: any, i: number) => (
                <li key={i}>
                  <Link
                    href={item?.link}
                    target="_blank"
                    className="text-[#77808B] flex gap-2 hover:underline hover:text-white"
                  >
                    <Image
                      src={item?.icon?.url}
                      alt={item?.icon?.alt}
                      width={16}
                      height={16}
                      priority
                    />
                    {item?.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Mobile View - Accordion */}
        <div className="md:hidden max-w-7xl mx-auto px-4 py-12 text-sm space-y-4">
          {navmenus?.map((item: any, i: number) => (
            <div key={i} className="border-b border-[#333] pb-4">
              <button
                className="w-full flex justify-between items-center text-left text-white text-base font-medium max-md:text-[14px]"
                onClick={() => toggleMenu(i)}
              >
                {item?.footermenu?.title}
                <ChevronRight
                  className={`transition-transform ${openIndexes.includes(i) ? "rotate-90" : ""}`}
                  size={18}
                />
              </button>
              <div
                className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndexes.includes(i) ? "max-h-[1000px] opacity-100 mt-3" : "max-h-0 opacity-0"}`}
              >
                <ul className="pl-2 space-y-2">
                  {item.footerSubMenus.map((subitem: any, j: number) => (
                    <li key={j}>
                      <Link
                        href={subitem?.link}
                        className="text-[#77808B] hover:underline hover:text-white block max-md:text-[12px]"
                      >
                        {subitem?.title}
                      </Link>
                      {subitem?.hasInternalMenus && (
                        <ul className="ml-4 mt-2 space-y-1">
                          <SubMenus menus={subitem?.internalMenuItems} />
                        </ul>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          {/* FOLLOW EVEREADY Section - Accordion */}
          <div className="border-b border-[#333] pb-4">
            <button
              className="w-full flex justify-between items-center text-left text-white text-base font-medium max-md:text-[14px]"
              onClick={() => toggleMenu(9999)}
            >
              FOLLOW EVEREADY
              <ChevronRight
                className={`transition-transform ${openIndexes.includes(9999) ? "rotate-90" : ""}`}
                size={18}
              />
            </button>
            <div
              className={`transition-all duration-500 ease-in-out overflow-hidden ${openIndexes.includes(9999) ? "max-h-[500px] opacity-100 mt-3" : "max-h-0 opacity-0"}`}
            >
              <ul className="pl-2 space-y-4">
                {socialmedia.map((item: any, i: number) => (
                  <li key={i}>
                    <Link
                      href={item?.link}
                      target="_blank"
                      className="text-[#77808B] flex gap-2 items-center hover:underline hover:text-white"
                    >
                      <Image
                        src={item?.icon?.url}
                        alt={item?.icon?.alt}
                        width={16}
                        height={16}
                        priority
                      />
                      {item?.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="bg-[#444] text-white py-6">
          <div className="max-w-7xl px-4 mx-auto flex flex-col lg:flex-row gap-[370px] max-xl:gap-[150px] max-lg:gap-0">
            <div className="flex items-center gap-2 max-lg:mb-5 max-md:mb-2 max-md:justify-start max-lg:justify-center">
              <span className="text-[24px] font-normal max-md:text-[18px]">
                Quick <span className="font-bold">Action</span>
              </span>
            </div>
            <div className="flex items-center gap-15 max-xl:gap-10 max-md:flex-col max-md:gap-3 max-lg:justify-center max-md:items-start">
              <div className="flex items-center gap-2">
                <Image
                  src={quickactions?.watch_us_image?.url}
                  alt={quickactions?.watch_us_image?.alt}
                  className="max-w-[30px] max-md:max-w-[25px] max-md:h-auto"
                  width={39}
                  height={39}
                  priority
                />
                <Link
                  href={quickactions?.watch_us_url}
                  target="_blank"
                  className="flex gap-2 text-base font-bold hover:underline max-md:text-[12px]"
                >
                  {quickactions?.watch_us_message}
                  <Image
                    src={"/images/long_arrow.svg"}
                    alt="long_arrow"
                    width={34}
                    height={10}
                    className="max-md:max-w-5 max-md:w-auto max-md:h-auto"
                    priority
                  />
                </Link>
              </div>
              {/* Buy Online */}
              <div className="flex items-center gap-2">
                <Image
                  src={quickactions?.buy_online_image?.url}
                  alt={quickactions?.buy_online_image?.alt}
                  className="max-w-[30px] max-md:max-w-[25px] max-md:h-auto"
                  width={39}
                  height={39}
                  priority
                />
                <div
                  onClick={() => {
                    setIsOpen(true);
                  }}
                  className="flex gap-2 text-base font-bold hover:underline max-md:text-[12px] cursor-pointer"
                >
                  {quickactions?.buy_online_message}
                  <Image
                    src={"/images/long_arrow.svg"}
                    alt="long_arrow"
                    width={34}
                    height={10}
                    className="max-md:max-w-5 max-md:w-auto max-md:h-auto"
                    priority
                  />
                </div>
              </div>
              {/* Privacy Policy */}
              <Link href={'/privacy-policy'}>
                <div className="flex items-center gap-2">
                  <Image
                    src="/images/Policy.png"
                    alt="Policy"
                    className="max-w-[30px] max-md:max-w-[25px] max-md:h-auto"
                    width={39}
                    height={39}
                    priority
                  />
                  <div
                    // onClick={() => {
                    //   window.open(
                    //     "/images/revised-privacy-policy-eiil-19-02-2026.pdf",
                    //     "_blank",
                    //   );
                    // }}
                    className="flex gap-2 text-base font-bold hover:underline max-md:text-[12px] cursor-pointer"
                  >

                    Privacy Policy
                    <Image
                      src={"/images/long_arrow.svg"}
                      alt="long_arrow"
                      width={34}
                      height={10}
                      className="max-md:max-w-5 max-md:w-auto max-md:h-auto"
                      priority
                    />
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-black text-center py-6 text-xs text-[#77808B]">
          <LexicalViewer value={copyright} />
        </div>
      </footer>

      {/* Custom Chatbot UI */}
      <div
        className="custom-chatbot fixed z-30 max-md:z-50 bottom-4 right-5 max-md:right-auto max-md:left-1/2 max-md:flex max-md:justify-center cursor-pointer max-md:transform max-md:translate-x-[-50%]"
        onClick={() => setOpenChat(true)}
      >
        <div className="w-14 h-20 bg-red-600 rounded-t-[60px] rounded-b-xl p-1 relative overflow-hidden">
          <div className="w-12 h-12 bg-white rounded-full overflow-hidden flex items-center justify-center">
            <video
              className="w-12 h-12 object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={"/images/cat_video_new.mp4"} type="video/mp4" />
            </video>
          </div>
          <div className="overflow-hidden whitespace-nowrap">
            <div className="animate-marquee text-white text-sm inline-block">
              For enquiry chat with Us
            </div>
          </div>
        </div>
      </div>
      <EvereadyChat open={openChat} onClose={() => setOpenChat(false)} />

      {/* ChatBot Code */}
      {/* <div
        className="fixed z-[9999] max-md:z-40 bottom-4 right-5 max-md:right-0 max-md:left-0 max-md:flex max-md:justify-end max-md:pr-5 cursor-pointer"
        onClick={handleClick}
      >
        <div className="w-14 h-20 bg-red-600 rounded-t-[60px] rounded-b-xl p-1 relative overflow-hidden">
          <div className="w-12 h-12 bg-white rounded-full overflow-hidden flex items-center justify-center">
            <video
              className="w-12 h-12 object-cover"
              autoPlay
              loop
              muted
              playsInline
            >
              <source src={"/images/cat_video_new.mp4"} type="video/mp4" />
            </video>
          </div>
          <div className="overflow-hidden whitespace-nowrap">
            <div className="animate-marquee text-white text-sm inline-block">
              For enquiry chat with Us
            </div>
          </div>
        </div>
      </div>
      <div
        dangerouslySetInnerHTML={{
          __html: `<df-messenger
          intent="WELCOME"
          chat-title="BOT"
          agent-id="3bd0283d-2cc4-4ef8-bb9c-ddb62c7968cc"
          language-code="en"
          chat-icon="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'%3E%3C/svg%3E"
        ></df-messenger>`,
        }}
        className="df_messanger_wrap"
      ></div> */}

      {/* Mobile Floating chat button */}
      <div className=" mobile-footer bg-[#EE1C25] fixed bottom-0 left-0 right-0 p-5 rounded-t-[20px] z-30 max-md:z-40 block md:hidden">
        <ul className="flex items-center gap-20 relative justify-around">
          <li>
            <Link
              className="text-[14px] font-normal py-[26px] text-white"
              href="/about-us"
            >
              About Us
            </Link>
          </li>
          <li>
            <Link
              className="text-[14px] font-normal py-[26px] text-white"
              href="/contact-us"
            >
              Contact Us
            </Link>
          </li>
        </ul>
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
              className="relative bg-white w-full max-w-[884px] p-8 max-lg:p-4 z-50 border-4 border-[#EE1C25]"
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
              <div className="py-10 px-16 max-md:px-0 max-md:py-5">
                <h2 className="text-[#EE1C25] font-black italic uppercase text-[22px] max-lg:text-[22px]">
                  {buylinks?.heading}
                </h2>
                <p className="mb-9 text-[#474747] font-normal text-[18px] max-lg:text-[16px] leading-relaxed pr-10">
                  {buylinks?.subHeading}
                </p>

                {/* Brand Logos */}
                <div className="grid grid-cols-3 gap-6 items-center">
                  {/* Flipkart */}
                  {buylinks?.ecommercelinks.map(
                    (
                      val: {
                        icon: {
                          url: string;
                          alt: string;
                        };
                        url: string;
                        text: string;
                      },
                      id: number,
                    ) => (
                      <Link
                        key={id}
                        href={val?.url}
                        target="_blank"
                        className="brand_logo_warp"
                      >
                        <div className="relative h-[70px] w-full">
                          <Image
                            src={val?.icon?.url}
                            alt={val?.icon?.alt}
                            fill
                            priority
                            quality={100}
                            className="object-contain"
                          />
                        </div>
                        <span className="logo_head">{val?.text}</span>
                      </Link>
                    ),
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
