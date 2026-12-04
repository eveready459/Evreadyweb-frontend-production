import Image from "next/image";
import LexicalViewer from "@/components/common/LexicalViewer";
type Contact = {
  desktopBgImage: {
    url: string,
    alt: string
  },
  mobileBgImage: {
    url: string,
    alt: string
  },
  mobileImage: {
    url: string,
    alt: string
  },
  qrCode: {
    url: string,
    alt: string
  },
  heading: string,
  details: any,
  button: {
    buttonTitle: string;
    buttonUrl: string
  },
  connectDetails: any,

}

const WhatappSection = ({ data }: { data: Contact }) => {
  return (
    <>
      <section className="relative w-full text-white px-13 pt-20 pb-14 max-md:px-10 max-sm:px-[20px] max-sm:pt-10">
        <div className="w-full">


          {/* ---- Content ---- */}
          <div className="absolute z-10 bottom-[32px] max-w-[1280px] mx-auto grid grid-cols-2 max-lg:grid-cols-1 max-lg:mx-auto items-center gap-10 px-10 max-xl:pl-0 py-6 max-md:grid-cols-1 max-md:px-5">
            {/* Left: Phone with QR */}
            <div className="flex justify-center relative">
              {data?.mobileImage?.url &&
                <Image
                  src={data?.mobileImage?.url}
                  alt={data?.mobileImage?.alt}
                  width={481}
                  height={400}
                  className="object-contain max-sm:-ml-20"
                  priority
                  quality={100}
                />
              }

              {/* QR overlay */}
              <div className="absolute z-10  translate-x-28 max-xl:translate-x-26 max-lg:translate-x-28 max-sm:translate-x-12 top-20 w-[180px] h-[180px] max-xl:w-[120px] max-xl:h-[120px] flex flex-col items-center justify-center bg-transparent rounded-md p-2">
                {
                  data?.qrCode?.url &&
                  <Image
                    src={data?.qrCode?.url}
                    alt={data?.qrCode?.alt}
                    width={130}
                    height={130}
                    className="object-contain"
                    priority
                    quality={100}
                  />
                }
                <p className="text-black text-sm my-2">Scan to access</p>
              </div>
            </div>

            {/* Right: Text + CTA */}
            <div className="flex flex-col gap-5 max-lg:px-10 max-lg:pb-10 max-sm:px-0">
              <h2 className="text-[50px] max-xl:text-[42px] max-xl:mt-10 max-lg:mt-0 max-sm:text-[26px] text-[#EE1C25] font-normal leading-[80%] tracking-[-4%] capitalize italic">
                {data?.heading}
              </h2>
              <div className="text-[16px] max-sm:text-[14px] font-normal text-[#FFF] leading-[23px] tracking-[0%] max-w-[480px] max-xl:max-w-[400px]">
                {/* WhatsApp Us for services related interaction. Languages offered:
                English / हिन्दी / తెలుగు / தமிழ்
                <br />
                Available 24 Hours / 7 days */}
                <LexicalViewer value={data?.details} />
              </div>

              <div className="flex flex-row gap-9 items-center max-sm:gap-3">
                <button
                  type="button"
                  className="btn_red"
                >
                  {data?.button?.buttonTitle}
                </button>
                <div className="text-[18px] max-sm:text-[14px] font-normal text-[#FFF] leading-[23px] tracking-[0%] max-w-[480px]">
                  <LexicalViewer value={data?.connectDetails} />
                </div>
              </div>
            </div>
          </div>
          {/* ---- End Content ---- */}

          {/* Desktop Background */}
          <div className="relative w-full h-[383px] max-2xl:h-[370px] max-xl:h-[320px] max-lg:h-[596px] max-md:min-h-[496px]">
            {
              data?.desktopBgImage?.url &&
              <Image
                src={data?.desktopBgImage?.url}
                alt={data?.desktopBgImage?.alt}
                fill
                className="object-cover max-lg:hidden"
                priority
                quality={100}
              />
            }
            {
              data?.mobileBgImage?.url &&
              <Image
                src={data?.mobileBgImage?.url}
                alt={data?.mobileBgImage?.alt}
                fill
                className="object-cover max-lg:block hidden"
                priority
                quality={100}
              />

            }
          </div>
        </div>
      </section>
    </>
  );
};

export default WhatappSection;
