"use client";
import { usePathname } from "next/navigation";
import NProgress from "nprogress";
import "nprogress/nprogress.css";
import { useEffect } from "react";

const TopLoadingBar = () => {
  const pathname = usePathname();

  useEffect(() => {
    NProgress.configure({ showSpinner: false, speed: 400 });
    setTimeout(() => {
      NProgress.start();
    }, 100)
    setTimeout(() => {
      NProgress.done();
    }, 500)
  }, [pathname]);

  return null;
};

export default TopLoadingBar;