"use client";
import React, { useRef } from "react";
import ErrorBoundary from "../common/ErrorBoundary";
import { getLightingProducts } from "@/lib/api/api.service";
import CategorySidebar from "../common/ProductFilters/CategorySidebar";
import LightingCatProductItems from "../common/ProductFilters/LightingCatProductItems";

const ProductFilter = (props: any) => {
  // Storing Values For API CALL.
  const [category, setCategory] = React.useState<string>("");
  const [subCategory, setSubCategory] = React.useState<string>("");
  const [size, setSize] = React.useState<string[]>([]);
  const [shape, setShape] = React.useState<string[]>([]);
  const [fit, setFit] = React.useState<string[]>([]);
  const [chargingTime, setChargingTime] = React.useState<string[]>([]);
  const [base, setBase] = React.useState<string[]>([]);

  // Watt Data
  const minWatt = (props?.enableWatt && props?.wattLists?.minWatt) || 0;
  const maxWatt = (props?.enableWatt && props?.wattLists?.maxWatt) || 100;

  // ✅ State for selected Mah, Watt & Ampere range
  const wattData: [number, number] = [minWatt, maxWatt];

  const [wattRange, setWattRange] = React.useState<[number, number]>(wattData);

  // Display Or Hide Filters Based Upon Conditions
  const [showWattFilter, setShowWattFilter] = React.useState<boolean>(true);

  // Display Or Hide Consumer Lighting Sub Filters Based Upon Conditions
  const [showSizeFilter, setShowSizeFilter] = React.useState<boolean>(false);
  const [showShapeFilter, setShowShapeFilter] = React.useState<boolean>(false);
  const [showFitFilter, setShowFitFilter] = React.useState<boolean>(false);
  const [showChargingTimeFilter, setShowChargingTimeFilter] =
    React.useState<boolean>(false);
  const [showbaseFilter, setShowbaseFilter] = React.useState<boolean>(false);

  // Show Custom Product Watt Filter
  const [showSubCategoryFilter3, setShowSubCategoryFilter3] =
    React.useState<boolean>(true);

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

  // Filtered Data Based Upon Condition
  const [productSubCategoryList, setProductSubCategoryList] = React.useState(
    [],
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
        category: "",
        subCategory: "",
        wattRange: wattRange,
        size: [],
        shape: [],
        fit: [],
        chargingTime: [],
        base: [],
      });
    } else {
      // Removed Stored Values
      setCategory("");
      setSubCategory("");
      setWattRange(wattData);
      setSize([]);
      setShowSizeFilter(false);
      setShape([]);
      setShowShapeFilter(false);
      setFit([]);
      setShowFitFilter(false);
      setChargingTime([]);
      setShowChargingTimeFilter(false);
      setBase([]);
      setShowbaseFilter(false);
      // Removed Filter Values
      setProductSubCategoryList([]);
      // Fetch Products
      fetchProducts({
        page: 1,
        search,
        category: "",
        subCategory: "",
        wattRange: wattData,
        size: [],
        shape: [],
        fit: [],
        chargingTime: [],
        base: [],
      });
      filterWatchHandler("", "", wattRange, [], [], [], [], []);
    }
  };

  // Handle Pagination
  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1);
    fetchProducts({
      page: currentPage + 1,
      search,
      category,
      subCategory,
      wattRange,
      size,
      shape,
      fit,
      chargingTime,
      base,
    });
  };

  const filterWatchHandler = (
    category: string,
    subCategory: string,
    wattRange: [number, number],
    size: string[],
    shape: string[],
    fit: string[],
    chargingTime: string[],
    base: string[],
  ) => {
    if (
      (category !== "" && category !== undefined) ||
      (subCategory !== "" && subCategory !== undefined) ||
      size.length > 0 ||
      shape.length > 0 ||
      fit.length > 0 ||
      chargingTime.length > 0 ||
      base.length > 0 ||
      wattRange[0] !== minWatt ||
      wattRange[1] !== maxWatt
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
    const nextCategory = props?.category ?? category;
    let nextSubCategory = props?.subCategory ?? subCategory;
    let nextWattRange = props?.wattRange ?? wattRange;
    let nextSize = props?.size ?? size;
    let nextShape = props?.shape ?? shape;
    let nextFit = props?.fit ?? fit;
    let nextChargingTime = props?.chargingTime ?? chargingTime;
    let nextBase = props?.base ?? base;

    // update state with new values
    setSearch(nextSearch);
    setCategory(nextCategory);
    // Enable Filter For Product Sub Category
    if (props?.category) {
      const filtered = defaultProductSubCategoryList.filter(
        (item: any) =>
          item?.subCategoryList?.productCategory?.id === props?.category,
      );
      if (filtered.length > 0) {
        setProductSubCategoryList(filtered);
        setSubCategory("");
        nextSubCategory = [];
        nextWattRange = wattData;
        // Hide Sub Filters For Consumer Lighting 
        setShowFitFilter(false)
        setShowShapeFilter(false);
        setShowSizeFilter(false);
        setShowChargingTimeFilter(false);
      } else {
        setProductSubCategoryList([]);
        setSubCategory("");
        nextSubCategory = [];
        nextWattRange = wattData;
        // Hide Sub Filters For Consumer Lighting 
        setShowFitFilter(false)
        setShowShapeFilter(false);
        setShowSizeFilter(false);
        setShowChargingTimeFilter(false);


      }
    } else if (props?.subCategory) {
      setSubCategory(nextSubCategory);
      setSize([]);
      setShape([]);
      setFit([]);
      setChargingTime([]);
      setBase([]);
      nextSize = []
      nextShape = [];
      nextFit = []
      nextChargingTime = []
      nextBase = []
      // Handle Size Filter
      const sizelists = (defaultProductSizeList || []).filter((item: any) => {
        const size = item?.sizeList;
        if (!size) return false;

        // ----- CATEGORY CHECK -----
        const category = size?.productCategory;
        const categoryId =
          typeof category == "string" ? category : category?.id;

        const categoryMatch = categoryId == nextCategory;

        // ----- SUBCATEGORY CHECK -----
        const subcategories = size?.productSubCategory || [];

        const subCategoryMatch = subcategories.some((sub: any) => {
          const subId = typeof sub == "string" ? sub : sub?.id;
          return nextSubCategory.includes(subId);
        });

        return categoryMatch && subCategoryMatch;
      });

      if (sizelists.length > 0) {
        setShowSizeFilter(true);
      } else {
        setShowSizeFilter(false);
      }

      // Product Shape
      const shapelists = (defaultProductShapeList || []).filter((item: any) => {
        const shape = item?.shapeList;
        if (!shape) return false;

        // ----- CATEGORY CHECK -----
        const category = shape?.productCategory;
        const categoryId =
          typeof category == "string" ? category : category?.id;

        const categoryMatch = categoryId == nextCategory;

        // ----- SUBCATEGORY CHECK -----
        const subcategories = shape?.productSubCategory || [];

        const subCategoryMatch = subcategories.some((sub: any) => {
          const subId = typeof sub == "string" ? sub : sub?.id;
          return nextSubCategory.includes(subId);
        });

        return categoryMatch && subCategoryMatch;
      });

      if (shapelists.length > 0) {
        setShowShapeFilter(true);
      } else {
        setShowShapeFilter(false);
      }

      // Product Fit

      const fitlists = (defaultProductFitList || []).filter((item: any) => {
        const fit = item?.fitList;
        if (!fit) return false;

        // ----- CATEGORY CHECK -----
        const category = fit?.productCategory;
        const categoryId =
          typeof category == "string" ? category : category?.id;

        const categoryMatch = categoryId == nextCategory;

        // ----- SUBCATEGORY CHECK -----
        const subcategories = fit?.productSubCategory || [];

        const subCategoryMatch = subcategories.some((sub: any) => {
          const subId = typeof sub == "string" ? sub : sub?.id;
          return nextSubCategory.includes(subId);
        });

        return categoryMatch && subCategoryMatch;
      });

      if (fitlists.length > 0) {
        setShowFitFilter(true);
      } else {
        setShowFitFilter(false);
      }
      // Product Charging Time

      const chargingTimelists = (defaultProductChargingTimeList || []).filter(
        (item: any) => {
          const chargingTime = item?.chargingTimeList;
          if (!chargingTime) return false;

          // ----- CATEGORY CHECK -----
          const category = chargingTime?.productCategory;
          const categoryId =
            typeof category == "string" ? category : category?.id;

          const categoryMatch = categoryId == nextCategory;

          // ----- SUBCATEGORY CHECK -----
          const subcategories = chargingTime?.productSubCategory || [];

          const subCategoryMatch = subcategories.some((sub: any) => {
            const subId = typeof sub == "string" ? sub : sub?.id;
            return nextSubCategory.includes(subId);
          });

          return categoryMatch && subCategoryMatch;
        },
      );

      if (chargingTimelists.length > 0) {
        setShowChargingTimeFilter(true);
      } else {
        setShowChargingTimeFilter(false);
      }

      // Product base

      const baselists = (defaultProductBaseList || []).filter((item: any) => {
        const base = item?.baseList;
        if (!base) return false;

        // ----- CATEGORY CHECK -----
        const category = base?.productCategory;
        const categoryId =
          typeof category == "string" ? category : category?.id;

        const categoryMatch = categoryId == nextCategory;

        // ----- SUBCATEGORY CHECK -----
        const subcategories = base?.productSubCategory || [];

        const subCategoryMatch = subcategories.some((sub: any) => {
          const subId = typeof sub == "string" ? sub : sub?.id;
          return nextSubCategory.includes(subId);
        });

        return categoryMatch && subCategoryMatch;
      });

      if (baselists.length > 0) {
        setShowbaseFilter(true);
      } else {
        setShowbaseFilter(false);
      }
    } else if (props?.size) {
      setSize(nextSize);
      setShape([]);
      setFit([]);
      setChargingTime([]);
      setBase([]);
      nextShape = [];
      nextFit = []
      nextChargingTime = []
      nextBase = []
    } else if (props?.shape) {
      setShape(nextShape);
      setSize([]);
      setFit([]);
      setChargingTime([]);
      setBase([]);
      nextSize = []
      nextFit = []
      nextChargingTime = []
      nextBase = []
    } else if (props?.fit) {
      setFit(nextFit)
      setSize([]);
      setShape([]);
      setChargingTime([]);
      setBase([]);
      nextSize = []
      nextShape = [];
      nextChargingTime = []
      nextBase = []
    } else if (props?.chargingTime) {
      setChargingTime(nextChargingTime);
      setSize([]);
      setShape([]);
      setFit([]);
      setBase([]);
      nextSize = []
      nextShape = [];
      nextFit = []
      nextBase = []
    } else if (props?.base) {
      setBase(nextBase);
      setSize([]);
      setShape([]);
      setFit([]);
      setChargingTime([]);
      nextSize = []
      nextShape = [];
      nextFit = []
      nextChargingTime = []
    }

    // Api Call 
    filterWatchHandler(
      nextCategory,
      nextSubCategory,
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
        category: nextCategory,
        subCategory: nextSubCategory,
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
    category,
    subCategory,
    wattRange,
    size,
    shape,
    fit,
    chargingTime,
    base,
  }: {
    page: number;
    search: string;
    category: string;
    subCategory: string;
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
    if (page > 1) {
      setIsLoadMore(true);
    } else {
      setIsLoading(true);
    }

    // Product Search
    if (search) query.append("search", search);

    // Product Category
    if (category !== "" && category !== undefined)
      query.append("category", category);

    // Product SubCategory
    if (subCategory !== "" && subCategory !== undefined)
      query.append("subCategory", subCategory);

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
      <div className="flex gap-6 w-full pt-6 pb-14 px-13 max-xl:px-5 max-lg:flex-wrap max-lg:px-0 bg-white max-md:pb-8">
        <div className="w-[330px] max-lg:w-full max-lg:hidden block">
          <ErrorBoundary>
            <CategorySidebar
              // Show & Hide Filters
              enableProductCategory={props?.enableProductCategory}
              enableProductSubCategory={props?.enableProductSubCategory}
              showSubCategoryFilter3={showSubCategoryFilter3}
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
              productCategoryFilterName={props?.productCategoryFilterName}
              productSubCategoryFilterName={props?.productSubCategoryFilterName}
              wattFilterName={props?.wattFilterName}
              productSizeFilterName={props?.productSizeFilterName}
              productShapeFilterName={props?.productShapeFilterName}
              productFitFilterName={props?.productFitFilterName}
              productChargingTimeFilterName={
                props?.productChargingTimeFilterName
              }
              productBaseFilterName={props?.productBaseFilterName}
              // Filter Options List
              productCategoryList={props?.productCategoryList}
              productSubCategoryList={productSubCategoryList}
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
              category={category}
              subCategory={subCategory}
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
            <LightingCatProductItems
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
              enableProductCategory={props?.enableProductCategory}
              enableProductSubCategory={props?.enableProductSubCategory}
              showSubCategoryFilter3={showSubCategoryFilter3}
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
              productCategoryFilterName={props?.productCategoryFilterName}
              productSubCategoryFilterName={props?.productSubCategoryFilterName}
              wattFilterName={props?.wattFilterName}
              productSizeFilterName={props?.productSizeFilterName}
              productShapeFilterName={props?.productShapeFilterName}
              productFitFilterName={props?.productFitFilterName}
              productChargingTimeFilterName={
                props?.productChargingTimeFilterName
              }
              productBaseFilterName={props?.productBaseFilterName}
              // Filter Options List
              productCategoryList={props?.productCategoryList}
              productSubCategoryList={productSubCategoryList}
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
              category={category}
              subCategory={subCategory}
              wattData={wattData}
              size={size}
              shape={shape}
              fit={fit}
              chargingTime={chargingTime}
              base={base}
              data={products}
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
