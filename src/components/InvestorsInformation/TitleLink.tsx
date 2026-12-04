"use client";
import React from "react";

interface TitleLinkProps {
  title: string;
  onClick?: () => void; // optional click handler
}

const TitleLink = ({ title, onClick }: TitleLinkProps) => {
  return (
    <p
      className="font-normal text-[26px] max-lg:text-[24px] max-md:text-[20px] max-sm:text-[16px] leading-[100%] tracking-[-0.02em] capitalize text-[#FFFFFF] cursor-pointer hover:text-[#EE1C25] hover:underline hover:decoration-[#EE1C25] underline-offset-4 transition-all duration-300"
      onClick={onClick}
    >
      {title}
    </p>
  );
};

export default TitleLink;
