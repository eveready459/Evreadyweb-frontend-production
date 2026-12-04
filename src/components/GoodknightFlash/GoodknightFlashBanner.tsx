import Image from "next/image";
import Link from "next/link";

export default function GoodknightFlashBanner() {

  const socialLinks = [
    {
      name: "Instagram",
      href: "https://www.instagram.com/eveready.india/",
      icon: "/images/instagram-brands-solid-full.svg",
    },
    {
      name: "LinkedIn",
      href: "https://www.linkedin.com/company/eveready-industries-india-ltd/posts/?feedView=all",
      icon: "/images/square-linkedin-brands-solid-full.svg",
    },
    {
      name: "YouTube",
      href: "https://www.youtube.com/user/EvereadyIndia",
      icon: "/images/youtube-brands-solid-full.svg",
    },
    {
      name: "Facebook",
      href: "https://www.facebook.com/EvereadyIndia/",
      icon: "/images/facebook-f-brands-solid-full.svg",
    },
    {
      name: "X",
      href: "https://x.com/EvereadyIndia",
      icon: "/images/x-twitter-brands-solid-full.svg",
    },
  ];
  return (
    <div className="bg-[linear-gradient(176deg,rgba(238,28,37,1)_0%,rgba(57,28,30,1)_100%)] fixed w-[130px] h-screen left-0 flex flex-col justify-end items-center py-6 max-md:static max-md:w-full max-md:bg-transparent max-md:h-[99px]">
      <div className="absolute left-0 top-4 w-[150px] max-md:bg-[linear-gradient(176deg,rgba(238,28,37,1)_0%,rgba(57,28,30,1)_100%)] max-md:w-full max-md:p-3 max-md:fixed max-md:top-0">
        <Image
          src="/images/Ultima-logo_new.png"
          alt=""
          width={150}
          height={113}
          quality={100}
          priority
          className="w-full max-w-[130px] h-auto"
        />
      </div>

      <div className="flex flex-col gap-4 mb-4 pb-[100px] max-md:pb-4 max-md:flex-row max-md:fixed max-md:bottom-5 max-md:left-0 max-md:right-0 max-md:justify-between max-md:bg-[#ee1c25] max-md:w-[90%] max-md:mx-auto max-md:p-4 max-md:mb-0 max-md:rounded-2xl max-md:hidden">
        {socialLinks.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            target="_blank"
            className="w-9 h-9 border border-white rounded-full flex items-center justify-center"
          >
            <Image
              src={item.icon}
              alt={item.name}
              width={20}
              height={20}
              className="object-contain"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}
