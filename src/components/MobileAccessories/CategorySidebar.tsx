"use client";
import Image from "next/image";
import React, { useState, useRef } from "react";
import { motion } from 'framer-motion';
import RangeSlider from "../common/ProductFilters/RangeSlider";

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
        <div className="mt-4 max-h-[300px] overflow-y-auto overflow-x-hidden custom_srollbar pr-1">{children}</div>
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
      className="w-full bg-[#f5f5f5] max-lg:bg-white border border-[#ff9599] text-sm shadow max-lg:max-h-[70vh] max-lg:overflow-auto custom_srollbar">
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
      {(props.enableProductCategory && props?.productCategoryList.length !== 0) && (
        <FilterSection title={props?.productCategoryFilterName || 'By Product Category'}>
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
                    checked={(props.category === label?.categoryList?.id) ? true : false}
                    className="custom-checkbox w-4 h-4"
                    onChange={(e) => {
                      const categoryId = e.target.name;
                      const updatedCategories = props.category === categoryId ? "" : categoryId;
                      props.filterHandler({
                        category: updatedCategories,
                      });
                    }}
                  />
                  {label?.categoryList?.title}
                </label>
              )
          )}
        </FilterSection>
      )}

      {/* Product Sub Category Filter */}
      {(props.enableProductSubCategory && props?.productSubCategoryList.length !== 0) && (
        <FilterSection title={props?.productSubCategoryFilterName || 'By Product Sub Category'}>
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
                      label?.subCategoryList?.id
                    )}
                    className="custom-checkbox w-4 h-4"
                    onChange={(e) => {
                      const categoryId = e.target.name;
                      const updatedSubCategory = props.subCategory.includes(categoryId)
                        ? props.subCategory.filter((cat: string) => cat !== categoryId)
                        : [...props.subCategory, categoryId];

                      props.filterHandler({
                        subCategory: updatedSubCategory,
                      });
                    }}
                  />
                  {label?.subCategoryList?.title}
                </label>
              )
          )}
        </FilterSection>
      )}

      {/* Product Watt Filter */}
      {(props?.enableWatt && props?.showWattFilter) && (
        <FilterSection title={props?.wattFilterName}>
          <RangeSlider
            data={props?.wattData}
            range={props?.wattRange}
            filterHandler={props?.filterHandler}
            name={'wattRange'}
            value={'Watt'}
          />
        </FilterSection>
      )}

      {/* Product Mah Filter */}
      {(props?.enableMah && props?.showMahFilter) && (
        <FilterSection title={props?.mahFilterName}>
          <RangeSlider
            data={props?.mahData}
            range={props?.mahRange}
            filterHandler={props?.filterHandler}
            name={'mahRange'}
            value={'mah'}
          />
        </FilterSection>
      )}
      {/* Product Ampere Filter */}
      {(props?.enableAmpere && props?.showAmpereFilter) && (
        <FilterSection title={props?.ampereFilterName}>
          <RangeSlider
            data={props?.ampereData}
            range={props?.ampereRange}
            filterHandler={props?.filterHandler}
            name={'ampereRange'}
            value={'Ampere'}
          />
        </FilterSection>
      )}

    </motion.div >
  );
};

export default CategorySidebar;
