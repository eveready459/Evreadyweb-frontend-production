// "use client";

// import React, { useState, useRef, useEffect } from "react";
// import Image from "next/image";
// import { motion, AnimatePresence } from "framer-motion";

// interface Props {
//   isOpen: boolean;
//   onClose: () => void;
// }

// const SearchPopup: React.FC<Props> = ({ isOpen, onClose }) => {
//   const [search, setSearch] = useState("");
//   const popupRef = useRef<HTMLDivElement>(null);

//   const resetSearch = () => setSearch("");


//   useEffect(() => {
//     if (!isOpen) {
//       setSearch("");
//     }
//   }, [isOpen]);

//   // ✅ close on outside click (ignore search trigger buttons)
//   useEffect(() => {
//     function handleClickOutside(event: MouseEvent) {
//       const target = event.target as HTMLElement;

//       // ignore header search buttons
//       if (target.closest(".search-trigger")) return;

//       if (!popupRef.current) return;

//       if (!popupRef.current.contains(target)) {
//         onClose();
//       }
//     }

//     if (isOpen) {
//       document.addEventListener("mousedown", handleClickOutside);
//     }

//     return () => {
//       document.removeEventListener("mousedown", handleClickOutside);
//     };
//   }, [isOpen, onClose]);

//   // ✅ ESC key close
//   useEffect(() => {
//     function handleEsc(e: KeyboardEvent) {
//       if (e.key === "Escape") onClose();
//     }

//     if (isOpen) {
//       document.addEventListener("keydown", handleEsc);
//     }

//     return () => {
//       document.removeEventListener("keydown", handleEsc);
//     };
//   }, [isOpen, onClose]);

//   return (
//     <AnimatePresence>
//       {isOpen && (
//         <motion.div
//           ref={popupRef}
//           initial={{ y: "-100%", opacity: 0 }}
//           animate={{ y: "0%", opacity: 1 }}
//           exit={{ y: "-100%", opacity: 0 }}
//           transition={{ duration: 0.3 }}
//           className="fixed top-[75px] max-lg:top-[70px] max-md:top-[65px] max-sm:top-[60px] left-0 w-full z-30 border border-gray-300 bg-white shadow-[0_4px_31.1px_0_rgba(0,0,0,0.25)]"
//         >
//           <div className="max-w-2xl mx-auto px-6 max-md:px-3 py-14 flex items-center">
//             <div className="relative w-full">
//               <input
//                 type="text"
//                 placeholder="Search Here"
//                 value={search}
//                 onChange={(e) => setSearch(e.target.value)}
//                 autoFocus
//                 className="w-full font-light text-[16px] max-md:text-[14px] text-black border border-[#B5B5B5] bg-white pl-4 pr-[70px] h-[53px] max-md:h-[48px] focus:outline-none"
//               />

//               {search === "" ? (
//                 <button
//                   type="button"
//                   className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] max-md:w-[48px] h-[53px] max-md:h-[48px] flex items-center justify-center"
//                 >
//                   <Image
//                     src="/images/search_icon_white.svg"
//                     alt="search"
//                     width={28}
//                     height={28}
//                   />
//                 </button>
//               ) : (
//                 <button
//                   type="button"
//                   onClick={resetSearch}
//                   className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] max-md:w-[48px] h-[53px] max-md:h-[48px] flex items-center justify-center group"
//                 >
//                   <Image
//                     src="/images/cross-icon-main.svg"
//                     alt="clear"
//                     width={28}
//                     height={28}
//                     className="transition-transform duration-300 group-hover:rotate-90"
//                   />
//                 </button>
//               )}
//             </div>
//           </div>
//         </motion.div>
//       )}
//     </AnimatePresence>
//   );
// };

// export default SearchPopup;


"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { globalSearch } from "@/lib/api/api.service";
import Link from "next/link";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

type Results = {
  type: string,
  collection: string,
  id: string,
  title: string,
  slug: string,
  url: string,
  hasValidHierarchy: boolean
}

const SearchPopup: React.FC<Props> = ({ isOpen, onClose }) => {
  const [search, setSearch] = useState("");

  // ✅ new states
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [results, setResults] = useState<Results[]>([]);
  const [loading, setLoading] = useState(false);

  const popupRef = useRef<HTMLDivElement>(null);

  const resetSearch = () => {
    setSearch("");
    setResults([]);
  };

  // ✅ reset search when popup closes
  useEffect(() => {
    if (!isOpen) {
      resetSearch();
    }
  }, [isOpen]);

  // ✅ Debounce Effect (500ms delay)
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // ✅ Fetch search results after debounce
  useEffect(() => {
    if (debouncedSearch.trim() === "") {
      setResults([]);
      return;
    }

    async function fetchResults() {
      setLoading(true);

      // ✅ Example API Simulation
      // Replace with real API call
      // setTimeout(() => {
      //   const dummyData = [
      //     "Facade Lighting",
      //     "Interior Lighting",
      //     "LED Wall Lights",
      //     "Outdoor Lighting",
      //     "Smart Lighting System",
      //   ];

      //   const filtered = dummyData.filter((item) =>
      //     item.toLowerCase().includes(debouncedSearch.toLowerCase())
      //   );

      //   setResults(filtered);
      //   setLoading(false);
      // }, 800);
      await globalSearch(search)
        .then((res) => { res.success == true ? (setResults(res.results), setLoading(false)) : (setResults([]), setLoading(false)) })
        .catch((err) => console.error(err))
    }

    fetchResults();
  }, [debouncedSearch]);

  // ✅ Outside click close
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as HTMLElement;

      if (target.closest(".search-trigger")) return;

      if (!popupRef.current) return;

      if (!popupRef.current.contains(target)) {
        onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  // ✅ ESC close
  useEffect(() => {
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }

    if (isOpen) {
      document.addEventListener("keydown", handleEsc);
    }

    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={popupRef}
          initial={{ y: "-100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed top-[75px] left-0 w-full z-[108] border border-gray-300 bg-white shadow-xl"
        >
          <div className="max-w-2xl mx-auto px-6 py-10">
            <div className="relative w-full">
              {/* ✅ Search Input */}
              <input
                type="text"
                placeholder="Search Here..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
                className="w-full font-light text-[16px] max-md:text-sm text-black border border-[#B5B5B5] bg-white pl-4 pr-[70px] h-[53px] focus:outline-none"
              />

              {/* ✅ Search / Clear Button */}
              {search === "" ? (
                <button
                  type="button"
                  className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] h-[53px]
                  flex items-center justify-center"
                >
                  <Image
                    src="/images/search_icon_white.svg"
                    alt="search"
                    width={28}
                    height={28}
                  />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={resetSearch}
                  className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] h-[53px]
                  flex items-center justify-center group"
                >
                  <Image
                    src="/images/cross-icon-main.svg"
                    alt="clear"
                    width={28}
                    height={28}
                    className="transition-transform duration-300 group-hover:rotate-90 max-md:w-[20px] max-md:h-[20px]"
                  />
                </button>
              )}

              {/* ✅ Results Dropdown */}
              {loading && (
                <p className="mt-3 text-sm text-gray-500">Searching...</p>
              )}

              {!loading && results.length > 0 && (
                <ul className="absolute w-full bg-white border border-gray-200 mt-2 rounded-md shadow-lg max-h-[250px] overflow-y-auto z-50">
                  {results.map((item: Results, index: number) => (
                    <Link
                      key={index}
                      href={item?.url}
                    >
                      <li
                        className="px-4 py-3 hover:bg-gray-100 cursor-pointer text-sm"
                      >
                        {item.title}
                      </li>
                    </Link>
                  ))}
                </ul>
              )}

              {!loading && debouncedSearch !== "" && results.length === 0 && (
                <p className="mt-3 text-sm text-gray-500">
                  No results found.
                </p>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SearchPopup;
