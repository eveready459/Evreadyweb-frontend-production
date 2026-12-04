import BannerSection from "./BannerSection";
import ProductFilter from "./ProductFilter";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import FaqSection from "@/components/common/FaqSection";
import NewProductsSection from "@/components/common/NewProduct/NewProductsSection";

export default async function LightingSubSubPages({
  bannerDetails,
  newLaunches,
  faqSection,
  filters,
  productList,
  categoryHeadingOne
}: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerSection bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ProductFilter
          // H1 Heading
          heading={categoryHeadingOne}
          // Product Type Category
          productTypelist={filters?.productTypelist}
          // Product Category
          productCategory={filters?.productCategory}
          // Product Sub Category
          productSubCategory={filters?.productSubCategory}
          // Product Card Content Color
          color={filters?.color}
          descColor={filters?.descColor}
          // Product card Bg Images
          normalProductBg={filters?.normalProductBg}
          largeProductBg={filters?.largeProductBg}
          // Filters Conditions
          enableWatt={filters.enableWatt}
          enableProductSize={filters?.enableProductSize}
          enableProductShape={filters?.enableProductShape}
          enableProductChargingTime={filters?.enableProductChargingTime}
          enableProductFit={filters?.enableProductFit}
          enableProductBase={filters?.enableProductBase}

          // Filters Names
          wattFilterName={filters?.wattFilterName}
          productSizeFilterName={filters?.productSizeFilterName}
          productShapeFilterName={filters?.productShapeFilterName}
          productFitFilterName={filters?.productFitFilterName}
          productChargingTimeFilterName={filters?.productChargingTimeFilterName}
          productBaseFilterName={filters?.productBaseFilterName}

          // Filters Data
          wattLists={filters?.wattLists}
          productSizeList={filters?.productSizeList}
          productShapeList={filters?.productShapeList}
          productFitList={filters?.productFitList}
          productChargingTimeList={filters?.productChargingTimeList}
          productBaseList={filters?.productBaseList}

          // Default Products For Display
          productList={productList}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <FaqSection faqSection={faqSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  );
}
