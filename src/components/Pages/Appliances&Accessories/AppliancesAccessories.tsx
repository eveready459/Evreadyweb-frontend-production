import React from 'react'
import ProductFilter from './ProductFilter'
import ErrorBoundary from '@/components/common/ErrorBoundary'
import ReasonEveready from '@/components/common/ReasonSection/ReasonEveready'
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection'
import AppliancesAccessoriesHero from './AppliancesAccessoriesHero'
import ApplianceAccessoriesBanner from './ApplianceAccessoriesBanner'
import CategoryTypes from './CategoryTypes'
import CampaignsSlider from '@/components/common/CampaignSlider/CampaignsSlider'


export default function AppliancesAccessories({ hero, categoryType, filters, productList, campaign, brand, reason, newLaunches }: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <AppliancesAccessoriesHero data={hero} />
      </ErrorBoundary>
      <ErrorBoundary>
        <CategoryTypes data={categoryType} />
      </ErrorBoundary>
      {/* <ErrorBoundary>
        <CampaignsSlider data={campaign} />
      </ErrorBoundary> */}
      <ErrorBoundary>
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
            enableTypes={filters.enableTypes}
            // Filters Names
            productCategoryFilterName={filters?.productCategoryFilterName}
            productSubCategoryFilterName={filters?.productSubCategoryFilterName}
            typesFilterName={filters?.typesFilterName}
            // Filters Options
            productCategoryList={filters?.productCategoryList}
            productSubCategoryList={filters?.productSubCategoryList}
            productTypesList={filters?.productTypesList}
            // Default Products For Display
            productList={productList}
          />
        </ErrorBoundary>
      </ErrorBoundary>
      <ErrorBoundary>
        <ApplianceAccessoriesBanner data={brand} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ReasonEveready data={reason} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  )
}
