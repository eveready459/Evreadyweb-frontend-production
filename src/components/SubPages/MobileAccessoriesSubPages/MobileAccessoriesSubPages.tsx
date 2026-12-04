import React from 'react'
import BannerSection from './BannerSection';
import ProductFilter from './ProductFilter';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection';


export default async function LightingSubSubPages({ bannerDetails, newLaunches, filters, productList, categoryHeadingOne }: any) {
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
          // Product Card Content Color
          color={filters?.color}
          descColor={filters?.descColor}
          // Product card Bg Images
          normalProductBg={filters?.normalProductBg}
          largeProductBg={filters?.largeProductBg}
          // Product Type Category
          productTypelist={filters?.productTypelist}
          // Product Category
          productCategory={filters?.productCategory}
          // Filters Conditions
          enableProductSubCategory={filters?.enableProductSubCategory}
          enableWatt={filters.enableWatt}
          enableMah={filters?.enableMah}
          enableAmpere={filters?.enableAmpere}
          // Filters Names
          productSubCategoryFilterName={filters?.productSubCategoryFilterName}
          wattFilterName={filters?.wattFilterName}
          mahFilterName={filters?.mahFilterName}
          ampereFilterName={filters?.ampereFilterName}
          // Filters Data
          productSubCategoryList={filters?.productSubCategoryList}
          wattLists={filters?.wattLists}
          mahLists={filters?.mahLists}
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
