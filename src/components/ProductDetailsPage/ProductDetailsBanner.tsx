import Image from 'next/image'

export default function ProductDetailsBanner({ url, alt }: { url: string, alt: string }) {
    return (
        <section className="relative w-full text-white p-12 pt-0 max-md:p-0 max-md:pb-10">
            <div className="w-full">
                <div className="w-full">
                    {
                        url &&
                        <Image src={url} alt={alt} className="object-cover w-full h-auto" loading='lazy' width={1600} height={400} quality={100} />
                    }
                </div>
            </div>
        </section>
    )
}
