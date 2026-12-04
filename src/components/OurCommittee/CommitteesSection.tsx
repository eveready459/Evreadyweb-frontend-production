import Image from "next/image";

type Member = {
  memberName: string;
  memberRole: "Chairman" | "Member";
};

type Committee = {
  committeeTitle: string;
  members: Member[];
  backgroundImage: {
    url: string,
    alt: string
  },
  dividerImage: {
    url: string,
    alt: string
  }
}

type CommitteeList = {
  backgroundImage: {
    url: string,
    alt: string
  },
  dividerImage: {
    url: string,
    alt: string
  }
  list: {
    committeeTitle: string,
    members: Member[]
  }[]
}

const CommitteeCard = ({ committeeTitle, members, backgroundImage, dividerImage }: Committee) => {
  return (
    <div className="text-white p-6 md:p-8 relative overflow-hidden h-full">
      <div className="relative z-20">
        <h3 className="text-[30px] max-2xl:text-[26px] max-xl:text-[24px] max-xl:pr-[0px] leading-[130%] tracking-[0%] font-light text-[#FFF] text-left italic uppercase mt-6 max-xl:mt-4 mb-10 max-xl:mb-6 pr-10 min-h-[78px] max-md:min-h-auto">
          {committeeTitle}
        </h3>
        <ul className="space-y-3">
          {members.map((member: Member, index: number) => (
            <li
              key={index}
              className="pb-2 flex flex-col gap-1 group transition max-xl:gap-1"
            >
              <span className="text-[20px] max-xl:text-[18px] max-md:text-[17px] leading-[100%] tracking-[0%] font-semibold text-[#F5F5F5] text-left transition-colors duration-300 group-hover:text-[#EE1C25]">{member?.memberName}</span>
              <span className="text-[16px] leading-[100%] tracking-[0%] font-normal text-[#C7C7C7] text-left">{member?.memberRole}</span>
              {index !== members.length - 1 && (
                <div className="flex justify-center mt-[13px]">
                  {
                    dividerImage?.url &&
                    <Image
                      src={dividerImage?.url}
                      alt={dividerImage?.alt}
                      width={939}
                      height={3}
                      priority
                    />
                  }
                </div>
              )}
            </li>
          ))}
        </ul>
      </div>
      <span className="absolute top-0 left-0 z-10 w-full bottom-0 bg-[#111111]">
        {
          backgroundImage?.url &&
          <Image
            priority
            src={backgroundImage?.url}
            alt={backgroundImage?.alt}
            className="w-full object-cover"
            width={461}
            height={535}
            quality={100}
          />
        }
      </span>
    </div>
  );
};

export default function CommitteesSection({ list, backgroundImage, dividerImage }: CommitteeList) {
  return (
    <section className="w-full py-12 px-13 max-xl:px-[20px]">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {list.map((committee, index) => (
          <CommitteeCard key={index} committeeTitle={committee.committeeTitle} members={committee?.members} backgroundImage={backgroundImage} dividerImage={dividerImage} />
        ))}
      </div>
    </section>
  );
}
