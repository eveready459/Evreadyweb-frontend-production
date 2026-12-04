import React from 'react'
import FlashlightBannerSection from './FlashlightBannerSection'
import FlashlightBanner from './FlashlightBanner'
// Commpon Imports
import ExploreCategoryType from '../common/ExploreCategoryType/ExploreCategoryType'
import CampaignsSlider from '../common/CampaignSlider/CampaignsSlider'
import NewProductsSection from '../common/NewProduct/NewProductsSection'
import ErrorBoundary from '../common/ErrorBoundary'
import ProductFilter from './ProductFilter'
import ReasonEveready from '../common/ReasonSection/ReasonEveready'
import FaqSection from '../common/FaqSection'

type Content = {
    newLaunches: any
    reason: any
    brand: any
    categoryType: any
    hero: any
    campaign: any
    filters: any
    productlist: any
    faqSection: any
}

export default function Flashlight({ newLaunches, reason, brand, hero, categoryType, campaign, filters, productlist, faqSection }: Content) {
    return (
        <main className="flex flex-col w-full">
            <ErrorBoundary>
                <FlashlightBannerSection data={hero} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ExploreCategoryType data={categoryType} />
            </ErrorBoundary>
            <ErrorBoundary>
                <CampaignsSlider data={campaign} />
            </ErrorBoundary>
            <ErrorBoundary>
                <FlashlightBanner data={brand} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ReasonEveready data={reason} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ProductFilter
                    productTypelist={filters?.productTypelist}
                    // Product Card Content Color
                    color={filters?.color}
                    descColor={filters?.descColor}
                    // Product card Bg Images
                    normalProductBg={filters?.normalProductBg}
                    largeProductBg={filters?.largeProductBg}
                    // Filters Conditions
                    enableBrand={filters?.enableBrand}
                    enableChargingType={filters?.enableChargingType}
                    enableSubSegment={filters.enableSubSegment}
                    enableMaterial={filters.enableMaterial}
                    enableSize={filters.enableSize}
                    enableRechargeableLantern={filters.enableRechargeableLantern}
                    enablePowerSource={filters?.enablePowerSource}


                    // Filters Names
                    brandFilterName={filters?.brandFilterName}
                    chargingTypeFilterName={filters?.chargingTypeFilterName}
                    subSegmentFilterName={filters?.subSegmentFilterName}
                    materialFilterName={filters?.materialFilterName}
                    sizeFilterName={filters?.sizeFilterName}
                    rechargeableLanternName={filters?.rechargeableLanternName}
                    powerSourceName={filters?.powerSourceName}
                    // Filters Options
                    productBrandLists={filters?.productBrandLists}
                    productChargingTypeLists={filters?.productChargingTypeLists}
                    productSubSegmentLists={filters?.productSubSegmentLists}
                    productMaterialists={filters?.productMaterialists}
                    productSizeLists={filters?.productSizeLists}
                    productRechargeableLanternLists={filters?.productRechargeableLanternLists}
                    productPowerSourceLists={filters?.productPowerSourceLists}
                    // Falshlight Product List
                    productList={productlist}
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
