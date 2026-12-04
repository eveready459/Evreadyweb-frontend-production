import React from 'react'
import MobileAccessoriesHero from './MobileAccessoriesHero'
import FindChargingCompanion from './FindChargingCompanion'
import MobileAccessoriesBanner from './MobileAccessoriesBanner'
import ErrorBoundary from '../common/ErrorBoundary'
import NewProductsSection from '../common/NewProduct/NewProductsSection'
import ReasonEveready from '../common/ReasonSection/ReasonEveready'
import ProductFilter from './ProductFilter'
import Link from 'next/link'
import MAWarrantyForm from '../common/WarrentyForm/MAWarrantyForm'


export default function MobileAccessories({ hero, categoryType, filters, productList, warrentyFormSection, brand, reason, newLaunches }: any) {
  return (
    <main className="flex flex-col w-full relative">
      {/* Sticky Warranty Button */}

      {/* Form CTA for Future */}
      <div className="rotate-270 fixed top-1/2 -translate-y-1/2 right-[-147px] z-[42] max-lg:right-[-131px] max-md:right-[-116px]">
        <Link href={'#mbform'}
          className="btn_red max-lg:!text-[14px] max-md:!text-[12px]"
        >
          Click here to Register Your Warranty
        </Link>
      </div>


      <ErrorBoundary>
        <MobileAccessoriesHero data={hero} />
      </ErrorBoundary>
      <ErrorBoundary>
        <FindChargingCompanion data={categoryType} />
      </ErrorBoundary>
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
            enableWatt={filters.enableWatt}
            enableMah={filters?.enableMah}
            enableAmpere={filters?.enableAmpere}
            // Filters Names
            productCategoryFilterName={filters?.productCategoryFilterName}
            productSubCategoryFilterName={filters?.productSubCategoryFilterName}
            wattFilterName={filters?.wattFilterName}
            mahFilterName={filters?.mahFilterName}
            ampereFilterName={filters?.ampereFilterName}
            // Filters Options
            productCategoryList={filters?.productCategoryList}
            productSubCategoryList={filters?.productSubCategoryList}
            wattLists={filters?.wattLists}
            mahLists={filters?.mahLists}
            ampereLists={filters?.ampereLists}
            // Default Products For Display
            productList={productList}
          />
        </ErrorBoundary>
      </ErrorBoundary>
      <ErrorBoundary>
        <MobileAccessoriesBanner data={brand} />
      </ErrorBoundary>

      <ErrorBoundary>
        <MAWarrantyForm data={warrentyFormSection} />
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
