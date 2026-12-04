import LightingBannerSection from "./LightingBannerSection";
import ExploreCategoryType from "./ExploreCategoryType";
import LightingBanner from "./LightingBanner";
import ErrorBoundary from "../common/ErrorBoundary";
// Common Imports
import NewProductsSection from "../common/NewProduct/NewProductsSection";
import ProductFilter from "./ProductFilter";
import CampaignsSlider from "../common/CampaignSlider/CampaignsSlider";
import ReasonEveready from "../common/ReasonSection/ReasonEveready";

type Content = {
  newLaunches: any;
  reason: any;
  campaign: any;
  brand: any;
  categoryType: any;
  hero: any;
  filters: any;
  productList: any
};

export default function Lighting({
  hero,
  categoryType,
  campaign,
  productList,
  filters,
  brand,
  reason,
  newLaunches,
}: Content) {
  return (
    <main className="flex flex-col w-full">
      <ErrorBoundary>
        <LightingBannerSection data={hero} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ExploreCategoryType data={categoryType} />
      </ErrorBoundary>
      <ErrorBoundary>
        <CampaignsSlider data={campaign} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ProductFilter
          // Product Type Category
          productTypelist={filters?.productTypelist}
          // Product Card Content Color
          color={filters?.color}
          descColor={filters?.descColor}
          // Product card Bg Images
          normalProductBg={filters?.normalProductBg}
          largeProductBg={filters?.largeProductBg}
          // Filters Conditions
          enableProductCategory={filters?.enableProductCategory}
          enableProductSubCategory={filters?.enableProductSubCategory}
          enableWatt={filters.enableWatt}
          enableProductSize={filters?.enableProductSize}
          enableProductShape={filters?.enableProductShape}
          enableProductFit={filters?.enableProductFit}
          enableProductBase={filters?.enableProductBase}
          enableProductChargingTime={filters?.enableProductChargingTime}
          // Filters Names
          productCategoryFilterName={filters?.productCategoryFilterName}
          productSubCategoryFilterName={filters?.productSubCategoryFilterName}
          wattFilterName={filters?.wattFilterName}
          productSizeFilterName={filters?.productSizeFilterName}
          productShapeFilterName={filters?.productShapeFilterName}
          productFitFilterName={filters?.productFitFilterName}
          productChargingTimeFilterName={filters?.productChargingTimeFilterName}
          productBaseFilterName={filters?.productBaseFilterName}
          // Filters Options
          productCategoryList={filters?.productCategoryList}
          productSubCategoryList={filters?.productSubCategoryList}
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
        <LightingBanner data={brand} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ReasonEveready data={reason} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  );
}
