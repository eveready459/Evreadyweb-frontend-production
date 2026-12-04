"use client";
import Image from "next/image";
import TitleLink from "./TitleLink";

interface BusinessDetailsProps {
  title: string;
  onClick?: () => void; // optional click handler
}

const BusinessDetails = ({ title, onClick }: BusinessDetailsProps) => {
  return (
    <div className="bg-[#2F2F2F] py-5 px-[30px] max-md:px-[20px]">
      <TitleLink title={title} onClick={onClick} />
    </div>
  );
};

export default BusinessDetails;
