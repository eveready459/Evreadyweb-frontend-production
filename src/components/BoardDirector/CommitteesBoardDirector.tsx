"use client";
import React, { useState, useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";
import StakeholdersCommittees from "./StakeholdersCommittees";
import DirectorPopup from "./DirectorPopup";

interface Director {
  directorsName: string;
  directorDesignation: string;
  directorImage: { url: string };
  directorDetails: any;
  otherDirectorships: { companyname: string, position: string, id: string }[]
  id: string;
}

interface Committee {
  title: string;
  members: Director[];
}

interface CommitteesBoardDirectorProps {
  boardOfDirectorSection?: {
    primaryHeading?: string;
    secondaryHeading?: string;
    Directordescription?: string;
  };
  boradOfDirectorList?: Director[];
  leadershipList?: Committee[];
}

export default function CommitteesBoardDirector({
  boardOfDirectorSection,
  boradOfDirectorList = [],
}: CommitteesBoardDirectorProps) {
  const [selectedDirector, setSelectedDirector] = useState<Director | null>(null);

  return (
    <section className="bg-white py-12">
      {/* Board of Directors */}
      {boradOfDirectorList.length > 0 && (
        <div className="">
          <div className="text-center max-w-[1237px] w-full mx-auto max-xl:px-5 max-md:px-3">
            <h1 className="text-[40px] max-md:text-[35px] max-md:mb-1 max-sm:text-[30px] leading-[94%] tracking-[-4%] font-light text-[#070707] uppercase italic">
              {boardOfDirectorSection?.primaryHeading}
            </h1>
            <h3 className="text-[40px] max-md:text-[35px] max-sm:text-[30px] leading-[94%] tracking-[-4%] font-extrabold text-[#EE1C25] uppercase italic">
              {boardOfDirectorSection?.secondaryHeading}
            </h3>
            <p className="text-[20px] max-md:text-[18px] max-sm:text-[14px] leading-[124%] tracking-[-4%] font-normal text-[#4B4B4B] text-center mt-4">
              {boardOfDirectorSection?.Directordescription
              }
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-12 px-13 max-lg:px-5 max-md:px-3 items-stretch">
            {boradOfDirectorList.map((member, i) => (
              <div key={i} className="px-2 mb-5">
                <div className="relative bg-white border border-[#C7C7C7] max-md:max-w-[334px] max-md:mx-auto text-center group hover:bg-[#EE1C25] transition duration-700 h-full flex flex-col">
                  <div className="relative w-full h-[361px] transition duration-500 bg-[#cdcdcd]">
                    <Image
                      src={member.directorImage?.url || ""}
                      alt={member.directorsName}
                      fill
                      quality={100}
                      className="object-cover object-top"
                    />
                  </div>
                  <div
                    className="p-4 w-full text-left relative z-10 cursor-pointer"
                    onClick={() => setSelectedDirector(member)}
                  >
                    <h5 className="text-[20px] max-xl:text-[18px] max-md:text-[16px] font-semibold text-[#000] mb-2 group-hover:text-white transition">
                      {member.directorsName}
                    </h5>
                    <p className="text-[16px] max-xl:text-[15px] max-md:text-[14px] font-normal text-[#747474] group-hover:text-white transition">
                      {member.directorDesignation}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Popup Component */}
      <DirectorPopup
        director={selectedDirector}
        onClose={() => setSelectedDirector(null)}
      />
    </section>
  );
}
