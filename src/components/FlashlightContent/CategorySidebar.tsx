"use client";
import Image from "next/image";
import React, { useState, useRef } from "react";
import RangeSlider from "./RangeSlider";
import { motion } from 'framer-motion';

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


      {/* Product Brand Filter */}
      <FilterSection title={props?.brandName || "By Product Brand"}>
        <div className="grid grid-cols-2 gap-4">
          {props?.brandList.map((item: any, index: number) => {
            const typeId =
              item?.productBrandList?.id || item?.productBrandList?._id;
            return (
              <button
                type="button"
                key={index}
                onClick={() => {
                  const updatedTypes = props?.brand.includes(typeId)
                    ? props?.brand.filter((t: string) => t !== typeId)
                    : [...props?.brand, typeId];

                  props?.filterHandler({
                    brand: updatedTypes,
                  });
                }}
                className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
                ${props?.brand.includes(typeId) ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
              >
                {item?.productBrandList?.icon?.url && (
                  <Image
                    priority
                    src={item?.productBrandList?.icon?.url}
                    alt={item?.productBrandList?.icon?.alt}
                    className={`w-9 h-9 mb-2 ${props?.brand.includes(typeId)
                      ? "filter invert brightness-0"
                      : "group-hover:filter group-hover:invert group-hover:brightness-0"
                      }`}
                    width={36}
                    height={36}
                  />
                )}
                <p
                  className={`text-[14px] leading-[23px] text-[#2E2E2E] text-center ${props?.brand.includes(typeId)
                    ? "text-white"
                    : "group-hover:text-white"
                    }`}
                >
                  {item?.productBrandList?.title}
                </p>
              </button>
            );
          })}
        </div>
      </FilterSection>

      {/* Product Charging Type Filter */}
      {(props?.chargeFilter && props?.chargeList.length !== 0) && (
        <FilterSection title={props?.chargeName || "By Product Charging Type"}>
          <div className="grid grid-cols-2 gap-4">
            {props?.chargeList.map((item: any, index: number) => {
              const typeId =
                item?.productchargeList?.id || item?.productchargeList?._id;
              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    const updatedTypes = (props?.chargingType === typeId ? "" : typeId)
                    props?.filterHandler({
                      chargingType: updatedTypes,
                    });
                  }}
                  className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
            ${(props?.chargingType === typeId) ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
                >
                  {item?.productchargeList?.icon?.url && (
                    <Image
                      priority
                      src={item?.productchargeList?.icon?.url}
                      alt={item?.productchargeList?.icon?.alt}
                      className={`w-9 h-9 mb-2 ${(props?.chargingType === typeId)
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
                    {item?.productchargeList?.title}
                  </p>
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

      {/* Product Sub Segment Filter */}
      {(props?.SubSegmentFilter && props?.subSegmentList.length !== 0) && (
        <FilterSection title={props?.subSegmentName || "By Product Sub Segment"}>
          <div className="grid grid-cols-2 gap-4">
            {props?.subSegmentList.map((item: any, index: number) => {
              const typeId =
                item?.flashlightProductSubSegmentList?.id || item?.flashlightProductSubSegmentList?._id;
              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    const updatedSource = props?.subSegmentType.includes(typeId)
                      ? props?.subSegmentType.filter((t: string) => t !== typeId) // remove if already selected
                      : [...props?.subSegmentType, typeId]; // add if not selected
                    props?.filterHandler({
                      subSegmentType: updatedSource,
                    });
                  }}
                  className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
                  ${props?.subSegmentType.includes(typeId) ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
                >
                  {item?.productSourceList?.icon?.url && (
                    <Image
                      priority
                      src={item?.productSourceList?.icon?.url}
                      alt={item?.productSourceList?.icon?.alt}
                      className={`w-9 h-9 mb-2 ${props?.subSegmentType.includes(typeId)
                        ? "filter invert brightness-0"
                        : "group-hover:filter group-hover:invert group-hover:brightness-0"
                        }`}
                      width={36}
                      height={36}
                    />
                  )}
                  <p
                    className={`text-[14px] leading-[23px] text-[#2E2E2E] text-center ${props?.subSegmentType.includes(typeId)
                      ? "text-white"
                      : "group-hover:text-white"
                      }`}
                  >
                    {item?.flashlightProductSubSegmentList?.title}
                  </p>
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

      {/* Product Recharge Lantern Filter */}
      {(props?.RechageLanternFilter && props?.rechargeableLanternList.length !== 0) && (
        <FilterSection title={props?.rechargeableLanterName || "By Recharge Lantern"}>
          <div className="grid grid-cols-2 gap-4">
            {props?.rechargeableLanternList.map((item: any, index: number) => {
              const typeId =
                item?.flashlightLanternSubFilterList?.id || item?.flashlightLanternSubFilterList?._id;
              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    const updatedSource = props?.rechargeLantern.includes(typeId)
                      ? props?.rechargeLantern.filter((t: string) => t !== typeId) // remove if already selected
                      : [...props?.rechargeLantern, typeId]; // add if not selected
                    props?.filterHandler({
                      rechargeLantern: updatedSource,
                    });
                  }}
                  className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
                  ${props?.rechargeLantern.includes(typeId) ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
                >
                  {item?.productSourceList?.icon?.url && (
                    <Image
                      priority
                      src={item?.productSourceList?.icon?.url}
                      alt={item?.productSourceList?.icon?.alt}
                      className={`w-9 h-9 mb-2 ${props?.rechargeLantern.includes(typeId)
                        ? "filter invert brightness-0"
                        : "group-hover:filter group-hover:invert group-hover:brightness-0"
                        }`}
                      width={36}
                      height={36}
                    />
                  )}
                  <p
                    className={`text-[14px] leading-[23px] text-[#2E2E2E] text-center ${props?.rechargeLantern.includes(typeId)
                      ? "text-white"
                      : "group-hover:text-white"
                      }`}
                  >
                    {item?.flashlightLanternSubFilterList?.title}
                  </p>
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}


      {/* Product Size Filter */}
      {(props?.sizeFilter && props?.sizeList.length !== 0) && (
        <FilterSection title={props?.sizeName || "By Product Size"}>
          <div className="grid grid-cols-2 gap-4">
            {props?.sizeList.map((item: any, index: number) => {
              const typeId =
                item?.productSizeList?.id || item?.productSizeList?._id;
              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    const updatedTypes = props?.size.includes(typeId)
                      ? props?.size.filter((t: string) => t !== typeId) // remove if already selected
                      : [...props?.size, typeId]; // add if not selected

                    props?.filterHandler({
                      size: updatedTypes,
                    });
                  }}
                  className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200 ${props?.size.includes(typeId) ? "bg-[#ee1c25] text-black" : "bg-white hover:bg-[#ee1c25]"}`}

                >
                  {item?.productSizeList?.icon?.url && (
                    <Image
                      priority
                      src={item?.productSizeList?.icon?.url}
                      alt={item?.productSizeList?.icon?.alt}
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
                    {item?.productSizeList?.title}
                  </p>
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}

      {/* Product Material Filter */}
      {(props?.materialFilter && props?.materialList.length !== 0) && (
        <FilterSection title={props?.materialName || "By Product Material"}>
          <div className="grid grid-cols-2 gap-4">
            {props?.materialList.map((item: any, index: number) => {
              const typeId =
                item?.productMaterialList?.id || item?.productMaterialList?._id;
              return (
                <button
                  type="button"
                  key={index}
                  onClick={() => {
                    const updatedTypes = props?.material.includes(typeId)
                      ? props?.material.filter((t: string) => t !== typeId) // remove if already selected
                      : [...props?.material, typeId]; // add if not selected

                    props?.filterHandler({
                      material: updatedTypes,
                    });
                  }}
                  className={`flex flex-col items-center justify-center p-4 transition duration-300 cursor-pointer group border border-gray-200
            ${props?.material.includes(typeId) ? "bg-[#ee1c25] text-white" : "bg-white hover:bg-[#ee1c25]"}`}
                >
                  {item?.productMaterialList?.icon?.url && (
                    <Image
                      priority
                      src={item?.productMaterialList?.icon?.url}
                      alt={item?.productMaterialList?.icon?.alt}
                      className={`w-9 h-9 mb-2 ${props?.material.includes(typeId)
                        ? "filter invert brightness-0"
                        : "group-hover:filter group-hover:invert group-hover:brightness-0"
                        }`}
                      width={36}
                      height={36}
                    />
                  )}
                  <p
                    className={`text-[14px] leading-[23px] text-[#2E2E2E] text-center ${props?.material.includes(typeId)
                      ? "text-white"
                      : "group-hover:text-white"
                      }`}
                  >
                    {item?.productMaterialList?.title}
                  </p>
                </button>
              );
            })}
          </div>
        </FilterSection>
      )}
    </motion.div >
  );
};

export default CategorySidebar;
