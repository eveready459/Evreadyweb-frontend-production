import ErrorBoundary from '@/components/common/ErrorBoundary'
import React from 'react'
import FaqSection from '@/components/common/FaqSection'
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection'
import CampaignsSlider from '@/components/common/CampaignSlider/CampaignsSlider'
import BatterySubSubPageProductFilter from '../BatterySubSubPageProductFilter'
import BannerSubPage from '@/components/SubPages/CommonComponents/BannerSubPage'

export default async function ShaktiCarbonZincBatteries({ bannerDetails, campaign, faqSection, newLaunches, filters, productList, categoryHeadingOne }: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerSubPage bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <BatterySubSubPageProductFilter
          // h1 Heading 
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

          // Product List For Display
          productList={productList}
          // Filters Conditions
          enableSize={filters?.enableSize}
          enableShelfLife={filters?.enableShelfLife}
          // Filters Names
          sizeFilterName={filters?.sizeFilterName}
          shelfLifeFilterName={filters?.shelfLifeFilterName}
          // Filters Options
          productSizeLists={filters?.productSizeLists}
          shelfLifeLists={filters?.shelfLifeLists}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <CampaignsSlider data={campaign} />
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
