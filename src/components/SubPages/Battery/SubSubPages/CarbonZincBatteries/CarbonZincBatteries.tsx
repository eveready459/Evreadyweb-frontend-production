import ErrorBoundary from '@/components/common/ErrorBoundary'
import React from 'react'
import FaqSection from '@/components/common/FaqSection'
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection'
import CampaignsSlider from '@/components/common/CampaignSlider/CampaignsSlider'
import BannerSubPage from '../../../CommonComponents/BannerSubPage'
import BatterySubSubPageProductFilter from '../BatterySubSubPageProductFilter'

export default async function CarbonZincBatteries({ bannerDetails, newLaunches, campaign, faqSection, filters, productList, categoryHeadingOne }: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerSubPage bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <BatterySubSubPageProductFilter
          // H1 Heding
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
          enableShelfLife={filters?.enableShelfLife}
          // Filters Names
          sizeFilterName={filters?.sizeFilterName}
          shelfLifeFilterName={filters?.shelfLifeFilterName}
          // Filters Options
          productSizeLists={filters?.productSizeLists}
          shelfLifeLists={filters?.shelfLifeLists}
        />
      </ErrorBoundary>
      {
        campaign.points.length >= 1 &&
        <ErrorBoundary>
          <CampaignsSlider data={campaign} />
        </ErrorBoundary>
      }
      <ErrorBoundary>
        <FaqSection faqSection={faqSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  )
}
