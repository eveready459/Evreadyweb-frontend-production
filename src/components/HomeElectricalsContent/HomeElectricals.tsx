import React from "react";
import ExploreCategoryType from "./ExploreCategoryType";
import ErrorBoundary from "../common/ErrorBoundary";
// Common Imports
import NewProductsSection from "../common/NewProduct/NewProductsSection";
import ProductFilter from "./ProductFilter";
import CampaignsSlider from "../common/CampaignSlider/CampaignsSlider";
import ReasonEveready from "../common/ReasonSection/ReasonEveready";
import HomeElectricalsBannerSection from "./HomeElectricalsBannerSection";
import HomeElectricalsBanner from "./HomeElectricalsBanner";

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

export default function HomeElectricals({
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
        <HomeElectricalsBannerSection data={hero} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ExploreCategoryType data={categoryType} />
      </ErrorBoundary>
      {/* <ErrorBoundary>
        <CampaignsSlider data={campaign} />
      </ErrorBoundary> */}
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
          enableProductVariant={filters?.enableProductVariant}
          enableProductSwitchGear={filters.enableProductSwitchGear}
          enableProductPoleType={filters?.enableProductPoleType}
          enableAmpere={filters?.enableAmpere}
          // Filters Names
          productCategoryFilterName={filters?.productCategoryFilterName}
          productVariantFilterName={filters?.productVariantFilterName}
          productSwitchGearFilterName={filters?.productSwitchGearFilterName}
          productPoleTypeFilterName={filters?.productPoleTypeFilterName}
          ampereFilterName={filters?.ampereFilterName}
          // Filters Options
          productCategoryList={filters?.productCategoryList}
          productVariantList={filters?.productVariantList}
          productSwitchGearList={filters?.productSwitchGearList}
          productPoleTypeList={filters?.productPoleTypeList}
          ampereLists={filters?.ampereLists}
          // Default Products For Display
          productList={productList}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <HomeElectricalsBanner data={brand} />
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
