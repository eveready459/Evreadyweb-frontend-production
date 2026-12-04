"use client";
import React, { useRef } from "react";
import { getHomeElectricalProducts } from "@/lib/api/api.service";
import CategorySidebar from "@/components/common/ProductFilters/CategorySidebar";
import CatProductItems from "@/components/common/ProductFilters/CatProductItems";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import { motion } from 'framer-motion';


const ProductFilter = (props: any) => {
  // Storing Values For API CALL.
  const [variants, setVariants] = React.useState<string[]>([]);
  const [switchGear, setSwitchGear] = React.useState<string[]>([]);
  const [poleType, setPoleType] = React.useState<string[]>([]);


  // Watt Data
  const minAmpere = (props?.enableAmpere && props?.ampereLists?.minAmpere) || 0;
  const maxAmpere = (props?.enableAmpere && props?.ampereLists?.maxAmpere) || 100;

  // ✅ State for selected Mah, Watt & Ampere range
  const ampereData: [number, number] = [minAmpere, maxAmpere];


  const [ampereRange, setAmpereRange] = React.useState<[number, number]>(ampereData);


  // Display Or Hide Filters Based Upon Conditions
  const [showAmpereFilter, setShowAmpereFilter] = React.useState<boolean>(true);
  const [showVariantsFilter, setShowVariantsFilter] = React.useState<boolean>(true);
  const [showGearTypeFilter, setShowGearTypeFilter] = React.useState<boolean>(true);
  const [showPoleTypeFilter, setShowPoleTypeFilter] = React.useState<boolean>(true);


  // Product
  const [products, setProducts] = React.useState<any[]>(props?.productList.docs || []);


  // Search
  const [search, setSearch] = React.useState("");

  // Clear All 
  const [showClearAll, setShowClearAll] = React.useState<boolean>(false);

  // Current Page
  const [currentPage, setCurrentPage] = React.useState(1);

  // Product Limit
  const [length, setLength] = React.useState(props?.productList?.totalDocs || 9);

  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [loadMore, setLoadMore] = React.useState<boolean>(
    props?.productList.hasNextPage || false
  );
  const [isLoadMore, setIsLoadMore] = React.useState<boolean>(false);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  const resetHandler = (type: string) => {
    setCurrentPage(1);
    if (type == "SEARCH") {
      setSearch("");
      fetchProducts({
        page: 1,
        search: "",
        variants: variants,
        switchGear: switchGear,
        poleType: poleType,
        ampereRange: ampereRange,
      });
    } else {
      // Removed Stored Values
      setVariants([]);
      setSwitchGear([])
      setPoleType([])
      setAmpereRange(ampereData)
      // Fetch Products
      fetchProducts({
        page: 1,
        search,
        variants: [],
        switchGear: [],
        poleType: [],
        ampereRange: ampereData,
      });
      filterWatchHandler([], [], [], ampereData);
    }
  };

  // Handle Pagination
  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1);
    fetchProducts({
      page: currentPage + 1,
      search,
      variants,
      switchGear,
      poleType,
      ampereRange,
    });
  };

  const filterWatchHandler = (variants: string[], switchGear: string[], poleType: string[], ampereRange: [number, number]) => {
    if (
      variants.length > 0 || switchGear.length > 0 || poleType.length > 0 ||
      ampereRange[0] !== minAmpere || ampereRange[1] !== maxAmpere
    ) {
      setShowClearAll(true);
    } else {
      setShowClearAll(false);
    }
  };

  const filterHandler = (props: any) => {
    let page = 1;
    setCurrentPage(page);

    const nextSearch = props?.search ?? search;
    let nextVariants = props?.variants ?? variants;
    let nextSwitchGear = props?.switchGear ?? switchGear;
    let nextPoleType = props?.poleType ?? poleType;
    let nextAmpereRange = props?.ampereRange ?? ampereRange;

    // update state with new values
    setSearch(nextSearch);
    setVariants(nextVariants)
    setSwitchGear(nextSwitchGear)
    setPoleType(nextPoleType)
    setAmpereRange(nextAmpereRange)
    filterWatchHandler(nextVariants, nextSwitchGear, nextPoleType, nextAmpereRange)


    // debounce API call
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchProducts({
        page,
        search: nextSearch,
        variants: nextVariants,
        switchGear: nextSwitchGear,
        poleType: nextPoleType,
        ampereRange: nextAmpereRange,
      });
    }, 500);
  };

  const fetchProducts = async ({
    page,
    search,
    variants,
    switchGear,
    poleType,
    ampereRange,
  }: {
    page: number;
    search: string;
    variants: string[];
    switchGear: string[];
    poleType: string[];
    ampereRange: [number, number];
  }) => {
    const query = new URLSearchParams();
    query.append("page", String(page));
    query.append("limit", String("9"));
    query.append("category", props?.productCategory?.id);

    if (page > 1) {
      setIsLoadMore(true);
    } else {
      setIsLoading(true);
    }

    // Product Search
    if (search) query.append("search", search);

    // Product Variants
    if (variants.length > 0) query.append("variant", variants.join(","));

    // Product Switch Gear
    if (switchGear.length > 0) query.append("switchType", switchGear.join(","));

    // Product Pole Type
    if (poleType.length > 0) query.append("poleType", poleType.join(","));


    // Product Ampere
    if (ampereRange[0] !== minAmpere || ampereRange[1] !== maxAmpere) {
      query.append("minAmpere", String(ampereRange[0]));
      query.append("maxAmpere", String(ampereRange[1]));
    }

    try {
      const data = await getHomeElectricalProducts({ params: query.toString() });


      if (page === 1) {
        // fresh load
        setProducts(data?.data?.docs || []);
      } else {
        // append for "Load More"
        setProducts((prev) => [...prev, ...(data?.data?.docs || [])]);
      }
      if (data?.status) {
        setLength(data?.data?.totalDocs);
        setCurrentPage(data?.data?.page);
      }
      if (data?.data?.hasNextPage) {
        setLoadMore(data?.data?.hasNextPage);
      } else {
        setLoadMore(false);
      }
    } catch (error) {
      throw new Error("Failed to fetch products");
    } finally {
      setIsLoading(false);
      setIsLoadMore(false);
    }
  };

  return (
    <>
      <div className="text-center px-3 pt-10">
        <motion.h1
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          viewport={{ once: false, amount: 0.3 }}
          className="text-[#ee1c25] text-[44px] max-xl:text-[35px] max-lg:text-[34px] italic font-light leading-[105%] tracking-[-1%] mb-4">
          {props?.heading}
        </motion.h1>
      </div>
      <div className="flex gap-6 w-full pt-6 pb-14 px-13 max-xl:px-5 max-lg:flex-wrap max-lg:px-0 bg-white max-md:pb-8">
        <div className="w-[330px] max-lg:w-full max-lg:hidden block">
          <ErrorBoundary>
            <CategorySidebar
              // Show & Hide Filters
              enableProductCategory={props?.enableProductCategory}
              enableProductVariant={props?.enableProductVariant}
              showVariantsFilter={showVariantsFilter}
              enableProductSwitchGear={props.enableProductSwitchGear}
              showGearTypeFilter={showGearTypeFilter}
              enableProductPoleType={props?.enableProductPoleType}
              showPoleTypeFilter={showPoleTypeFilter}
              enableAmpere={props?.enableAmpere}
              showAmpereFilter={showAmpereFilter}

              // Filter Name
              productCategoryFilterName={props?.productCategoryFilterName}
              productVariantFilterName={props?.productVariantFilterName}
              productSwitchGearFilterName={props?.productSwitchGearFilterName}
              productPoleTypeFilterName={props?.productPoleTypeFilterName}
              ampereFilterName={props?.ampereFilterName}

              // Filter Options List
              productCategoryList={props?.productCategoryList}
              productVariantList={props?.productVariantList}
              productSwitchGearList={props?.productSwitchGearList}
              productPoleTypeList={props?.productPoleTypeList}

              // Basic Filters & Condtions
              filterHandler={filterHandler}
              resetHandler={resetHandler}
              // Stored Values
              variants={variants}
              switchGear={switchGear}
              poleType={poleType}
              ampereRange={ampereRange}
              ampereData={ampereData}
              search={search}
              showClearAll={showClearAll}
            />
          </ErrorBoundary>
        </div>
        <div className="flex-1">
          <ErrorBoundary>
            <CatProductItems
              // Images & Product BG Images
              color={props?.color}
              descColor={props?.descColor}
              normalProductBg={props?.normalProductBg}
              largeProductBg={props?.largeProductBg}
              // Other Saved Data
              isLoadMore={isLoadMore}
              isLoading={isLoading}
              loadMore={loadMore}
              length={length}

              // Filter Name
              // Show & Hide Filters
             enableProductCategory={props?.enableProductCategory}
              enableProductVariant={props?.enableProductVariant}
              showVariantsFilter={showVariantsFilter}
              enableProductSwitchGear={props.enableProductSwitchGear}
              showGearTypeFilter={showGearTypeFilter}
              enableProductPoleType={props?.enableProductPoleType}
              showPoleTypeFilter={showPoleTypeFilter}
              enableAmpere={props?.enableAmpere}
              showAmpereFilter={showAmpereFilter}

              // Filter Name
              productCategoryFilterName={props?.productCategoryFilterName}
              productVariantFilterName={props?.productVariantFilterName}
              productSwitchGearFilterName={props?.productSwitchGearFilterName}
              productPoleTypeFilterName={props?.productPoleTypeFilterName}
              ampereFilterName={props?.ampereFilterName}

              // Filter Options List
              productCategoryList={props?.productCategoryList}
              productVariantList={props?.productVariantList}
              productSwitchGearList={props?.productSwitchGearList}
              productPoleTypeList={props?.productPoleTypeList}
              ampereLists={props?.ampereLists}
              // Basic Filters & Condtions
              filterHandler={filterHandler}
              handleLoadMore={handleLoadMore}
              fetchProducts={fetchProducts}
              resetHandler={resetHandler}

              // Stored Values
              variants={variants}
              switchGear={switchGear}
              poleType={poleType}
              ampereRange={ampereRange}
              ampereData={ampereData}
              search={search}
              showClearAll={showClearAll}

              data={products}

            // Ranges For Slider
            />
          </ErrorBoundary>
        </div>
      </div>
    </>
  );
};


export default ProductFilter;
