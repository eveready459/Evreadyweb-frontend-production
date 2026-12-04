import ProductDetail from './ProductDetail'
import ProductDetailsBanner from './ProductDetailsBanner'
import ProductDetailsFaq from './ProductDetailsFaq'

export default function ProductDetailsPage({ data }: any) {
  const imageUrl = data?.productDetails?.bannerImage?.url || "";
  const imageAlt = data?.productDetails?.bannerImage?.alt || "";

  return (
    <main className="flex flex-col w-full relative">
      <ProductDetail data={data} />
      {
        (imageUrl && imageUrl !== "") && (imageAlt && imageAlt !== "") &&
        <ProductDetailsBanner url={imageUrl} alt={imageAlt} />
      }
      {
        data?.faq !== undefined &&
        <ProductDetailsFaq data={data?.faq} />
      }
    </main>
  )
}
