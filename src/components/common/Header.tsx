"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence, Variants, easeInOut } from "framer-motion";
import SearchPopup from "./SearchPopup";

interface HeaderProps {
  logo: any;
  headerNavigationMenus: any;
  join: any;
  Search: any;
  cart: any;
}
interface SerachProps {
  Search: {
    searchicon: {
      prefix: string;
      filename: string;
      alt: string;
    };
  };
}
export default function Header({
  logo,
  headerNavigationMenus,
  join,
  Search,
  cart,
}: HeaderProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => setIsPopupOpen(false);
  const [openMegaIndex, setOpenMegaIndex] = useState<number | null>(null);
  const [openMobileMegaIndex, setOpenMobileMegaIndex] = useState<number | null>(
    null,
  );

  const [openSubMenus, setOpenSubMenus] = useState<Record<string, boolean>>({});

  const toggleSubMenu = (key: string) => {
    setOpenSubMenus((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleLinkClick = () => {
    setOpenMegaIndex(null);
    setOpenMobileMegaIndex(null);
    setOpenSubMenus({});
    setMenuOpen(false);
    setIsPopupOpen(false);
  };

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [menuOpen]);

  useEffect(() => {
    setIsPopupOpen(false);
  }, [pathname]);

  const dropdownVariants: Variants = {
    hidden: { opacity: 0, y: -20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, ease: easeInOut },
    },
    exit: {
      opacity: 0,
      y: -20,
      transition: { duration: 0.4, ease: easeInOut },
    },
  };

  useEffect(() => {
    setMenuOpen(false);
    setOpenMegaIndex(null);
    setOpenMobileMegaIndex(null);
    setOpenSubMenus({});
    setIsPopupOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="w-full sticky top-0 z-[110] shadow-sm bg-white">
        <div className="w-full mx-auto px-10 flex items-center justify-between py-2 max-md:px-5 relative">
          {
            logo?.companylogo?.url &&
            <Link href={logo?.companylogourl} onClick={handleLinkClick}>
              <div className="flex items-center space-x-2">
                <Image
                  src={logo?.companylogo?.url}
                  alt={logo?.companylogo?.alt}
                  priority
                  width={132}
                  height={72}
                />
              </div>
            </Link>
          }

          <nav className="hidden xl:flex">
            <ul className="flex flex-row gap-5">
              {headerNavigationMenus.map((item: any, i: number) => {
                const isActive = pathname === item?.headermenu?.link;
                const hasSubMenus = item?.headerSubMenuGroup.length;
                return (
                  <li
                    key={`${i} ${isActive} ${hasSubMenus}`}
                    onMouseEnter={() => hasSubMenus && setOpenMegaIndex(i)}
                    onMouseLeave={() => hasSubMenus && setOpenMegaIndex(null)}
                  >
                    <Link
                      href={item?.headermenu?.link}
                      onClick={handleLinkClick}
                      className={`text-[13px] font-[300] py-[26px] ${isActive
                        ? "text-[#EE1C25] border-b-2 border-[#EE1C25]"
                        : "text-[#2E2E2E] hover:text-red-600 hover:border-b-2 hover:border-[#EE1C25]"
                        }`}
                    >
                      {item?.headermenu?.title}
                    </Link>

                    <AnimatePresence>
                      {hasSubMenus && openMegaIndex === i && (
                        <motion.div
                          key="submenu"
                          initial="hidden"
                          animate="show"
                          exit="exit"
                          variants={dropdownVariants}
                          className="sub-menu absolute left-0 top-full w-full bg-white shadow-xl border-t border-gray-100 p-8 grid grid-cols-7 gap-6 z-50"
                        >
                          {item?.headerSubMenuGroup.map(
                            (group: any, index: number) => (
                              <div key={`${index} ${group?.id}`}>
                                {group?.headersubmenus.map(
                                  (submenu: any, indexed: number) => {
                                    if (!submenu || typeof submenu !== "object") {
                                      return null;
                                    }
                                    const submenuActive =
                                      pathname === submenu?.link;

                                    return (
                                      <div key={`${indexed} ${submenu?.id}`}>
                                        <Link
                                          href={submenu?.link}
                                          onClick={handleLinkClick}
                                          target={
                                            submenu?.isInternal
                                              ? "_self"
                                              : "_blank"
                                          }
                                          className={`font-semibold text-[14px] mb-2 block uppercase ${submenuActive
                                            ? "text-[#EE1C25] border-b-2 border-[#EE1C25]"
                                            : "text-[#2E2E2E] hover:text-red-600 hover:border-[#EE1C25]"
                                            }`}
                                        >
                                          {submenu?.title}
                                        </Link>

                                        {submenu?.hasInternalMenus && (
                                          <ul className="space-y-2 text-[13px] text-[#2E2E2E] mb-2">
                                            {submenu?.internalMenuItems.map(
                                              (
                                                innerItem: any,
                                                innerIndex: number,
                                              ) => {
                                                const subItemActive =
                                                  pathname ===
                                                  innerItem?.submenuLinkPath;

                                                const toggleKey = `${i}-${index}-${indexed}-${innerIndex}`;
                                                const isOpen =
                                                  openSubMenus[toggleKey] ||
                                                  false;

                                                return (
                                                  <li
                                                    key={`${innerIndex} ${innerItem?.submenuLinkPath}`}
                                                    className="relative"
                                                  >
                                                    <Link
                                                      href={
                                                        innerItem?.submenuLinkPath
                                                      }
                                                      onClick={handleLinkClick}
                                                      target={
                                                        innerItem?.useInternalLink
                                                          ? "_self"
                                                          : "_blank"
                                                      }
                                                      className={`transition duration-300 ${subItemActive
                                                        ? "text-[#EE1C25]"
                                                        : "text-[#2E2E2E] hover:text-red-600"
                                                        }`}
                                                    >
                                                      {innerItem?.submenuLabel}
                                                    </Link>

                                                    {innerItem?.hasInternalLink && (
                                                      <>
                                                        <button
                                                          onClick={() =>
                                                            toggleSubMenu(
                                                              toggleKey,
                                                            )
                                                          }
                                                          className="text-[20px] leading-[20px] ml-2 text-[#EE1C25] focus:outline-none absolute right-0 top-[2px] z-10 cursor-pointer transition-transform duration-500 rotate-0 hover:-rotate-180"
                                                        >
                                                          {isOpen ? "−" : "+"}
                                                        </button>

                                                        <AnimatePresence>
                                                          {isOpen && (
                                                            <motion.ul
                                                              initial={{
                                                                opacity: 0,
                                                                height: 0,
                                                              }}
                                                              animate={{
                                                                opacity: 1,
                                                                height: "auto",
                                                              }}
                                                              exit={{
                                                                opacity: 0,
                                                                height: 0,
                                                              }}
                                                              transition={{
                                                                duration: 0.3,
                                                              }}
                                                              className="space-y-2 text-[13px] text-[#2E2E2E] mt-2 overflow-hidden"
                                                            >
                                                              {innerItem?.subLinks.map(
                                                                (
                                                                  val: any,
                                                                  index: number,
                                                                ) => {
                                                                  const subSubActive =
                                                                    pathname ===
                                                                    val?.subLevelLinkPath;
                                                                  return (
                                                                    <li
                                                                      key={`${index}-${val?.subLevelLinkPath}`}
                                                                    >
                                                                      <Link
                                                                        href={
                                                                          val?.subLevelLinkPath
                                                                        }
                                                                        onClick={
                                                                          handleLinkClick
                                                                        }
                                                                        target={
                                                                          val?.useSubInternalLink
                                                                            ? "_self"
                                                                            : "_blank"
                                                                        }
                                                                        className={`transition duration-300 ${subSubActive
                                                                          ? "text-[#EE1C25]"
                                                                          : "text-[#2E2E2E] hover:text-red-600"
                                                                          }`}
                                                                      >
                                                                        {
                                                                          val?.sublinkLabel
                                                                        }
                                                                      </Link>
                                                                    </li>
                                                                  );
                                                                },
                                                              )}
                                                            </motion.ul>
                                                          )}
                                                        </AnimatePresence>
                                                      </>
                                                    )}
                                                  </li>
                                                );
                                              },
                                            )}
                                          </ul>
                                        )}
                                      </div>
                                    );
                                  },
                                )}
                              </div>
                            ),
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="xl:hidden flex space-y-1 focus:outline-none max-xl:order-3 mx-[0] ms-[15px]"
            >
              <Image
                src="/images/burger-btn-img.svg"
                priority
                alt="Icon"
                width={26}
                height={20}
              />
            </button>
            <div className="max-xl:hidden !lg:block">
              <Link
                href={join?.joiniconurl}
                className="btn_red !py-2"
              >
                {join?.joinicon}
              </Link>
            </div>
            {/* Header Search / Close Button */}
            {!isPopupOpen ? (
              <button
                type="button"
                className="cursor-pointer inline-block"
                onClick={() => setIsPopupOpen(true)} // explicit open
              >
                <Image
                  src={Search?.searchicon?.url}
                  alt={Search?.searchicon?.alt}
                  priority
                  width={26}
                  height={26}
                />
              </button>
            ) : (
              <button
                onClick={() => setIsPopupOpen(false)} // explicit close ✅
                className=" hidden ml-4 text-gray-600 hover:text-red-600 font-bold text-2xl max-md:text-xl max-xl:hidden max-2xl:hidden"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="xl:hidden relative">
          <div
            className={`fixed top-0 left-0 h-full w-64 bg-white shadow-md z-50 transform transition-transform duration-300 ease-in-out ${menuOpen ? "translate-x-0" : "-translate-x-full"
              }`}
          >
            {menuOpen && (
              <button
                onClick={() => setMenuOpen(false)}
                className="xl:hidden flex flex-col space-y-1 focus:outline-none absolute right-[-50px] top-[10px] bg-white rounded-r-[50px] rounded-l-none px-[25px] py-[12px] pl-[14px] leading-none z-50 text-[#ee1c25]"
              >
                X
              </button>
            )}
            <ul className="flex flex-col px-4 py-6 gap-4 overflow-auto h-full">
              {headerNavigationMenus.map((item: any, i: number) => {
                const isActive = pathname === item?.headermenu?.link;
                const hasSubMenus = item?.headerSubMenuGroup.length;

                return (
                  <li key={`${i} ${isActive} ${hasSubMenus}`}>
                    {hasSubMenus ? (
                      <>
                        <div
                          className={`flex justify-between items-center w-full text-left text-[14px] font-[300] py-2 ${isActive
                            ? "text-[#EE1C25]"
                            : "text-[#2E2E2E] hover:text-red-600"
                            }`}
                        >
                          <Link
                            href={item?.headermenu?.link}
                            onClick={handleLinkClick}
                            className="flex-1"
                          >
                            {item?.headermenu?.title}
                          </Link>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setOpenMobileMegaIndex(
                                openMobileMegaIndex === i ? null : i,
                              );
                            }}
                            className="flex items-center w-[30px] justify-end"
                          >
                            <ChevronDown
                              className={`w-4 h-4 text-[#EE1C25] transition-transform duration-300 ${openMobileMegaIndex === i
                                ? "rotate-180"
                                : "rotate-0"
                                }`}
                            />
                          </button>
                        </div>

                        {openMobileMegaIndex === i && (
                          <div className="sub-menu mt-2 space-y-4">
                            {item?.headerSubMenuGroup.map(
                              (group: any, index: number) => (
                                <div key={`${index} ${group?.id}`}>
                                  {group?.headersubmenus.map(
                                    (submenu: any, idx: number) =>
                                      submenu && typeof submenu === "object" && (
                                      <div
                                        className="ps-3"
                                        key={`${idx} ${submenu?.link}`}
                                      >
                                        <Link
                                          href={submenu?.link}
                                          onClick={handleLinkClick}
                                          target={
                                            submenu?.isInternal
                                              ? "_self"
                                              : "_blank"
                                          }
                                          className="font-semibold text-[14px] mb-2 block uppercase"
                                        >
                                          {submenu?.title}
                                        </Link>

                                        {submenu?.hasInternalMenus && (
                                          <ul className="space-y-2 text-[13px] text-[#2E2E2E] mb-2">
                                            {submenu?.internalMenuItems.map(
                                              (inner: any, id: number) => {
                                                const toggleKey = `${i}-${index}-${idx}-${id}`;
                                                const isOpen =
                                                  openSubMenus[toggleKey] ||
                                                  false;

                                                return (
                                                  <li
                                                    key={`${id}-${inner?.submenuLinkPath}`}
                                                    className="relative"
                                                  >
                                                    <div className="flex justify-between items-center">
                                                      <Link
                                                        href={
                                                          inner?.submenuLinkPath
                                                        }
                                                        onClick={
                                                          handleLinkClick
                                                        }
                                                        target={
                                                          inner?.useInternalLink
                                                            ? "_self"
                                                            : "_blank"
                                                        }
                                                        className="transition duration-300 hover:text-red-600"
                                                      >
                                                        {inner?.submenuLabel}
                                                      </Link>

                                                      {inner?.hasInternalLink && (
                                                        <button
                                                          onClick={() =>
                                                            toggleSubMenu(
                                                              toggleKey,
                                                            )
                                                          }
                                                          className="text-[20px] leading-[20px] ml-2 text-[#EE1C25] focus:outline-none cursor-pointer transition-transform duration-500"
                                                        >
                                                          {isOpen ? "−" : "+"}
                                                        </button>
                                                      )}
                                                    </div>

                                                    <AnimatePresence>
                                                      {isOpen && (
                                                        <motion.ul
                                                          initial={{
                                                            opacity: 0,
                                                            height: 0,
                                                          }}
                                                          animate={{
                                                            opacity: 1,
                                                            height: "auto",
                                                          }}
                                                          exit={{
                                                            opacity: 0,
                                                            height: 0,
                                                          }}
                                                          transition={{
                                                            duration: 0.3,
                                                          }}
                                                          className="space-y-2 text-[13px] text-[#2E2E2E] mt-2 overflow-hidden ps-3"
                                                        >
                                                          {inner?.subLinks.map(
                                                            (
                                                              val: any,
                                                              id: number,
                                                            ) => (
                                                              <li
                                                                key={`${id}-${val?.subLevelLinkPath}`}
                                                              >
                                                                <Link
                                                                  href={
                                                                    val?.subLevelLinkPath
                                                                  }
                                                                  onClick={
                                                                    handleLinkClick
                                                                  }
                                                                  target={
                                                                    val?.useSubInternalLink
                                                                      ? "_self"
                                                                      : "_blank"
                                                                  }
                                                                  className="transition duration-300 hover:text-red-600"
                                                                >
                                                                  {
                                                                    val?.sublinkLabel
                                                                  }
                                                                </Link>
                                                              </li>
                                                            ),
                                                          )}
                                                        </motion.ul>
                                                      )}
                                                    </AnimatePresence>
                                                  </li>
                                                );
                                              },
                                            )}
                                          </ul>
                                        )}
                                      </div>
                                    ),
                                  )}
                                </div>
                              ),
                            )}
                          </div>
                        )}
                      </>
                    ) : (
                      <Link
                        href={item?.headermenu?.link}
                        onClick={handleLinkClick}
                        className={`block text-[14px] font-[300] py-2 ${isActive
                          ? "text-[#EE1C25]"
                          : "text-[#2E2E2E] hover:text-red-600"
                          }`}
                      >
                        {item?.headermenu?.title}
                      </Link>
                    )}
                  </li>
                );
              })}

              <li>
                <Link
                  href={join?.joiniconurl}
                  className="btn_red !py-2 justify-center"
                >
                  {join?.joinicon}
                </Link>
              </li>
            </ul>
          </div>

          {menuOpen && (
            <div
              className="fixed inset-0 bg-[#000000bf] bg-opacity-50 z-40"
              onClick={() => setMenuOpen(false)}
            />
          )}
        </div>
      </header>

      <div className="">
        <SearchPopup
          isOpen={isPopupOpen}
          onClose={() => setIsPopupOpen(false)}
        />
      </div>
    </>
  );
}
