"use client";
import Image from "next/image";
import React from "react";

const committees = [
  {
    title: (
      <>
        STAKEHOLDERS <br /> RELATIONSHIP
      </>
    ),
    members: [
      { name: "Mr. Mahesh Shah", role: "Chairman" },
      { name: "Ms. Arundhuti Dhar", role: "Member" },
      { name: "Mr. Suvamoy Saha", role: "Member" },
    ],
  },
  {
    title: (
      <>
        STAKEHOLDERS <br /> RELATIONSHIP
      </>
    ),
    members: [
      { name: "Mr. Mahesh Shah", role: "Chairman" },
      { name: "Ms. Arundhuti Dhar", role: "Member" },
      { name: "Mr. Suvamoy Saha", role: "Member" },
    ],
  },
  {
    title: (
      <>
        RISK <br /> MANAGEMENT
      </>
    ),
    members: [
      { name: "Mr. Suvamoy Saha", role: "Chairman" },
      { name: "Mr. Girish Mehta", role: "Member" },
      { name: "Mr. Sourav Bhagat", role: "Member" },
      { name: "Mr. Roshan L. Joseph", role: "Member" },
    ],
  },
];

const nominationCommittee = {
  title: "NOMINATION AND REMUNERATION",
  members: [
    { name: "Mr. Roshan L Joseph", role: "Chairman" },
    { name: "Mr. Mahesh Shah", role: "Member" },
    { name: "Mr. Girish Mehta", role: "Member" },
    { name: "Mr. Mohit Burman", role: "Member" },
    { name: "Mr. Girish Mehta", role: "Member" },
    { name: "Mr. Mohit Burman", role: "Member" },
  ],
};

export default function StakeholdersCommittees() {
  return (
    <section className="bg-white py-16 w-full max-xl:pb-0">
      <div className="w-full mx-auto">
        {/* First 3 Committees */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {committees.map((committee, idx) => (
            <div
              key={idx}
              className="text-white p-6 md:p-8 relative overflow-hidden h-[589px] max-xl:h-[500px]"
            >
              <div className="relative z-20">
                <h3 className="text-[30px] max-lg:text-[27px] leading-[100%] tracking-[0%] font-light text-[#FFF] text-left italic uppercase mt-6 mb-10">
                  {committee.title}
                </h3>

                <ul className="space-y-4">
                  {committee.members.map((member, i) => (
                    <li key={i} className="pb-2 flex flex-col gap-3 max-xl:gap-1 group transition">
                      <span className="text-[20px] leading-[100%] tracking-[0%] font-semibold text-[#F5F5F5] text-left transition-colors duration-300 group-hover:text-[#EE1C25]">
                        {member.name}
                      </span>
                      <span className="text-[16px] leading-[100%] tracking-[0%] font-normal text-[#C7C7C7] text-left">
                        {member.role}
                      </span>
                      {i !== committee.members.length - 1 && (
                        <div className="flex justify-center mt-[15px]">
                          <Image
                            src={"/images/stackholder_devider.png"}
                            alt="Divider"
                            width={939}
                            height={3}
                            priority
                          />
                        </div>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
              <span className="absolute top-0 left-0 z-10 w-full bottom-0">
                <Image
                  priority
                  src="/images/stackholder_bg.jpg"
                  alt="stackholder bg"
                  className="w-full h-full object-cover"
                  fill
                  quality={100}
                />
              </span>
            </div>
          ))}
        </div>

        {/* Nomination and Remuneration (Full-width Section) */}
        <div className="mt-6">
          <div className="text-white p-6 md:p-8 relative overflow-hidden !pb-15">
            <div className="relative z-20">
              <h3 className="text-[30px] leading-[100%] tracking-[0%] font-light text-[#FFF] text-left italic uppercase mt-6 mb-10">
                {nominationCommittee.title}
              </h3>

              <ul className="grid grid-cols-1 md:grid-cols-3 gap-x-12 gap-y-6">
                {nominationCommittee.members.map((member, i) => (
                  <li key={i} className="pb-2 flex flex-col gap-3 max-xl:gap-1 group transition">
                    <span className="text-[20px] leading-[100%] tracking-[0%] font-semibold text-[#F5F5F5] text-left  transition-colors duration-300 group-hover:text-[#EE1C25]">
                      {member.name}
                    </span>
                    <span className="text-[16px] leading-[100%] tracking-[0%] font-normal text-[#C7C7C7] text-left">
                      {member.role}
                    </span>
                   
                      <div className="flex justify-center mt-[15px]">
                        <Image
                          src={"/images/stackholder_devider.png"}
                          alt="Divider"
                          width={939}
                          height={3}
                          priority
                        />
                      </div>
                  </li>
                ))}
              </ul>
            </div>
            <span className="absolute top-0 left-0 z-10 w-full bottom-0">
              <Image
                priority
                src="/images/stackholder_bg_full.jpg"
                alt="stackholder bg"
                className="w-full h-full object-cover"
                fill
                quality={100}
              />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
