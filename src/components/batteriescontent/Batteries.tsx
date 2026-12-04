import React from 'react'
import BatteriesHero from './BatteriesHero'
import BatteryBanner from './BatteryBanner'
import NewProductsSection from '../common/NewProduct/NewProductsSection'
import ExploreCategoryType from '../common/ExploreCategoryType/ExploreCategoryType'
import CampaignsSlider from '../common/CampaignSlider/CampaignsSlider'
import ErrorBoundary from '../common/ErrorBoundary'
import ProductFilter from './ProductFilter'
import ReasonEveready from '../common/ReasonSection/ReasonEveready'

type content = {
  hero: any,
  battery: any,
  brand: any,
  newLaunches: any,
  reasons: any,
  campaign: any,
  filters: any,
  productlist: any
  categoryHeadingOne: string
}
export default function Batteries({ hero, battery, brand, reasons, campaign, categoryHeadingOne, filters, productlist, newLaunches }: content) {
  return (
    <main className="flex flex-col w-full">
      <ErrorBoundary>
        <BatteriesHero slides={hero} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ExploreCategoryType data={battery} />
      </ErrorBoundary>
      <ErrorBoundary>
        <CampaignsSlider data={campaign} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ProductFilter
        // H1 Heading
          heading={categoryHeadingOne}
          productTypelist={filters?.productTypelist}
          // Product Color
          color={filters?.color}
          descColor={filters?.descColor}
          // Product card Bg Images
          normalProductBg={filters?.normalProductBg}
          largeProductBg={filters?.largeProductBg}
          // Filters Conditions
          enableSize={filters?.enableSize}
          enableBrand={filters?.enableBrand}
          enableBatteryType={filters?.enableBatteryType}
          enableShelfLife={filters?.enableShelfLife}
          // Filters Names
          sizeFilterName={filters?.sizeFilterName}
          brandFilterName={filters?.brandFilterName}
          batteryTypeFilterName={filters?.batteryTypeFilterName}
          shelfLifeFilterName={filters?.shelfLifeFilterName}
          // Filters Options
          productSizeLists={filters?.productSizeLists}
          productBrandList={filters?.productBrandList}
          productBatteryTypeList={filters?.productBatteryTypeList}
          shelfLifeLists={filters?.shelfLifeLists}
          // Product List
          productList={productlist}
        />
      </ErrorBoundary>
      <ErrorBoundary>
        <BatteryBanner brand={brand} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ReasonEveready data={reasons} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  )
}