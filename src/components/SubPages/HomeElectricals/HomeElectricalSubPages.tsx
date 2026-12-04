import React from 'react'
import BannerSection from './BannerSection';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection';
import ProductFilter from './ProductFilter';


export default async function HomeElectricalSubPages({ bannerDetails, newLaunches, filters, productList, categoryHeadingOne
}: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerSection bannerDetails={bannerDetails}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <ProductFilter
          // H1 Heading
          heading={categoryHeadingOne}
          // Product Type Category
          productTypelist={filters?.productTypelist}
          // Product Card Content Color
          color={filters?.color}
          descColor={filters?.descColor}
          // Product card Bg Images
          normalProductBg={filters?.normalProductBg}
          largeProductBg={filters?.largeProductBg}
          // Product Category By Default
          productCategory={filters?.productCategory}
          // Filters Conditions
          enableProductVariant={filters?.enableProductVariant}
          enableProductSwitchGear={filters.enableProductSwitchGear}
          enableProductPoleType={filters?.enableProductPoleType}
          enableAmpere={filters?.enableAmpere}
          // Filters Names
          productVariantFilterName={filters?.productVariantFilterName}
          productSwitchGearFilterName={filters?.productSwitchGearFilterName}
          productPoleTypeFilterName={filters?.productPoleTypeFilterName}
          ampereFilterName={filters?.ampereFilterName}
          // Filters Options
          productVariantList={filters?.productVariantList}
          productSwitchGearList={filters?.productSwitchGearList}
          productPoleTypeList={filters?.productPoleTypeList}
          ampereLists={filters?.ampereLists}
          // Default Products For Display
          productList={productList}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  )
}
