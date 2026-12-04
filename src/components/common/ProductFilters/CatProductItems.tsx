"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import CategorySidebar from "./CategorySidebar";
import NotFound from "@/components/common/NotFound";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import Loader from "../Loader";
import Link from "next/link";
import LexicalViewer from "../LexicalViewer";

type data = any;

export default function CatProductItems(props: any) {
  const pathname = usePathname();
  const [showSidebar, setShowSidebar] = useState(false);
  // Redirection URL Code
  const segments = pathname.split("/").filter(Boolean);

  // find "products" index
  const productsIndex = segments.indexOf("products");

  // take only: products + next segment (category)
  const basePath =
    productsIndex !== -1 && segments.length > productsIndex + 1
      ? `/${segments[productsIndex]}/${segments[productsIndex + 1]}`
      : "/products";


  useEffect(() => {
    if (showSidebar) {
      document.body.classList.add("overflow-hidden");
    } else {
      document.body.classList.remove("overflow-hidden");
    }
    return () => {
      document.body.classList.remove("overflow-hidden");
    };
  }, [showSidebar]);

  return (
    <section className="bg-white w-full relative">
      {/* Header Section */}
      <div className="flex bg-[#F5F5F5] border border-[#FF9599] p-3 flex-row justify-between items-center gap-4 mb-6 max-lg:flex-col max-lg:py-7 max-lg:px-5 max-lg:sticky max-lg:z-[39] top-[77.78px] z-25">
        <div className="relative w-full xl:w-[650px] lg:w-[350px]">
          <input
            type="text"
            placeholder="Search"
            value={props?.search}
            onChange={(e) => {
              props?.filterHandler({ search: e.target.value });
            }}
            className="w-full bg-white border border-[#B5B5B5] pl-4 pr-[70px] py-4 h-[58px] text-base font-semibold max-md:text-[12px] max-md:h-[48px] focus:outline-none"
          />
          {props?.isLoading ? (
            <button className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] h-[58px] text-center cursor-pointer max-md:h-[48px] max-md:w-[48px] group">
              <Image
                src="/images/spinner-ic.svg"
                alt="search"
                width={28}
                height={28}
                className="mx-auto animate-spin"
                priority
              />
            </button>
          ) : props?.search == "" ? (
            <button className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] h-[58px] text-center cursor-pointer max-md:h-[48px] max-md:w-[48px] group">
              <Image
                src="/images/search_icon_white.svg"
                alt="search"
                width={28}
                height={28}
                className="mx-auto"
                priority
              />
            </button>
          ) : (
            <button
              onClick={() => props?.resetHandler("SEARCH")}
              className="absolute right-0 top-0 bg-[#EE1C25] w-[58px] h-[58px] text-center cursor-pointer max-md:h-[48px] max-md:w-[48px] group"
            >
              <Image
                src="/images/cross-icon-main.svg"
                alt="search"
                width={28}
                height={28}
                className="mx-auto transform rotate-0 transition duration-300 group-hover:rotate-90"
                priority
              />
            </button>
          )}
        </div>
        <div className="flex items-center justify-between max-lg:w-full">
          <p className="text-sm text-gray-600 font-medium max-md:text-[10px]">
            Showing 1 - {props?.data?.length} of {props?.length} results
          </p>
          <button
            className="items-center gap-1 text-[12px] relative z-[100] text-black font-medium max-lg:flex hidden"
            onClick={() => setShowSidebar(true)}
          >
            Filter
            <Image
              src="/images/filter-ic.svg"
              alt="Filter"
              width={20}
              height={20}
              priority
            />
          </button>
        </div>
      </div>

      {props?.isLoading ? (
        <Loader />
      ) : props?.data?.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-4 max-md:gap-2 max-lg:px-5">
          {props?.data?.map((product: any, index: number) => (
            <div
              key={index}
              className={`${product?.size === "large" ? "row-span-2 min-h-[700px] max-md:min-h-[360px]" : "row-span-1 min-h-[350px] max-md:min-h-[180px]"} bg-black text-white relative overflow-hidden`}
            >
              {product?.tag && (
                <div
                  className={`absolute top-0 right-0 text-[12px] max-md:text-[7px] font-bold z-20 px-3 py-2 max-md:px-1 max-md:py-1 ${product?.tag === "NEW LAUNCH" ? "bg-[#FDBA12] text-black" : "bg-[#747474] text-white"}`}
                >
                  {product?.tag}
                </div>
              )}

              <div className="p-0 flex flex-col h-full overflow-hidden relative group transition-all duration-300">
                <div className="pt-9 max-2xl:pt-7 max-md:pt-5 px-4 relative z-20 min-h-[80px] max-lg:min-h-0">
                  <h3
                    className={`text-[22px] max-2xl:text-[18px] max-lg:text-[18px] font-bold max-md:text-[14px] max-sm:text-[11px] leading-none text-[#${props?.color}]`}
                  >
                    {product?.title}
                  </h3>
                </div>
                <div className="pt-0 h-full relative z-20 flex flex-wrap justify-center items-center pb-[10px]">
                  <div
                    className={`flex justify-center px-4 items-center ${product?.size === "large"
                      ? "h-[calc(100%_-_75px)] max-md:h-auto"
                      : "h-[234px] max-2xl:h-[170px]"
                      } w-full pt-[28px] pb-[70px] max-2xl:pb-[30px] max-md:h-[80px] max-md:py-[15px] group-hover:scale-120 transition-transform duration-500`}
                  >
                    {product?.mediafile?.url && (
                      <Image
                        src={product?.mediafile?.url}
                        alt={product?.mediafile?.alt}
                        width={160}
                        height={196}
                        className={`object-contain relative z-10 ${product?.size === "large"
                          ? "w-full"
                          : "max-md:w-[70px] w-[160px]"
                          }`}
                        priority
                        quality={100}
                      />
                    )}
                  </div>
                  <div
                    className={`w-full flex gap-4 px-4 max-md:gap-2 max-md:px-2 max-lg:pb-2 max-md:pb-0 items-start ${product?.specs?.length === 1 ? "justify-center" : product?.specs?.length === 2 ? "justify-around" : "justify-between"}`}
                  >
                    {product?.specs?.map((spec: any, idx: number) => (
                      <div
                        key={idx}
                        className="flex items-center flex-col gap-1 w-1/3"
                      >
                        {spec?.icon?.url && (
                          <Image
                            src={spec?.icon?.url}
                            alt={spec?.icon?.alt}
                            width={28}
                            height={28}
                            className="object-contain max-md:w-[20px] max-md:h-[20px]"
                            priority
                          />
                        )}
                        <span
                          className={`text-center text-[14px] max-2xl:text-[12px] max-md:text-[10px] leading-none product_wieght text-[#${props?.descColor}] `}
                        >
                          <LexicalViewer value={spec?.label} />
                        </span>
                      </div>
                    ))}
                  </div>
                  <div className="px-0 opacity-0 translate-y-9 group-hover:opacity-100 max-lg:hidden group-hover:translate-y-0 transition-all duration-500 ease-in-out absolute left-0 right-0 bottom-0">
                    <Link
                      href={`${basePath}/${product?.slug}`}
                      className="bg-[#EE1C25] backdrop-blur-md w-full flex items-center gap-4 justify-center z-10 text-white text-base px-6 py-6 absolute -bottom-[0px] cursor-pointer font-semibold max-md:px-2"
                    >
                      Explore More
                      <Image
                        priority
                        alt="move-right-white"
                        src="/images/move-right-white.svg"
                        width={30}
                        height={10}
                      />
                    </Link>
                  </div>
                </div>
                <span className="absolute top-0 left-0 z-10 w-full bottom-0">
                  {product?.size === "large"
                    ? props?.largeProductBg?.url && (
                      <Image
                        priority
                        src={props?.largeProductBg?.url}
                        alt={props?.largeProductBg?.alt}
                        className="w-full h-full object-cover"
                        fill
                        quality={100}
                      />
                    )
                    : props?.normalProductBg?.url && (
                      <Image
                        priority
                        src={props?.normalProductBg?.url}
                        alt={props?.normalProductBg?.alt}
                        className="w-full h-full object-cover"
                        fill
                        quality={100}
                      />
                    )}
                </span>
                <Link
                  href={`${basePath}/${product?.slug}`}
                  className="w-full z-30 absolute inset-0 cursor-pointer text-[0px] hidden max-xl:block"
                >
                  Explore More
                </Link>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <NotFound />
      )}

      {/* Load More Button */}
      {props?.isLoadMore ? (
        <div className="flex justify-center mt-4">
          <Image
            src="/images/red-spinner-ic.svg"
            alt="Logo"
            width={55}
            height={40}
            className="relative z-10 animate-spin"
            priority
          />
        </div>
      ) : (
        !props?.isLoading &&
        props?.loadMore && (
          <div className="flex justify-center mt-4">
            <button
              className="text-red-600 flex gap-2 items-center cursor-pointer font-semibold"
              onClick={props?.handleLoadMore}
            >
              <Image
                priority
                src="/images/load_right.svg"
                alt="load_right"
                width={30}
                height={10}
              />
              Load More
              <Image
                priority
                src="/images/load_left.svg"
                alt="load_left"
                width={30}
                height={10}
              />
            </button>
          </div>
        )
      )}

      {/* Mobile Filter Sidebar */}
      <>
        {/* Overlay */}
        <div
          className={`fixed inset-0 bg-black/40 backdrop-blur-sm z-[50] transition-opacity duration-300 ease-in-out ${showSidebar ? "opacity-100 visible" : "opacity-0 invisible"} max-lg:block hidden`}
          onClick={() => setShowSidebar(false)}
        ></div>

        {/* Sidebar */}
        <div
          className={`fixed bottom-0 left-0 right- z-[55] w-full transition-transform duration-500 ease-in-out transform max-lg:block hidden pt-[30px] ${showSidebar ? "translate-y-0" : "translate-y-full"}`}
        >
          <div className="flex p-2 absolute right-5 top-0 bg-[#fb2c36] h-[30px] w-[30px] items-center justify-center">
            <button
              onClick={() => setShowSidebar(false)}
              className="text-white text-sm font-semibold leading-0"
            >
              ✕
            </button>
          </div>
          <ErrorBoundary>
            <CategorySidebar
              color={props?.color}
              descColor={props?.descColor}
              normalProductBg={props?.normalProductBg}
              largeProductBg={props?.largeProductBg}
              // Show & Hide Filters
              enableProductCategory={props?.enableProductCategory}
              enableProductSubCategory={props?.enableProductSubCategory}
              enableWatt={props.enableWatt}
              showWattFilter={props?.showWattFilter}
              enableMah={props?.enableMah}
              showMahFilter={props?.showMahFilter}
              enableAmpere={props?.enableAmpere}
              showAmpereFilter={props?.showAmpereFilter}
              enableProductVariant={props?.enableProductVariant}
              showVariantsFilter={props?.showVariantsFilter}
              enableProductSwitchGear={props.enableProductSwitchGear}
              showGearTypeFilter={props?.showGearTypeFilter}
              enableProductPoleType={props?.enableProductPoleType}
              showPoleTypeFilter={props?.showPoleTypeFilter}
              enableTypes={props?.enableTypes}
              enableSubSegment={props?.enableSubSegment}
              showSubSegment={props?.showSubSegment}
              enableMaterial={props?.enableMaterial}
              showMaterial={props?.showMaterial}
              enableChargingType={props?.enableChargingType}
              showChargingType={props?.showChargingType}
              enableSize={props?.enableSize}
              showSize={props?.showSize}
              enableRechargeableLantern={props?.enableRechargeableLantern}
              showRechageLantern={props?.showRechageLantern}
              enableBrand={props?.enableBrand}
              enableBatteryType={props?.enableBatteryType}
              enableShelfLife={props?.enableShelfLife}
              showShelfLifeFilter={props?.showShelfLifeFilter}
              showSubCategoryFilter1={props?.showSubCategoryFilter1}
              showSubCategoryFilter2={props?.showSubCategoryFilter2}
              enablePowerSource={props?.enablePowerSource}
              showPowerSource={props?.showPowerSource}
              // Consumer Lighting Sub Filters
              enableProductSize={props?.enableProductSize}
              showSizeFilter={props?.showSizeFilter}
              enableProductShape={props?.enableProductShape}
              showShapeFilter={props?.showShapeFilter}
              enableProductFit={props?.enableProductFit}
              showFitFilter={props?.showFitFilter}
              enableProductChargingTime={props?.enableProductChargingTime}
              showChargingTimeFilter={props?.showChargingTimeFilter}
              enableProductBase={props?.enableProductBase}
              showbaseFilter={props?.showbaseFilter}
              // Filter Name
              productCategoryFilterName={props?.productCategoryFilterName}
              productSubCategoryFilterName={props?.productSubCategoryFilterName}
              wattFilterName={props?.wattFilterName}
              mahFilterName={props?.mahFilterName}
              ampereFilterName={props?.ampereFilterName}
              productVariantFilterName={props?.productVariantFilterName}
              productSwitchGearFilterName={props?.productSwitchGearFilterName}
              productPoleTypeFilterName={props?.productPoleTypeFilterName}
              typesFilterName={props?.typesFilterName}
              subSegmentFilterName={props?.subSegmentFilterName}
              materialFilterName={props?.materialFilterName}
              sizeFilterName={props?.sizeFilterName}
              rechargeableLanternFilterName={
                props?.rechargeableLanternFilterName
              }
              brandFilterName={props?.brandFilterName}
              batteryTypeFilterName={props?.batteryTypeFilterName}
              shelfLifeFilterName={props?.shelfLifeFilterName}
              chargingTypeFilterName={props?.chargingTypeFilterName}
              powerSourceName={props?.powerSourceName}
              // Consumer Lighting Sub Filters
              productSizeFilterName={props?.productSizeFilterName}
              productShapeFilterName={props?.productShapeFilterName}
              productFitFilterName={props?.productFitFilterName}
              productChargingTimeFilterName={
                props?.productChargingTimeFilterName
              }
              productBaseFilterName={props?.productBaseFilterName}
              // Filter Options List
              productCategoryList={props?.productCategoryList}
              productSubCategoryList={props?.productSubCategoryList}
              wattLists={props?.wattLists}
              mahLists={props?.mahLists}
              ampereLists={props?.ampereLists}
              productVariantList={props?.productVariantList}
              productSwitchGearList={props?.productSwitchGearList}
              productPoleTypeList={props?.productPoleTypeList}
              productTypesList={props?.productTypesList}
              productSubSegmentLists={props?.productSubSegmentLists}
              productMaterialists={props?.productMaterialists}
              productSizeLists={props?.productSizeLists}
              productRechargeableLanternLists={
                props?.productRechargeableLanternLists
              }
              productBrandList={props?.productBrandList}
              productBatteryTypeList={props?.productBatteryTypeList}
              shelfLifeLists={props?.shelfLifeLists}
              productChargingTypeLists={props?.productChargingTypeLists}
              // Consumer Lighting Sub Filters
              productSizeList={props?.productSizeList}
              productShapeList={props?.productShapeList}
              productFitList={props?.productFitList}
              productChargingTimeList={props?.productChargingTimeList}
              productBaseList={props?.productBaseList}
              productPowerSourceLists={props?.productPowerSourceLists}

              // Basic Filters & Condtions
              filterHandler={props?.filterHandler}
              resetHandler={props?.resetHandler}
              // Stored Values
              types={props?.types}
              category={props?.category}
              subCategory={props?.subCategory}
              variants={props?.variants}
              switchGear={props?.switchGear}
              poleType={props?.poleType}
              mahData={props?.mahData}
              wattData={props?.wattData}
              ampereData={props?.ampereData}
              size={props?.size}
              brand={props?.brand}
              chargingType={props?.chargingType}
              // Consumer Ligthing Sub Filters
              shape={props?.shape}
              fit={props?.fit}
              chargingTime={props?.chargingTime}
              base={props?.base}
              lifeData={props?.lifeData}
              batteryType={props?.batteryType}
              search={props?.search}
              showClearAll={props?.showClearAll}
              source={props?.source}

              // Ranges For Slider
              lifeRange={props?.lifeRange}
              wattRange={props?.wattRange}
              mahRange={props?.mahRange}
              ampereRange={props?.ampereRange}
              subSegment={props?.subSegment}
              material={props?.material}
              rechargeLantern={props?.rechargeLantern}
            />
          </ErrorBoundary>
        </div>
      </>
    </section>
  );
}
