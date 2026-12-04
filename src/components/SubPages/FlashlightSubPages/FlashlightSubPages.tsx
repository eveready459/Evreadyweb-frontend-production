import React from 'react'
import ErrorBoundary from '../../common/ErrorBoundary'
import FlashlightSubPagesBanner from './FlashlightSubPagesBanner'
import FlashlightSubPagesIntro from './FlashlightSubPagesIntro'
import FlashlightSubPagesSlider from './FlashlightSubPagesSlider'
import FaqSection from '@/components/common/FaqSection'
import ProductFilter from './ProductFilter'

type Content = {
    bannerDetails: any;
    subHero: any;
    usage: any;
    faqSection: any;
    filters: any
    productlist: any
    categoryHeadingOne: string

}
export default function FlashlightSubPages({ bannerDetails, subHero, usage, faqSection, filters, productlist, categoryHeadingOne }: Content) {
    return (
        <main className="flex flex-col w-full relative">
            <ErrorBoundary>
                <FlashlightSubPagesBanner data={bannerDetails} />
            </ErrorBoundary>
            <ErrorBoundary>
                <FlashlightSubPagesIntro data={subHero} />
            </ErrorBoundary>
            <ErrorBoundary>
                <FlashlightSubPagesSlider data={usage} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ProductFilter
                    // H1 Heading
                    heading={categoryHeadingOne}
                    // Color
                    color={filters?.color}
                    descColor={filters?.descColor}
                    // Product card Bg Images
                    normalProductBg={filters?.normalProductBg}
                    largeProductBg={filters?.largeProductBg}

                    // Default Data To Be Used in Fetching Products
                    productTypeList={filters?.productTypeList}
                    productBrand={filters?.productBrand}
                    productChargingType={filters?.productChargingType}

                    // Enable & Disable Filters
                    enableSubSegment={filters?.enableSubSegment}
                    enableMaterial={filters?.enableMaterial}
                    enableSize={filters?.enableSize}
                    enableRechargeableLantern={filters?.enableRechargeableLantern}
                    enablePowerSource={filters?.enablePowerSource}

                    // Filters Names
                    subSegmentFilterName={filters?.subSegmentFilterName}
                    materialFilterName={filters?.materialFilterName}
                    sizeFilterName={filters?.sizeFilterName}
                    rechargeableLanternFilterName={filters?.rechargeableLanternFilterName}
                    powerSourceName={filters?.powerSourceName}

                    // Filters Options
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
        </main>
    )
}
