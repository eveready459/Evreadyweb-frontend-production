"use client";
import React from "react";
import Image from "next/image";
import Breadcrumbs from "../common/Breadcrumbs";
import DesignRequest from "./DesignRequest";
import ProductQuery from "./ProductQuery";
import { useEffect } from "react";

export default function ProfessionalLightingDetail({ data }: any) {
  const { productDetails } = data;
  const [selectedImage, setSelectedImage] = React.useState(
    productDetails?.gallery[0],
  );
  const [isZoomed, setIsZoomed] = React.useState(false);
  const [isDesignPopupOpen, setIsDesignPopupOpen] = React.useState(false);
  const [isQueryPopupOpen, setIsQueryPopupOpen] = React.useState(false);
  useEffect(() => {
    if (isZoomed) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isZoomed]);

  return (
    <section className="w-full px-12 max-lg:px-5 pb-18 max-md:pb-10 flex flex-col">
      <div className="px-0 py-3 flex gap-1 text-[12px] font-light text-[#2E2E2E] italic pdp_bread">
        <Breadcrumbs />
      </div>
      <div className="flex flex-row gap-7 max-md:flex-wrap">
        <div className="w-[595px] max-xl:w-1/2 max-md:w-full">
          <div className="sticky top-24">
            <div className="border border-[#929292] relative">
              {selectedImage?.image?.url && (
                <Image
                  src={selectedImage?.image?.url}
                  alt={selectedImage?.image?.alt}
                  width={595}
                  height={595}
                  className="object-contain mx-auto transition-all duration-300 w-full h-[600px] max-sm:h-[197px]"
                  priority
                />
              )}
              <button
                type="button"
                className="cursor-pointer absolute bottom-4 right-4"
                onClick={() => setIsZoomed(true)}
              >
                <Image
                  src="/images/zoom_icon.svg"
                  alt="zoom_icon"
                  width={24}
                  height={24}
                  priority
                />
              </button>
            </div>

            <div className="flex gap-3 max-sm:gap-1 mt-4 overflow-x-auto flex-nowrap">
              {productDetails?.gallery.map(
                (
                  thumb: { image: { alt: string; url: string } },
                  idx: number,
                ) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(thumb)}
                    className={`flex-shrink-0 w-[100px] h-[100px] max-sm:w-[70px] max-sm:h-[70px] border-3 transition-all duration-300 cursor-pointer ${selectedImage === thumb ? "border-[#EE1C25]" : "border-[#dedede]"}`}
                  >
                    {thumb?.image?.url && (
                      <Image
                        src={thumb?.image?.url}
                        alt={`Thumbnail ${idx + 1}`}
                        width={80}
                        height={80}
                        className="object-cover w-full h-full"
                      />
                    )}
                  </button>
                ),
              )}
            </div>
          </div>
        </div>

        <div className="flex-1 max-xl:w-1/2  max-md:w-full">
          <div className="flex flex-col gap-4">
            {/* <h1 className="text-[40px] max-xl:text-[34px] max-md:text-[26px] font-light italic leading-[105%] tracking-[-4%] text-[#EE1C25]">
              {productDetails?.pdpTitleOne}
            </h1> */}
            <h1 className="text-[40px] max-xl:text-[34px] max-md:text-[26px] font-light italic leading-[105%] tracking-[-4%] text-[#888888]">
              {/* {productDetails?.pdpTitleOne}{" "} */}
              <span className="block text-[40px] max-xl:text-[34px] max-md:text-[26px] font-black italic leading-[105%] tracking-[-4%] text-[#EE1C25]">
                {productDetails?.pdpTitleOne}{" "}
              </span>
            </h1>
            <div className="text-[14px] font-normal leading-[150%] tracking-[-2%] text-[#888888]">
              <span>
                {productDetails?.description}
              </span>
            </div>

            {/* The Eveready Advantage */}
            {
              (productDetails?.keyUsages && productDetails?.keyUsages.length !== 0) &&
              <div className="w-full mb-2">
                <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                  Applications
                </h3>
                <div className="flex flex-wrap gap-2">
                  {
                    productDetails?.keyUsages.map((item: { usages: string }, id: number) => (
                      <span key={id} className="px-3 py-1 bg-white border border-[#6D6D6D] text-sm max-md:text-[12px] text-[#505050] leading-[150%] tracking-[-2%] rounded-full">
                        {item?.usages}
                      </span>
                    ))
                  }
                </div>
              </div>
            }

            {/* Product Special Features List */}
            {productDetails?.specialFeaturesList &&
              productDetails?.specialFeaturesList.length !== 0 && (
                <div className="w-full mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Features
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {productDetails?.specialFeaturesList.map(
                      (feature: { features: string }, idx: number) => (
                        <span
                          key={idx}
                          className="px-3 pt-3 pb-5 bg-[#F2F2F2] text-[12px] text-[#505050] leading-[150%] tracking-[-2%] w-[calc(33.33%-10px)] max-md:w-full"
                        >
                          {feature?.features}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              )}

            {/* The Eveready Advantage */}
            {

              productDetails?.specifications &&
              productDetails?.specifications.length !== 0 &&
              (<div className="w-full mb-2">
                <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                  Specifications
                </h3>
                <div className="w-full overflow-x-auto mt-2">
                  <table className="w-full border-collapse text-left text-sm md:text-base">
                    <tbody>
                      {productDetails?.specifications.map((item: { colOne: string, colTwo: string }, index: number) => (
                        <tr
                          key={index}
                          className={
                            index % 2 === 0 ? "bg-[#F2F2F2]" : "bg-white"
                          }
                        >
                          <td className="text-sm px-6 py-4 text-gray-800 w-1/2 border-r border-white">
                            {item.colOne}
                          </td>
                          <td className="text-sm px-6 py-4 text-gray-800 w-1/2">
                            {item.colTwo}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>)
            }
            {/* Product ordering details */}
            {
              productDetails?.orderContentDetails &&
              productDetails?.orderContentDetails.length !== 0 && (
                <div className="w-full mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Product Ordering Details
                  </h3>

                  <div className="w-full overflow-x-auto">
                    <table className="w-full border-collapse text-sm">

                      {/* ✅ TABLE HEADERS */}
                      <thead>
                        <tr className="bg-red-600 text-white">
                          {productDetails?.orderContentDetails?.map(
                            (item: any, index: number) => (
                              <th
                                key={index}
                                className="px-4 py-3 text-left font-semibold border-l border-white"
                              >
                                {item.headerContentValues}
                              </th>
                            )
                          )}
                        </tr>
                      </thead>

                      {/* ✅ TABLE BODY */}
                      <tbody>
                        {(() => {
                          // ✅ Total rows = length of first Content array
                          const rowCount =
                            productDetails?.orderContentDetails?.[0]?.Content?.length || 0

                          return Array.from({ length: rowCount }).map((_, rowIndex) => (
                            <tr
                              key={rowIndex}
                              className={rowIndex % 2 === 0 ? "bg-white" : "bg-gray-100"}
                            >
                              {/* ✅ Generate each column value */}
                              {productDetails?.orderContentDetails?.map(
                                (col: any, colIndex: number) => (
                                  <td key={colIndex} className="px-4 py-4">
                                    {col.Content?.[rowIndex]?.ContentValues || "-"}
                                  </td>
                                )
                              )}
                            </tr>
                          ))
                        })()}
                      </tbody>
                    </table>
                  </div>
                </div>

              )
            }
            {/* Raise a Query */}
            <div className="w-full border-t border-b border-[#cdcdcd] py-5">
              <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                Raise a Query
              </h3>
              <div className="w-full mt-2 pdp_form_btn">
                <div className="flex gap-4">
                  <button
                    className="btn_red !text-[16px] max-xl:!text-[14px] max-md:!text-[12px] !capitalize max-xl:!px-4 items-center gap-4 max-xl:gap-2 !text-white"
                    onClick={() => setIsDesignPopupOpen(true)}
                  >
                    <Image
                      src="/images/design-req-icon.svg"
                      alt="Icon"
                      width={33}
                      height={33}
                      className="object-contain max-xl:w-[30px] max-md:w-[22px]"
                    />
                    Design Request
                  </button>
                  <button className="btn_red_outline !text-[16px] max-xl:!text-[14px] max-md:!text-[12px] !capitalize max-xl:!px-4 items-center gap-4 max-xl:gap-2"
                    onClick={() => setIsQueryPopupOpen(true)}
                  >
                    <Image
                      src="/images/query-ic.svg"
                      alt="Icon"
                      width={33}
                      height={33}
                      className="object-contain max-xl:w-[30px] max-md:w-[22px]"
                    />
                    Product Query
                  </button>
                </div>
              </div>
              <p className="text-[10px] font-normal leading-[140%] text-[#888888] mt-6">
                Due To Continuous Technological Improvements And Design
                Requirements, Our Products Are Subject To The Up-Gradation Which
                May Result In Change Of Design, Shape, And Technical Data As
                Appearing. Please Connect With Our Authorized Dealer Or Sales
                Person For Latest Lighting Solutions.
              </p>
            </div>
          </div>
        </div>
      </div>

      {isZoomed && (
        <div
          className="fixed inset-0 bg-black bg-opacity-80 flex justify-center items-center z-[112]"
          onClick={() => setIsZoomed(false)}
        >
          <button
            className="absolute top-6 right-6 text-white text-3xl cursor-pointer"
            onClick={() => setIsZoomed(false)}
          >
            ✕
          </button>
          {selectedImage?.image?.url && (
            <Image
              src={selectedImage?.image?.url}
              alt={selectedImage?.image?.alt}
              width={800}
              height={800}
              className="object-contain max-h-[90vh] max-w-[90vw]"
            />
          )}
        </div>
      )}

      {isDesignPopupOpen && (
        <DesignRequest setIsPopupOpen={setIsDesignPopupOpen} data={productDetails?.title || ""} />
      )}

      {isQueryPopupOpen && (
        <ProductQuery setIsPopupOpen={setIsQueryPopupOpen} data={productDetails?.title || ""} />
      )}
    </section>
  );
}
