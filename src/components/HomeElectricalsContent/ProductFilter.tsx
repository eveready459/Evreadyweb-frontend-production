"use client";
import React, { useRef } from "react";
import ErrorBoundary from "../common/ErrorBoundary";
import { getHomeElectricalProducts } from "@/lib/api/api.service";
import CategorySidebar from "../common/ProductFilters/CategorySidebar";
import CatProductItems from "../common/ProductFilters/CatProductItems";

const ProductFilter = (props: any) => {
  // Storing Values For API CALL.
  const [category, setCategory] = React.useState<string>("");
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
  const [showAmpereFilter, setShowAmpereFilter] = React.useState<boolean>(false);
  const [showVariantsFilter, setShowVariantsFilter] = React.useState<boolean>(false);
  const [showGearTypeFilter, setShowGearTypeFilter] = React.useState<boolean>(false);
  const [showPoleTypeFilter, setShowPoleTypeFilter] = React.useState<boolean>(false);


  // Default Data

  const [productVariantsList, setProductVariantsList] = React.useState(
    props?.productVariantList,
  );

  const [productGearTypeList, setProductGearTypeList] = React.useState(
    props?.productSwitchGearList,
  );


  const [productPoleTypeList, setProductPoleTypeList] = React.useState(
    props?.productPoleTypeList,
  );


  // Display Data in Filters
  // Store Data of Variants List For Display
  const [variantList, setVariantList] = React.useState([]);

  // Store Data of Gear List For Display
  const [switchGearList, setSwitchGearList] = React.useState([]);

  // Store Data of Pole Type List For Display
  const [poleTypeList, setPoleTypeList] = React.useState([]);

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
        category: category,
        variants: variants,
        switchGear: switchGear,
        poleType: poleType,
        ampereRange: ampereRange,
      });
    } else {
      // Removed Stored Values
      setCategory("");
      setVariants([]);
      setSwitchGear([])
      setPoleType([])
      setAmpereRange(ampereData)
      // Hide Filters
      setShowVariantsFilter(false)
      setShowGearTypeFilter(false)
      setShowPoleTypeFilter(false)
      // Reset Filters
      setVariantList([]);
      setSwitchGearList([]);
      setPoleTypeList([]);
      // Fetch Products
      fetchProducts({
        page: 1,
        search,
        category: "",
        variants: [],
        switchGear: [],
        poleType: [],
        ampereRange: ampereData,
      });
      filterWatchHandler("", [], [], [], ampereData);
    }
  };

  // Handle Pagination
  const handleLoadMore = () => {
    setCurrentPage(currentPage + 1);
    fetchProducts({
      page: currentPage + 1,
      search,
      category: "",
      variants,
      switchGear,
      poleType,
      ampereRange,
    });
  };

  const filterWatchHandler = (category: string, variants: string[], switchGear: string[], poleType: string[], ampereRange: [number, number]) => {
    if (
      (category !== "" && category !== undefined) ||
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
    const nextCategory = props?.category ?? category;
    let nextVariants = props?.variants ?? variants;
    let nextSwitchGear = props?.switchGear ?? switchGear;
    let nextPoleType = props?.poleType ?? poleType;
    let nextAmpereRange = props?.ampereRange ?? ampereRange;

    if (props?.category) {
      // Filter Variants

      if (props.category === '68da392f317946128e61c8c8') {
        setShowAmpereFilter(true);
      }else{
        setShowAmpereFilter(false)
      }

      const filteredVariants = productVariantsList?.filter(
        ({ variantList }: any) => variantList?.productCategory?.id === props?.category
      );

      if (filteredVariants.length > 0) {
        setShowVariantsFilter(true);
        setVariantList(filteredVariants);
      } else {
        nextVariants = [];
        setShowVariantsFilter(false);
        setVariantList(filteredVariants);
      }

      // Filter Switch Gear

      const filteredSwitchGear = productGearTypeList?.filter(
        ({ switchGearList }: any) => switchGearList?.productCategory?.id === props?.category
      );

      if (filteredSwitchGear.length > 0) {
        setShowGearTypeFilter(true);
        setSwitchGearList(filteredSwitchGear);
      } else {
        nextSwitchGear=[]
        setShowGearTypeFilter(false);
        setSwitchGearList(filteredSwitchGear);
      }
      // Filter Pole Type

      const filteredPoleType = productPoleTypeList?.filter(
        ({ poleTypeList }: any) => poleTypeList?.productCategory?.id === props?.category
      );

      if (filteredPoleType.length > 0) {
        setShowPoleTypeFilter(true);
        setPoleTypeList(filteredPoleType);
      } else {
        nextPoleType=[]
        setShowPoleTypeFilter(false);
        setPoleTypeList(filteredPoleType);
      }
    }

    // update state with new values
    setSearch(nextSearch);
    setCategory(nextCategory)
    setVariants(nextVariants)
    setSwitchGear(nextSwitchGear)
    setPoleType(nextPoleType)
    setAmpereRange(nextAmpereRange)
    filterWatchHandler(nextCategory, nextVariants, nextSwitchGear, nextPoleType, nextAmpereRange)


    // debounce API call
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      fetchProducts({
        page,
        search: nextSearch,
        category: nextCategory,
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
    category,
    variants,
    switchGear,
    poleType,
    ampereRange,
  }: {
    page: number;
    search: string;
    category: string;
    variants: string[];
    switchGear: string[];
    poleType: string[];
    ampereRange: [number, number];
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
    if (category !== "" && category !== undefined) query.append("category", category);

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
              productVariantList={variantList}
              productSwitchGearList={switchGearList}
              productPoleTypeList={poleTypeList}

              // Basic Filters & Condtions
              filterHandler={filterHandler}
              resetHandler={resetHandler}
              // Stored Values
              category={category}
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
              productVariantList={variantList}
              productSwitchGearList={switchGearList}
              productPoleTypeList={poleTypeList}
              ampereLists={props?.ampereLists}
              // Basic Filters & Condtions
              filterHandler={filterHandler}
              handleLoadMore={handleLoadMore}
              fetchProducts={fetchProducts}
              resetHandler={resetHandler}

              // Stored Values
              category={category}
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
