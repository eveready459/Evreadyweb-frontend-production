import ErrorBoundary from '@/components/common/ErrorBoundary'
import React from 'react'
import FaqSection from '@/components/common/FaqSection'
import BannerSubPage from '../../../CommonComponents/BannerSubPage'
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection'
import BatterySubSubPageProductFilter from '../../SubSubPages/BatterySubSubPageProductFilter'

export default async function UnirossRechargeableAlkalineBatteries({ bannerDetails, faqSection, newLaunches, filters, productList, categoryHeadingOne }: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerSubPage bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <BatterySubSubPageProductFilter
          // H1 Heading 
          heading={categoryHeadingOne}
          // Product Color
          color={filters?.color}
          descColor={filters?.descColor}
          // Product card Bg Images
          normalProductBg={filters?.normalProductBg}
          largeProductBg={filters?.largeProductBg}

          // Product Type List & Product Sub Category Details
          productTypelist={filters?.productTypelist}
          productSubCategory={filters?.productSubCategory}
          productBrand={filters?.productBrand}

          // Product List For Display
          productList={productList}
          // Filters Conditions
          enableSize={filters?.enableSize}
          enableBatteryType={filters?.enableBatteryType}
          // Filters Names
          sizeFilterName={filters?.sizeFilterName}
          batteryTypeFilterName={filters?.batteryTypeFilterName}
          // Filters Options
          productSizeLists={filters?.productSizeLists}
          productBatteryTypeList={filters?.productBatteryTypeList}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <FaqSection faqSection={faqSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  )
}
