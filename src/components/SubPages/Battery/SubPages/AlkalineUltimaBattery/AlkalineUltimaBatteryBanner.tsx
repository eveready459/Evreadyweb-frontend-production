import Link from "next/link";
import Breadcrumbs from "../../../../common/Breadcrumbs";

export default function AlkalineUltimaBatteryBanner({
  bannerDetails,
}: {
  bannerDetails: any;
}) {
  const desktopVideo = bannerDetails?.desktop?.mediafile?.url;
  const mobileVideo = bannerDetails?.mobile?.mediafile?.url;
  return (
    <section className="relative w-full h-full">
      {/* Breadcrumbs */}
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
       <Breadcrumbs />
      </div>

      {/* Video */}
      <div className="text-[#C2C2C2] w-full relative z-10">
        <div className="w-full overflow-hidden">
          <video
            className="w-full object-cover h-full"
            muted
            playsInline
            autoPlay
            loop
          >
            {/* Mobile first */}
            {mobileVideo && (
              <source
                src={mobileVideo}
                type="video/mp4"
                media="(max-width: 768px)"
              />
            )}
            {/* Desktop */}
            {desktopVideo && (
              <source
                src={desktopVideo}
                type="video/mp4"
                media="(min-width: 769px)"
              />
            )}
          </video>
        </div>
      </div>
    </section>
  );
}
