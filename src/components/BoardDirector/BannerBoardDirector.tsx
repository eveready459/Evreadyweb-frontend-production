import Image from 'next/image'
import Breadcrumbs from '../common/Breadcrumbs'

interface BannerProps {
  bannerDetails?: {
    bannerImage?: { url?: string, alt?: string }
    bannerImageMobile?: { url: string, alt: string }
  }
}

export default function BannerBoardDirector({ bannerDetails }: BannerProps) {
  return (
    <section className="relative w-full h-full">
      <div className="absolute top-0 left-0 z-[99] px-12 py-3 flex gap-1 text-[12px] font-light text-[#FFF] italic max-md:px-[20px]">
        <Breadcrumbs />
      </div>

      <div className="w-full relative z-10">
        <div className="relative w-full h-[400px] max-lg:h-[300px] max-md:min-h-[500px] max-sm:min-h-[400px]">
          {bannerDetails?.bannerImage?.url && (
            <Image
              src={bannerDetails.bannerImage.url}
              alt={bannerDetails.bannerImage.alt || "Banner"}
              priority
              fill
              className="object-cover max-md:hidden"
              quality={100}
            />
          )}

          {bannerDetails?.bannerImageMobile?.url && (
            <Image
              src={bannerDetails.bannerImageMobile.url}
              alt={bannerDetails.bannerImageMobile.alt || "Banner"}
              priority
              fill
              className="object-cover max-md:block hidden"
              quality={100}
            />
          )}
        </div>
      </div>
    </section>
  )
}
