"use client";
import React, { useRef } from "react";
import { getLightingProducts } from "@/lib/api/api.service";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import CategorySidebar from "@/components/common/ProductFilters/CategorySidebar";
import CatProductItems from "@/components/common/ProductFilters/CatProductItems";
import { motion } from "framer-motion";

const ProductFilter = (props: any) => {
  // Watt Data
  const minWatt = (props?.enableWatt && props?.wattLists?.minWatt) || 0;
  const maxWatt = (props?.enableWatt && props?.wattLists?.maxWatt) || 100;

  const [size, setSize] = React.useState<string[]>([]);
  const [shape, setShape] = React.useState<string[]>([]);
  const [fit, setFit] = React.useState<string[]>([]);
  const [chargingTime, setChargingTime] = React.useState<string[]>([]);
  const [base, setBase] = React.useState<string[]>([]);

  // Watt Range & Data
  const wattData: [number, number] = [minWatt, maxWatt];
  const [wattRange, setWattRange] = React.useState<[number, number]>(wattData);

  // Display Or Hide Filters Based Upon Conditions
  const [showWattFilter, setShowWattFilter] = React.useState<boolean>(true);

  // Display Or Hide Consumer Lighting Sub Filters Based Upon Conditions
  const [showSizeFilter, setShowSizeFilter] = React.useState<boolean>(true);
  const [showShapeFilter, setShowShapeFilter] = React.useState<boolean>(true);
  const [showFitFilter, setShowFitFilter] = React.useState<boolean>(true);
  const [showChargingTimeFilter, setShowChargingTimeFilter] =
    React.useState<boolean>(true);
  const [showbaseFilter, setShowbaseFilter] = React.useState<boolean>(true);

  // Product
  const [products, setProducts] = React.useState<any[]>(
    props?.productList.docs || [],
  );

  // Original Data
  const [defaultProductSubCategoryList, setDefaultProductSubCategoryList] =
    React.useState(props?.productSubCategoryList);
  // Product Size
  const [defaultProductSizeList, setDefaultProductSizeList] = React.useState(
    props?.productSizeList,
  );
  // Product Shape
  const [defaultProductShapeList, setDefaultProductShapeList] = React.useState(
    props?.productShapeList,
  );
  // Product Fit
  const [defaultProductFitList, setDefaultProductFitList] = React.useState(
    props?.productFitList,
  );
  // Product Charging Time
  const [defaultProductChargingTimeList, setDefaultProductChargingTimeList] =
    React.useState(props?.productChargingTimeList);
  // Product Base
  const [defaultProductBaseList, setDefaultProductBaseList] = React.useState(
    props?.productBaseList,
  );

  // Search
  const [search, setSearch] = React.useState("");

  // Clear All
  const [showClearAll, setShowClearAll] = React.useState<boolean>(false);

  // Current Page
  const [currentPage, setCurrentPage] = React.useState(1);

  // Product Limit
  const [length, setLength] = React.useState(
    props?.productList?.totalDocs || 9,
  );

  const [isLoading, setIsLoading] = React.useState<boolean>(false);
  const [loadMore, setLoadMore] = React.useState<boolean>(
    props?.productList.hasNextPage || false,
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
        wattRange: wattRange,
        size: [],
        shape: [],
        fit: [],
        chargingTime: [],
        base: [],
      });
    } else {
      // Removed Stored Values
      setWattRange(wattData);
      setSize([]);
      setShape([]);
      setFit([]);
      setChargingTime([]);
      setBase([]);
      // Fetch Products
      fetchProducts({
        page: 1,
        search,
        wattRange: wattData,
        size: [],
        shape: [],
        fit: [],
        chargingTime: [],
        base: [],
      });
      filterWatchHandler(wattRange, [], [], [], [], []);
    }
  };

  // Handle Pagination
  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1);
    fetchProducts({
      page: currentPage + 1,
      search,
      wattRange,
      size,
      shape,
      fit,
      chargingTime,
      base,
    });
  };

  const filterWatchHandler = (
    wattRange: [number, number],
    size: string[],
    shape: string[],
    fit: string[],
    chargingTime: string[],
    base: string[],
  ) => {
    if (
      wattRange[0] !== minWatt ||
      wattRange[1] !== maxWatt ||
      size.length > 0 ||
      shape.length > 0 ||
      fit.length > 0 ||
      chargingTime.length > 0 ||
      base.length > 0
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
    let nextWattRange = props?.wattRange ?? wattRange;
    let nextSize = props?.size ?? size;
    let nextShape = props?.shape ?? shape;
    let nextFit = props?.fit ?? fit;
    let nextChargingTime = props?.chargingTime ?? chargingTime;
    let nextBase = props?.base ?? base;

    // update state with new values
    setSearch(nextSearch);
    setSize(nextSize);
    setShape(nextShape);
    setFit(nextFit);
    setChargingTime(nextChargingTime);
    setBase(nextBase);

    // Filter Watch Handler
    filterWatchHandler(
      nextWattRange,
      nextSize,
      nextShape,
      nextFit,
      nextChargingTime,
      nextBase,
    );

    // debounce API call
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchProducts({
        page,
        search: nextSearch,
        wattRange: nextWattRange,
        size: nextSize,
        shape: nextShape,
        fit: nextFit,
        chargingTime: nextChargingTime,
        base: nextBase,
      });
    }, 500);
  };

  const fetchProducts = async ({
    page,
    search,
    wattRange,
    size,
    shape,
    fit,
    chargingTime,
    base,
  }: {
    page: number;
    search: string;
    wattRange: [number, number];
    size: string[];
    shape: string[];
    fit: string[];
    chargingTime: string[];
    base: string[];
  }) => {
    const query = new URLSearchParams();
    query.append("page", String(page));
    query.append("limit", String("9"));
    query.append("category", props?.productCategory.id);
    query.append("subCategory", props?.productSubCategory.id);

    if (page > 1) {
      setIsLoadMore(true);
    } else {
      setIsLoading(true);
    }

    // Product Search
    if (search) query.append("search", search);

    // Product Shape
    if (shape.length > 0) query.append("shape", shape.join(","));

    // Product Fit
    if (fit.length > 0) query.append("fit", fit.join(","));

    // Product Size
    if (size.length > 0) query.append("size", size.join(","));

    // Product chargingTime
    if (chargingTime.length > 0)
      query.append("chargingTime", chargingTime.join(","));

    // Product Base
    if (base.length > 0) query.append("base", base.join(","));

    // Product Watt
    if (wattRange[0] !== minWatt || wattRange[1] !== maxWatt) {
      query.append("minWatt", String(wattRange[0]));
      query.append("maxWatt", String(wattRange[1]));
    }
    try {
      const data = await getLightingProducts({ params: query.toString() });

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
          className="text-[#ee1c25] text-[44px] max-xl:text-[35px] max-lg:text-[34px] italic font-light leading-[105%] tracking-[-1%] mb-4"
        >
          {props?.heading}
        </motion.h1>
      </div>
      <div className="flex gap-6 w-full pt-6 pb-14 px-13 max-xl:px-5 max-lg:flex-wrap max-lg:px-0 bg-white max-md:pb-8">
        <div className="w-[330px] max-lg:w-full max-lg:hidden block">
          <ErrorBoundary>
            <CategorySidebar
              // Show & Hide Filters
              enableWatt={props.enableWatt}
              showWattFilter={showWattFilter}
              enableProductSize={props?.enableProductSize}
              showSizeFilter={showSizeFilter}
              enableProductShape={props?.enableProductShape}
              showShapeFilter={showShapeFilter}
              enableProductFit={props?.enableProductFit}
              showFitFilter={showFitFilter}
              enableProductChargingTime={props?.enableProductChargingTime}
              showChargingTimeFilter={showChargingTimeFilter}
              enableProductBase={props?.enableProductBase}
              showbaseFilter={showbaseFilter}
              // Filter Name
              wattFilterName={props?.wattFilterName}
              productSizeFilterName={props?.productSizeFilterName}
              productShapeFilterName={props?.productShapeFilterName}
              productFitFilterName={props?.productFitFilterName}
              productChargingTimeFilterName={
                props?.productChargingTimeFilterName
              }
              productBaseFilterName={props?.productBaseFilterName}
              // Filter Options List
              wattLists={props?.wattLists}
              productSizeList={props?.productSizeList}
              productShapeList={props?.productShapeList}
              productFitList={props?.productFitList}
              productChargingTimeList={props?.productChargingTimeList}
              productBaseList={props?.productBaseList}
              // Basic Filters & Condtions
              filterHandler={filterHandler}
              resetHandler={resetHandler}
              // Stored Values
              wattData={wattData}
              size={size}
              shape={shape}
              fit={fit}
              chargingTime={chargingTime}
              base={base}
              search={search}
              showClearAll={showClearAll}
              // Ranges For Slider
              wattRange={wattRange}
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
              // Show & Hide Filters
              enableWatt={props.enableWatt}
              showWattFilter={showWattFilter}
              enableProductSize={props?.enableProductSize}
              showSizeFilter={showSizeFilter}
              enableProductShape={props?.enableProductShape}
              showShapeFilter={showShapeFilter}
              enableProductFit={props?.enableProductFit}
              showFitFilter={showFitFilter}
              enableProductChargingTime={props?.enableProductChargingTime}
              showChargingTimeFilter={showChargingTimeFilter}
              enableProductBase={props?.enableProductBase}
              showbaseFilter={showbaseFilter}
              // Filter Name
              wattFilterName={props?.wattFilterName}
              productSizeFilterName={props?.productSizeFilterName}
              productShapeFilterName={props?.productShapeFilterName}
              productFitFilterName={props?.productFitFilterName}
              productChargingTimeFilterName={
                props?.productChargingTimeFilterName
              }
              productBaseFilterName={props?.productBaseFilterName}
              // Filter Options List
              wattLists={props?.wattLists}
              productSizeList={props?.productSizeList}
              productShapeList={props?.productShapeList}
              productFitList={props?.productFitList}
              productChargingTimeList={props?.productChargingTimeList}
              productBaseList={props?.productBaseList}
              // Basic Filters & Condtions
              filterHandler={filterHandler}
              handleLoadMore={handleLoadMore}
              fetchProducts={fetchProducts}
              resetHandler={resetHandler}
              // Stored Values
              wattData={wattData}
              data={products}
              size={size}
              shape={shape}
              fit={fit}
              chargingTime={chargingTime}
              base={base}
              search={search}
              showClearAll={showClearAll}
              // Ranges For Slider
              wattRange={wattRange}
            />
          </ErrorBoundary>
        </div>
      </div>
    </>
  );
};

export default ProductFilter;
