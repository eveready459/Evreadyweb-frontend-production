"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "../common/Breadcrumbs";
import { useEffect } from "react";

export default function ProductDetail({ data }: any) {
  const { productDetails, sizeList, packList } = data;
  const [selectedImage, setSelectedImage] = React.useState(
    productDetails?.gallery[0],
  );
  const [isZoomed, setIsZoomed] = React.useState(false);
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

        <div className="flex-1 max-xl:w-1/2 max-md:w-full">
          <div className="flex flex-col gap-4">
            <h1 className="text-[40px] max-xl:text-[34px] max-md:text-[26px] font-light italic leading-[105%] tracking-[-4%] text-[#888888]">
              {/* {productDetails?.pdpTitleOne}{" "} */}
              <span className="block text-[40px] max-xl:text-[34px] max-md:text-[26px] font-black italic leading-[105%] tracking-[-4%] text-[#888888]">
                {productDetails?.pdpTitleOne}{" "}
              </span>
            </h1>
            <div className="text-[14px] font-normal leading-[150%] tracking-[-2%] text-[#888888] max-w-[585px]">
              <span>{productDetails?.description}</span>
            </div>
            {/* Product Price */}
            {/* {
                            productDetails?.details?.showPrice &&
                            <div className="text-[12px] font-semibold leading-[150%] tracking-[-2%] text-[#EE1C25] flex flex-col gap-3 mb-2">
                                Special price <span className="text-[34px] font-bold">
                                    ₹{productDetails?.details?.price?.toLocaleString('en-IN')}
                                </span>
                            </div>
                        } */}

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
                          className="px-3 py-1 bg-white border border-[#6D6D6D] text-sm max-md:text-[12px] text-[#505050] leading-[150%] tracking-[-2%] rounded-full"
                        >
                          {feature?.features}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              )}

            {/* Product Key Usages */}

            {productDetails?.keyUsages &&
              productDetails?.keyUsages.length !== 0 && (
                <div className="w-full mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Usage
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {productDetails?.keyUsages.map(
                      (feature: { usages: string }, idx: number) => (
                        <span
                          key={idx}
                          className="px-3 py-1 max-lg:px-6 max-lg:py-3 max-md:px-5 max-md:py-2  bg-white border border-[#6D6D6D] text-sm max-lg:text-[12px] max-md:text-[12px] text-[#505050] leading-[150%] tracking-[-2%] rounded-full"
                        >
                          {feature?.usages}
                        </span>
                      ),
                    )}
                  </div>
                </div>
              )}

            {/* Product Size */}
            {productDetails?.productSize && (
              <div className="mb-2">
                <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                  Available Sizes
                </h3>
                <div className="flex gap-2 flex-wrap">
                  <button
                    className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                  >
                    {productDetails?.productSize?.title}
                  </button>
                </div>
              </div>
            )}
            {/* Product Power Source  */}
            {productDetails?.productPowerSource &&
              (
                <div className="mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Available Power Sources
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px]  text-red-500 font-extrabold text-xl`}
                    >
                      {productDetails?.productPowerSource?.title}
                    </button>
                  </div>
                </div>
              )}
            {/* Pack Details */}
            {productDetails?.pack !== 0 &&
              productDetails?.pack && (
                <div className="flex gap-2 mb-4 items-center">
                  <h3 className="font-normal text-base leading-[150%] tracking-[-2%] whitespace-nowrap">
                    Pack of
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`px-4 max-md:px-3 py-1.5 bg-white border border-[#6D6D6D] text-xl max-sm:text-[12px] text-[#505050] leading-[150%] tracking-[-2%] rounded-full text-red-500 font-extrabold`}
                    >
                     {productDetails?.pack}
                    </button>
                  </div>
                </div>
              )}
            {/* Watt List */}
            {productDetails?.details?.showWatt &&
              productDetails?.details?.watt &&
              productDetails?.details?.watt !== 0 && (
                <div className="mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Product Wattage
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                    >
                      {productDetails?.details?.watt} W
                    </button>
                  </div>
                </div>
              )}

            {/* Mah List */}
            {productDetails?.details?.showMah &&
              productDetails?.details?.mah && productDetails?.details?.mah !== 0 && (
                <div className="mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Product mAh
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                    >
                      {productDetails?.details?.mah} mAh
                    </button>
                  </div>
                </div>
              )}

            {/* Ampere List */}
            {productDetails?.details?.showAmpere &&
              productDetails?.details?.ampere && productDetails?.details?.ampere !== 0 && (
                <div className="mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Product Ampere
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                    >
                      {productDetails?.details?.ampere} A
                    </button>
                  </div>
                </div>
              )}

            {/* Volatge List */}
            {productDetails?.details?.showVoltage &&
              productDetails?.details?.voltage && productDetails?.details?.voltage !== 0 && (
                <div className="mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Product Voltage
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                    >
                      {productDetails?.details?.voltage}V
                    </button>
                  </div>
                </div>
              )}

            {/* Cohort List */}
            {productDetails?.productCohortCode && (
              <div className="mb-2">
                <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                  Product Cohort Code
                </h3>
                <div className="flex gap-2 flex-wrap">
                  <button
                    className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                  >
                    {productDetails?.productCohortCode}
                  </button>
                </div>
              </div>
            )}

            {/* Product Sub Category List */}
            {productDetails?.productSubCategory && (
              <div className="mb-2">
                <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                  Product Sub Category
                </h3>
                <div className="flex gap-2 flex-wrap">
                  <button
                    className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                  >
                    {productDetails?.productSubCategory?.title}
                  </button>
                </div>
              </div>
            )}

            {/* Appliances Product Type List */}
            {productDetails?.applicancesProductTypes && (
              <div className="mb-2">
                <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                  Appliances & Accessories Product Type Category
                </h3>
                <div className="flex gap-2 flex-wrap">
                  <button
                    className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                  >
                    {productDetails?.applicancesProductTypes?.title}
                  </button>
                </div>
              </div>
            )}

            {/* Home Electrical Product Switch Type List */}
            {productDetails?.productSwitchGearType &&
              (
                <div className="mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Home Electrical Product Switch Gear Type Category
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                    >
                      {productDetails?.productSwitchGearType?.title}
                    </button>
                  </div>
                </div>
              )}

            {/* Home Electrical Product Pole Type List */}
            {productDetails?.productPoleType &&
              (
                <div className="mb-2">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Home Electrical Product Pole Type Category
                  </h3>
                  <div className="flex gap-2 flex-wrap">
                    <button
                      className={`flex items-center gap-2 px-5 max-sm:px-3 py-3 max-sm:py-2 border border-[#888888] transition text-sm max-sm:text-[12px] text-red-500 font-extrabold text-xl`}
                    >
                      {productDetails?.productPoleType?.title}
                    </button>
                  </div>
                </div>
              )}

            {/* Ecommerce Links */}

            {productDetails?.ecommerceLinks &&
              productDetails?.ecommerceLinks.length !== 0 && (
                <div className="flex flex-col border-t border-b border-[#707070] py-5">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    Buy this product on
                  </h3>
                  <div className="flex gap-6 max-xl:gap-3 items-center flex-wrap max-xl:pt-5">
                    {productDetails?.ecommerceLinks?.map(
                      (
                        item: {
                          ecommerceLink: string;
                          Icon: { alt: string; url: string };
                        },
                        index: number,
                      ) => (
                        <Link
                          key={index}
                          target="_blank"
                          href={item?.ecommerceLink}
                          className="max-xl:w-1/4 max-lg:w-1/3"
                        >
                          {item?.Icon?.url && (
                            <Image
                              src={item?.Icon?.url}
                              alt={item?.Icon?.alt}
                              width={200}
                              height={61}
                              quality={100}
                            />
                          )}
                        </Link>
                      ),
                    )}
                  </div>
                </div>
              )}

            {/* About Items */}
            {productDetails?.aboutItem &&
              productDetails?.aboutItem.length !== 0 && (
                <div className="flex flex-col py-3">
                  <h3 className="text-[20px] max-md:text-[16px] font-bold leading-[150%] max-sm:leading-[120%] tracking-[-2%] text-black mb-1">
                    About this item
                  </h3>
                  <ul>
                    {productDetails?.aboutItem?.map(
                      (item: { about: string }, index: number) => (
                        <li
                          key={index}
                          className="text-[#888888] text-[14px] font-normal leading-[150%] tracking-[-2%] mb-4"
                        >
                          {item?.about}
                        </li>
                      ),
                    )}
                  </ul>
                </div>
              )}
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
    </section>
  );
}
