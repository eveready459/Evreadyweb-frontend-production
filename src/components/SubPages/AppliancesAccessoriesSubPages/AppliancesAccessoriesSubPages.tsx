import React from 'react'
import BannerSection from './BannerSection';
import ProductFilter from './ProductFilter';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection';


export default async function AppliancesAccessoriesSubPages({ bannerDetails, newLaunches, filters, productList, categoryHeadingOne }: any) {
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
          productSubCategory={filters?.productSubCategory}
          // Filters Conditions
          enableTypes={filters?.enableTypes}
          // Filters Names
          typesFilterName={filters?.typesFilterName}
          // Filters Data
          productTypesList={filters?.productTypesList}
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
