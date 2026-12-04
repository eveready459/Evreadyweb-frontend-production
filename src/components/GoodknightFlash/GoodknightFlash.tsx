"use client";
import { useEffect } from "react";
import GoodknightFlashBanner from "./GoodknightFlashBanner";
import GoodknightFlashDetails from "./GoodknightFlashDetails";

export default function GoodknightFlash() {
  useEffect(() => {
    document.body.style.overflow = "auto";

    const style = document.createElement("style");
    style.innerHTML = `header, footer,  .newsletter {
        display: none !important;
      }
      .mobile-footer {
      display:none !important;
      }  
      .custom-chatbot {
      display:none !important;
      }
      `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <main className="flex flex-col w-full relative">
      <GoodknightFlashBanner />
      <GoodknightFlashDetails />
    </main>
  );
}
