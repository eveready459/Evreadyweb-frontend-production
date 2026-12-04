"use client";
import Image from "next/image";
import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import RangeSlider from "./RangeSlider";

const FilterSection = ({
  title,
  children,
  defaultOpen = false,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const contentRef = useRef<HTMLDivElement>(null);

  return (
    <div className="p-4 border-b border-[#dcdcdc] max-lg:overflow-hidden">
      <div
        className="flex items-center justify-between cursor-pointer"
        onClick={() => setIsOpen(!isOpen)}
      >
        <h4 className="font-black text-base text-gray-900">{title}</h4>
        <span className="text-sm text-red-500">
          <Image
            src={isOpen ? "/images/down-arrow.svg" : "/images/down-arrow.svg"}
            alt={isOpen ? "Collapse" : "Expand"}
            width={16}
            height={16}
            priority
            className={`transition-transform duration-300 ${isOpen ? "rotate-0" : "-rotate-90"}`}
          />
        </span>
      </div>

      {/* Accordion Content */}
      <div
        ref={contentRef}
        className="transition-[max-height] duration-500 ease-in-out overflow-hidden"
        style={{
          maxHeight: isOpen ? `${contentRef.current?.scrollHeight}px` : "0px",
        }}
      >
        <div className="mt-4 max-h-[300px] overflow-y-auto overflow-x-hidden custom_srollbar pr-1">
          {children}
        </div>
      </div>
    </div>
  );
};

const CategorySidebar = (props: any) => {
  return (
    <motion.div
      initial={{ opacity: 0, x: 0 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
      viewport={{ once: false, amount: 0.3 }}
      className="w-full bg-[#f5f5f5] max-lg:bg-white border border-[#ff9599] text-sm shadow max-lg:max-h-[70vh] max-lg:overflow-auto custom_srollbar"
    >
      <div className="flex justify-between items-center p-4 border-b border-[#dcdcdc]">
        <h3 className="font-black text-base text-gray-900">Filters</h3>
        {props.showClearAll && (
          <button
            type="button"
            onClick={() => props.resetHandler("FILTER")}
            className="text-[14px] text-red-500 underline cursor-pointer"
          >
            Clear All
          </button>
        )}
      </div>

      {/* Product Category Filter */}
      {props.enableProductCategory &&
        props?.productCategoryList.length !== 0 && (
          <FilterSection
            title={props?.productCategoryFilterName || "By Product Category"}
          >
            {props.productCategoryList?.map(
              (label: any, index: number) =>
                label?.categoryList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.categoryList?.id}
                      checked={
                        props.category === label?.categoryList?.id
                          ? true
                          : false
                      }
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedCategories =
                          props.category === categoryId ? "" : categoryId;
                        props.filterHandler({
                          category: updatedCategories,
                        });
                      }}
                    />
                    {label?.categoryList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Sub Category Filter */}
      {props.enableProductSubCategory &&
        props?.showSubCategoryFilter1 &&
        props?.productSubCategoryList.length !== 0 && (
          <FilterSection
            title={
              props?.productSubCategoryFilterName || "By Product Sub Category"
            }
          >
            {props.productSubCategoryList?.map(
              (label: any, index: number) =>
                label?.subCategoryList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.subCategoryList?.id}
                      checked={props.subCategory.includes(
                        label?.subCategoryList?.id,
                      )}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedSubCategory = props.subCategory.includes(
                          categoryId,
                        )
                          ? props.subCategory.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.subCategory, categoryId];

                        props.filterHandler({
                          subCategory: updatedSubCategory,
                        });
                      }}
                    />
                    {label?.subCategoryList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Sub Category Filters */}
      {props.enableProductSubCategory &&
        props?.showSubCategoryFilter2 &&
        props?.productSubCategoryList.length !== 0 && (
          <FilterSection
            title={
              props?.productSubCategoryFilterName || "By Product Sub Category"
            }
          >
            <div className="grid grid-cols-2 gap-4">
              {props.productSubCategoryList.map((item: any, index: number) => {
                const typeId =
                  item?.subCategoryList?.id || item?.subCategoryList?._id;
                return (
                  <button
                    type="button"
                    key={index}
                    onClick={() => {
                      const updatedSubCategory = props.subCategory.includes(
                        typeId,
                      )
                        ? props.subCategory.filter((t: string) => t !== typeId) // remove if already selected
                        : [...props.subCategory, typeId]; // add if not selected

                      props.filterHandler({
                        subCategory: updatedSubCategory,
                      });
                    }}
                    className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
            ${props.subCategory.includes(typeId) ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
                  >
                    {item?.subCategoryList?.icon?.url && (
                      <Image
                        priority
                        src={item?.subCategoryList?.icon?.url}
                        alt={item?.subCategoryList?.icon?.alt}
                        className={`w-9 h-9 mb-2 ${props.subCategory.includes(typeId)
                          ? "filter invert brightness-0"
                          : "group-hover:filter group-hover:invert group-hover:brightness-0"
                          }`}
                        width={36}
                        height={36}
                      />
                    )}
                    <p
                      className={`text-[14px] leading-[23px] text-[#2E2E2E] text-center ${props?.subCategory.includes(typeId)
                        ? "text-white"
                        : "group-hover:text-white"
                        }`}
                    >
                      {item?.subCategoryList?.title}
                    </p>
                  </button>
                );
              })}
            </div>
          </FilterSection>
        )}

      {/* Ligthing Sub Category */}
      {/* Product Sub Category Filters */}
      {props.enableProductSubCategory &&
        props?.showSubCategoryFilter3 &&
        props?.productSubCategoryList.length !== 0 && (
          <FilterSection
            title={
              props?.productSubCategoryFilterName || "By Product Sub Category"
            }
          >
            <div className="grid grid-cols-2 gap-4">
              {props.productSubCategoryList
                ?.filter(
                  (item: any) => item?.subCategoryList?.status === "ACTIVE",
                )
                ?.map((item: any) => {
                  const typeId =
                    item?.subCategoryList?.id || item?.subCategoryList?._id;

                  const isSelected = props.subCategory === typeId;

                  return (
                    <button
                      type="button"
                      key={typeId}
                      onClick={() => {
                        const updatedSubCategory =
                          props.subCategory === typeId ? "" : typeId;

                        props.filterHandler({
                          subCategory: updatedSubCategory,
                        });
                      }}
                      className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
          ${isSelected ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
                    >
                      {item?.subCategoryList?.icon?.url && (
                        <Image
                          priority
                          src={item?.subCategoryList?.icon?.url}
                          alt={item?.subCategoryList?.icon?.alt || "icon"}
                          className={`w-9 h-9 mb-2 ${isSelected
                            ? "filter invert brightness-0"
                            : "group-hover:filter group-hover:invert group-hover:brightness-0"
                            }`}
                          width={36}
                          height={36}
                        />
                      )}

                      <p
                        className={`text-[14px] leading-[23px] text-center ${isSelected
                          ? "text-white"
                          : "text-[#2E2E2E] group-hover:text-white"
                          }`}
                      >
                        {item?.subCategoryList?.title}
                      </p>
                    </button>
                  );
                })}
            </div>
          </FilterSection>
        )}

      {/* Consumer Ligthing Sub Filters */}
      {/* Product Size Filters */}
      {props.enableProductSize &&
        props?.showSizeFilter &&
        props?.productSizeList.length !== 0 && (
          <FilterSection
            title={
              props?.productSizeFilterName ||
              "By Consumer Lighting Product Size"
            }
          >
            {props.productSizeList?.map(
              (label: any, index: number) =>
                label?.sizeList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.sizeList?.id}
                      checked={props?.size.includes(label?.sizeList?.id)}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedSize = props.size.includes(categoryId)
                          ? props.size.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.size, categoryId];

                        props.filterHandler({
                          size: updatedSize,
                        });
                      }}
                    />
                    {label?.sizeList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Shape Filters */}
      {props.enableProductShape &&
        props?.showShapeFilter &&
        props?.productShapeList.length !== 0 && (
          <FilterSection
            title={
              props?.productShapeFilterName ||
              "By Consumer Lighting Product Shape"
            }
          >
            {props.productShapeList?.map(
              (label: any, index: number) =>
                label?.shapeList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.shapeList?.id}
                      checked={props?.shape.includes(label?.shapeList?.id)}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedShape = props.shape.includes(categoryId)
                          ? props.shape.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.shape, categoryId];

                        props.filterHandler({
                          shape: updatedShape,
                        });
                      }}
                    />
                    {label?.shapeList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Fit Filters */}
      {props.enableProductFit &&
        props?.showFitFilter &&
        props?.productFitList.length !== 0 && (
          <FilterSection
            title={
              props?.productFitFilterName || "By Consumer Lighting Product Fit"
            }
          >
            {props.productFitList?.map(
              (label: any, index: number) =>
                label?.fitList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.fitList?.id}
                      checked={props?.fit.includes(label?.fitList?.id)}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedFit = props.fit.includes(categoryId)
                          ? props.fit.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.fit, categoryId];

                        props.filterHandler({
                          fit: updatedFit,
                        });
                      }}
                    />
                    {label?.fitList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Charging Time Filters */}
      {props.enableProductChargingTime &&
        props?.showChargingTimeFilter &&
        props?.productChargingTimeList.length !== 0 && (
          <FilterSection
            title={
              props?.productChargingTimeFilterName ||
              "By Consumer Lighting Product Charging Time"
            }
          >
            {props.productChargingTimeList?.map(
              (label: any, index: number) =>
                label?.chargingTimeList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.chargingTimeList?.id}
                      checked={props?.chargingTime.includes(
                        label?.chargingTimeList?.id,
                      )}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedChargingT = props.chargingTime.includes(
                          categoryId,
                        )
                          ? props.chargingTime.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.chargingTime, categoryId];

                        props.filterHandler({
                          chargingTime: updatedChargingT,
                        });
                      }}
                    />
                    {label?.chargingTimeList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}




      {/* Product Base Filters */}
      {props.enableProductBase &&
        props?.showbaseFilter &&
        props?.productBaseList.length !== 0 && (
          <FilterSection
            title={
              props?.productBaseFilterName ||
              "By Consumer Lighting Product Size"
            }
          >
            {props.productBaseList?.map(
              (label: any, index: number) =>
                label?.baseList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.baseList?.id}
                      checked={props?.base.includes(label?.baseList?.id)}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedBase = props.base.includes(categoryId)
                          ? props.base.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.base, categoryId];

                        props.filterHandler({
                          base: updatedBase,
                        });
                      }}
                    />
                    {label?.baseList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Types Filter */}
      {props.enableTypes && props?.productTypesList.length !== 0 && (
        <FilterSection title={props?.typesFilterName || "By Product Types"}>
          {props.productTypesList?.map(
            (label: any, index: number) =>
              label?.typesList?.status === "ACTIVE" && (
                <label
                  key={index}
                  className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    name={label?.typesList?.id}
                    checked={props.types.includes(label?.typesList?.id)}
                    className="custom-checkbox w-4 h-4"
                    onChange={(e) => {
                      const categoryId = e.target.name;
                      const updatedTypes = props.types.includes(categoryId)
                        ? props.types.filter(
                          (cat: string) => cat !== categoryId,
                        )
                        : [...props.types, categoryId];

                      props.filterHandler({
                        types: updatedTypes,
                      });
                    }}
                  />
                  {label?.typesList?.title}
                </label>
              ),
          )}
        </FilterSection>
      )}

      {/* Product Variant Filter */}
      {props.enableProductVariant && props?.showVariantsFilter && props?.productVariantList.length !== 0 && (
        <FilterSection
          title={props?.productVariantFilterName || "By Product Varian"}
        >
          {props.productVariantList?.map(
            (label: any, index: number) =>
              label?.variantList?.status === "ACTIVE" && (
                <label
                  key={index}
                  className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    name={label?.variantList?.id}
                    checked={props.variants.includes(label?.variantList?.id)}
                    className="custom-checkbox w-4 h-4"
                    onChange={(e) => {
                      const categoryId = e.target.name;
                      const updatedVariants = props.variants.includes(
                        categoryId,
                      )
                        ? props.variants.filter(
                          (cat: string) => cat !== categoryId,
                        )
                        : [...props.variants, categoryId];

                      props.filterHandler({
                        variants: updatedVariants,
                      });
                    }}
                  />
                  {label?.variantList?.title}
                </label>
              ),
          )}
        </FilterSection>
      )}

      {/* Product Switch Gear Type */}
      {props.enableProductSwitchGear && props?.showGearTypeFilter &&
        props?.productSwitchGearList.length !== 0 && (
          <FilterSection
            title={
              props?.productSwitchGearFilterName ||
              "By Product Switch Gear Type"
            }
          >
            {props.productSwitchGearList?.map(
              (label: any, index: number) =>
                label?.switchGearList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.switchGearList?.id}
                      checked={props.switchGear.includes(
                        label?.switchGearList?.id,
                      )}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedSwitchGear = props.switchGear.includes(
                          categoryId,
                        )
                          ? props.switchGear.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.switchGear, categoryId];

                        props.filterHandler({
                          switchGear: updatedSwitchGear,
                        });
                      }}
                    />
                    {label?.switchGearList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Pole Type */}
      {props.enableProductPoleType && props?.showPoleTypeFilter &&
        props?.productPoleTypeList.length !== 0 && (
          <FilterSection
            title={
              props?.productPoleTypeFilterName || "By Product Pole Type Type"
            }
          >
            {props.productPoleTypeList?.map(
              (label: any, index: number) =>
                label?.poleTypeList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.poleTypeList?.id}
                      checked={props.poleType.includes(label?.poleTypeList?.id)}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedPoleType = props.poleType.includes(
                          categoryId,
                        )
                          ? props.poleType.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.poleType, categoryId];

                        props.filterHandler({
                          poleType: updatedPoleType,
                        });
                      }}
                    />
                    {label?.poleTypeList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Brand */}
      {props.enableBrand && props?.productBrandList.length !== 0 && (
        <FilterSection title={props?.brandFilterName || "By Product Brand"}>
          {props.productBrandList?.map(
            (label: any, index: number) =>
              label?.brandList?.status === "ACTIVE" && (
                <label
                  key={index}
                  className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    name={label?.brandList?.id}
                    checked={props.brand.includes(label?.brandList?.id)}
                    className="custom-checkbox w-4 h-4"
                    onChange={(e) => {
                      const brandId = e.target.name;
                      const updatedBrand = props.brand.includes(brandId)
                        ? props.brand.filter((cat: string) => cat !== brandId)
                        : [...props.brand, brandId];

                      props.filterHandler({
                        brand: updatedBrand,
                      });
                    }}
                  />
                  {label?.brandList?.title}
                </label>
              ),
          )}
        </FilterSection>
      )}

      {/* Product Charging Type Filter */}
      {props?.enableChargingType &&
        props?.showChargingType &&
        props?.productChargingTypeLists.length !== 0 && (
          <FilterSection
            title={props?.chargeName || "Type"}
          >
            <div className="grid grid-cols-2 gap-4">
              {props?.productChargingTypeLists.map(
                (item: any, index: number) => {
                  const typeId =
                    item?.chargingTypeList?.id || item?.chargingTypeList?._id;
                  return (
                    <button
                      type="button"
                      key={index}
                      onClick={() => {
                        const updatedTypes =
                          props?.chargingType === typeId ? "" : typeId;
                        props?.filterHandler({
                          chargingType: updatedTypes,
                        });
                      }}
                      className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
                  ${props?.chargingType === typeId ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
                    >
                      {item?.chargingTypeList?.icon?.url && (
                        <Image
                          priority
                          src={item?.chargingTypeList?.icon?.url}
                          alt={item?.chargingTypeList?.icon?.alt}
                          className={`w-9 h-9 mb-2 ${props?.chargingType === typeId
                            ? "filter invert brightness-0"
                            : "group-hover:filter group-hover:invert group-hover:brightness-0"
                            }`}
                          width={36}
                          height={36}
                        />
                      )}
                      <p
                        className={`text-[14px] leading-[23px] text-[#2E2E2E] text-center ${props?.chargingType === typeId
                          ? "text-white"
                          : "group-hover:text-white"
                          }`}
                      >
                        {item?.chargingTypeList?.title}
                      </p>
                    </button>
                  );
                },
              )}
            </div>
          </FilterSection>
        )}

      {/* Flashlight Product Sub Segment Filter */}
      {props.enableSubSegment &&
        props?.showSubSegment &&
        props?.productSubSegmentLists.length !== 0 && (
          <FilterSection
            title={
              props?.subSegmentFilterName || "By Flashlight Product Sub Segment"
            }
          >
            {props.productSubSegmentLists?.map(
              (label: any, index: number) =>
                label?.subSegmentList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.subSegmentList?.id}
                      checked={props.subSegment.includes(
                        label?.subSegmentList?.id,
                      )}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedSubSegment = props.subSegment.includes(
                          categoryId,
                        )
                          ? props.subSegment.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.subSegment, categoryId];

                        props.filterHandler({
                          subSegment: updatedSubSegment,
                        });
                      }}
                    />
                    {label?.subSegmentList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Flashlight Product Recharge Lanter Filter */}
      {props.enableRechargeableLantern &&
        props?.showRechageLantern &&
        props?.productRechargeableLanternLists.length !== 0 && (
          <FilterSection
            title={
              props?.rechargeableLanternFilterName ||
              "Lantern Type"
            }
          >
            {props.productRechargeableLanternLists?.map(
              (label: any, index: number) =>
                label?.rechargeableLanternList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.rechargeableLanternList?.id}
                      checked={props.rechargeLantern.includes(
                        label?.rechargeableLanternList?.id,
                      )}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedRechargeLantern =
                          props.rechargeLantern.includes(categoryId)
                            ? props.rechargeLantern.filter(
                              (cat: string) => cat !== categoryId,
                            )
                            : [...props.rechargeLantern, categoryId];

                        props.filterHandler({
                          rechargeLantern: updatedRechargeLantern,
                        });
                      }}
                    />
                    {label?.rechargeableLanternList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}



      {/* Battery Product Type */}
      {props.enableBatteryType &&
        props?.productBatteryTypeList.length !== 0 && (
          <FilterSection
            title={
              props?.productCategoryFilterName || "By Battery Product Type"
            }
          >
            {props.productBatteryTypeList?.map(
              (label: any, index: number) =>
                label?.batteryTypeList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.batteryTypeList?.id}
                      className="custom-checkbox w-4 h-4"
                      checked={props.batteryType.includes(
                        label?.batteryTypeList?.id,
                      )}
                      onChange={(e) => {
                        const batteryTypeId = e.target.name;
                        const updatedBatteryType = props.batteryType.includes(
                          batteryTypeId,
                        )
                          ? props.batteryType.filter(
                            (cat: string) => cat !== batteryTypeId,
                          )
                          : [...props.batteryType, batteryTypeId];

                        props.filterHandler({
                          batteryType: updatedBatteryType,
                        });
                      }}
                    />
                    {label?.batteryTypeList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Size Filter */}
      {props?.enableSize && props?.showSize && props?.productSizeLists.length !== 0 && (
        <FilterSection title={props?.sizeFilterName || "By Product Size"}>
          <div className="grid grid-cols-2 gap-4">
            {props?.productSizeLists.map((item: any, index: number) => {
              const typeId = item?.sizeList?.id || item?.sizeList?._id;
              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    const updatedSize = props?.size.includes(typeId)
                      ? props?.size.filter((t: string) => t !== typeId) // remove if already selected
                      : [...props?.size, typeId]; // add if not selected

                    props?.filterHandler({
                      size: updatedSize,
                    });
                  }}
                  className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200 ${props?.size.includes(typeId) ? "bg-[#ee1c25] text-black" : "bg-white hover:bg-[#ee1c25]"}`}
                >
                  {item?.sizeList?.icon?.url && (
                    <Image
                      priority
                      src={item?.sizeList?.icon?.url}
                      alt={item?.sizeList?.icon?.alt}
                      className={`w-9 h-9 mb-2 ${props?.size.includes(typeId)
                        ? "filter invert brightness-0"
                        : "group-hover:filter group-hover:invert group-hover:brightness-0"
                        }`}
                      width={36}
                      height={36}
                    />
                  )}
                  <p
                    className={`text-[14px] leading-[23px] text-center ${props?.size.includes(typeId)
                      ? "text-white"
                      : "group-hover:text-white text-[#2E2E2E]"
                      }`}
                  >
                    {item?.sizeList?.title}
                  </p>
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

      {/* Product Power Source Filters */}
      {props.enablePowerSource &&
        props?.showPowerSource &&
        props?.productPowerSourceLists.length !== 0 && (
          <FilterSection
            title={
              props?.powerSourceName ||
              "By Product Power Source"
            }
          >
            {props.productPowerSourceLists?.map(
              (label: any, index: number) =>
                label?.powerSourceList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.powerSourceList?.id}
                      checked={props?.source.includes(
                        label?.powerSourceList?.id,
                      )}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedChargingT = props.source.includes(
                          categoryId,
                        )
                          ? props.source.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.source, categoryId];

                        props.filterHandler({
                          source: updatedChargingT,
                        });
                      }}
                    />
                    {label?.powerSourceList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Material */}
      {props.enableMaterial &&
        props?.showMaterial &&
        props?.productMaterialists.length !== 0 && (
          <FilterSection
            title={props?.materialFilterName || "By Product Material"}
          >
            {props.productMaterialists?.map(
              (label: any, index: number) =>
                label?.materialList?.status === "ACTIVE" && (
                  <label
                    key={index}
                    className="flex items-center gap-2 mb-1.5 text-[14px] text-[#2E2E2E] cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      name={label?.materialList?.id}
                      checked={props.material.includes(label?.materialList?.id)}
                      className="custom-checkbox w-4 h-4"
                      onChange={(e) => {
                        const categoryId = e.target.name;
                        const updatedMaterial = props.material.includes(
                          categoryId,
                        )
                          ? props.material.filter(
                            (cat: string) => cat !== categoryId,
                          )
                          : [...props.material, categoryId];

                        props.filterHandler({
                          material: updatedMaterial,
                        });
                      }}
                    />
                    {label?.materialList?.title}
                  </label>
                ),
            )}
          </FilterSection>
        )}

      {/* Product Watt Filter */}
      {props?.enableWatt && props?.showWattFilter && (
        <FilterSection title={props?.wattFilterName}>
          <RangeSlider
            data={props?.wattData}
            range={props?.wattRange}
            filterHandler={props?.filterHandler}
            name={"wattRange"}
            value={"Watt"}
          />
        </FilterSection>
      )}

      {/* Product Mah Filter */}
      {props?.enableMah && props?.showMahFilter && (
        <FilterSection title={props?.mahFilterName}>
          <RangeSlider
            data={props?.mahData}
            range={props?.mahRange}
            filterHandler={props?.filterHandler}
            name={"mahRange"}
            value={"mah"}
          />
        </FilterSection>
      )}

      {/* Product Ampere Filter */}
      {props?.enableAmpere && props?.showAmpereFilter && (
        <FilterSection title={props?.ampereFilterName}>
          <RangeSlider
            data={props?.ampereData}
            range={props?.ampereRange}
            filterHandler={props?.filterHandler}
            name={"ampereRange"}
            value={"Ampere"}
          />
        </FilterSection>
      )}

      {/* Product Shelf Life Filter */}
      {props?.enableShelfLife && props?.showShelfLifeFilter && (
        <FilterSection title={props?.shelfLifeFilterName}>
          <RangeSlider
            data={props?.lifeData}
            range={props?.lifeRange}
            filterHandler={props?.filterHandler}
            name={"lifeRange"}
            value={"Years"}
          />
        </FilterSection>
      )}
    </motion.div>
  );
};

export default CategorySidebar;
