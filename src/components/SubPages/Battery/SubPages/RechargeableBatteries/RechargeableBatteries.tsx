import ErrorBoundary from '@/components/common/ErrorBoundary'
import React from 'react'
import FaqSection from '@/components/common/FaqSection'
import NewProductsSection from '@/components/common/NewProduct/NewProductsSection'
import BannerSubPage from '@/components/SubPages/CommonComponents/BannerSubPage'
import ProductSubCategoriesDetails from '@/components/SubPages/CommonComponents/ProductSubCategoriesDetails'
import BatterySubSubPageProductFilter from '../../SubSubPages/BatterySubSubPageProductFilter'

export default async function RechargeableBatteries({ bannerDetails, faqSection, newLaunches, filters, productList, categoryHeadingOne }: any) {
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

          // Product List For Display
          productList={productList}
          // Filters Conditions
          enableSize={filters?.enableSize}
          enableShelfLife={filters?.enableShelfLife}
          enableBrand={filters?.enableBrand}

          // Filters Names
          sizeFilterName={filters?.sizeFilterName}
          shelfLifeFilterName={filters?.shelfLifeFilterName}
          brandFilterName={filters?.brandFilterName}

          // Filters Options
          productSizeLists={filters?.productSizeLists}
          shelfLifeLists={filters?.shelfLifeLists}
          productBrandLists={filters?.productBrandLists}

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
