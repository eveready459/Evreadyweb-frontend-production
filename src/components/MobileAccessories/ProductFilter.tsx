"use client";
import React, { useRef } from "react";
import { getMobileAccessoriesProducts } from "@/lib/api/api.service";
import ErrorBoundary from "../common/ErrorBoundary";
import CategorySidebar from "../common/ProductFilters/CategorySidebar";
import CatProductItems from "../common/ProductFilters/CatProductItems";

const ProductFilter = (props: any) => {
    // Storing Values For API CALL.
    const [category, setCategory] = React.useState<string>("");
    const [subCategory, setSubCategory] = React.useState<string[]>([]);

    // Mah Data 
    const minMah = (props?.enableMah && props?.mahLists?.minMah) || 0;
    const maxMah = (props?.enableMah && props?.mahLists?.maxMah) || 100;

    // Watt Data
    const minWatt = (props?.enableWatt && props?.wattLists?.minWatt) || 0;
    const maxWatt = (props?.enableWatt && props?.wattLists?.maxWatt) || 100;

    // Ampere Data
    const minAmpere = (props?.enableAmpere && props?.ampereLists?.minAmpere) || 0;
    const maxAmpere = (props?.enableAmpere && props?.ampereLists?.maxAmpere) || 100;

    // ✅ State for selected Mah, Watt & Ampere range
    const mahData: [number, number] = [minMah, maxMah];
    const wattData: [number, number] = [minWatt, maxWatt];
    const ampereData: [number, number] = [minAmpere, maxAmpere];


    const [mahRange, setMahRange] = React.useState<[number, number]>(mahData);
    const [wattRange, setWattRange] = React.useState<[number, number]>(wattData);
    const [ampereRange, setAmpereRange] = React.useState<[number, number]>(ampereData);

    // Display Or Hide Filters Based Upon Conditions
    const [showWattFilter, setShowWattFilter] = React.useState<boolean>(false);
    const [showMahFilter, setShowMahFilter] = React.useState<boolean>(false);
    const [showAmpereFilter, setShowAmpereFilter] = React.useState<boolean>(false);


    // Product
    const [products, setProducts] = React.useState<any[]>(props?.productList.docs || []);

    // Original Data 
    const [defaultProductSubCategoryList, setDefaultProductSubCategoryList] = React.useState(props?.productSubCategoryList);

    // Show Custom Product Sub Category Filter
    const [showSubCategoryFilter1, setShowSubCategoryFilter1] = React.useState<boolean>(true);


    // Filtered Data Based Upon Condition
    const [productSubCategoryList, setProductSubCategoryList] = React.useState([]);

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
                category: "",
                subCategory: [],
                mahRange: mahRange,
                wattRange: wattRange,
                ampereRange: ampereRange,
            });
        } else {
            // Removed Stored Values
            setCategory("");
            setSubCategory([]);
            setMahRange(mahData)
            setWattRange(wattData);
            setAmpereRange(ampereData);
            // Removed Filter Values
            setProductSubCategoryList([]);
            // Fetch Products
            fetchProducts({
                page: 1,
                search,
                category: "",
                subCategory: [],
                mahRange: mahData,
                wattRange: wattData,
                ampereRange: ampereData,
            });
            filterWatchHandler("", [], mahRange, wattRange, ampereRange);
        }
    };

    // Handle Pagination
    const handleLoadMore = () => {
        setCurrentPage(currentPage + 1);
        fetchProducts({
            page: currentPage + 1,
            search,
            category: "",
            subCategory,
            mahRange,
            wattRange,
            ampereRange
        });
    };

    const filterWatchHandler = (category: string, subCategory: string[], mahRange: [number, number], wattRange: [number, number], ampereRange: [number, number]) => {
        if (
            (category !== "" && category !== undefined) ||
            subCategory.length > 0 ||
            mahRange[0] !== minMah || mahRange[1] !== maxMah ||
            wattRange[0] !== minWatt || wattRange[1] !== maxWatt ||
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
        let nextSubCategory = props?.subCategory ?? subCategory;
        let nextWattRange = props?.wattRange ?? wattRange;
        let nextMahRange = props?.mahRange ?? mahRange;
        let nextAmpereRange = props?.ampereRange ?? ampereRange;

        if (props?.wattRange) {
            setWattRange(props?.wattRange)
            setMahRange(mahData)
            setAmpereRange(ampereData)
        } else if (props?.mahRange) {
            setMahRange(props?.mahRange)
            setWattRange(wattData)
            setAmpereRange(ampereData)
        } else if (props?.ampereRange) {
            setWattRange(wattData)
            setMahRange(mahData)
            setAmpereRange(props?.ampereRange)
        }

        // Reset Show & Hide Range Filters Based Upon Category
        switch (nextCategory) {
            case "68c7e8bc4255c7f19fe3f706": // Charger Cable → only Ampere
                setShowAmpereFilter(true);
                setShowMahFilter(false);
                setShowWattFilter(false)
                break;
            case "68c7e8b14255c7f19fe3f6dc": // Ev Charger → only Watt
                setShowWattFilter(true)
                setShowAmpereFilter(false);
                setShowMahFilter(false);
                break;
            case "68c7e8a54255c7f19fe3f6b2": // Ev Power Bank → only Mah
                setShowMahFilter(true);
                setShowAmpereFilter(false);
                setShowWattFilter(false)
                break;
            default:
                break;
        }

        // update state with new values
        setSearch(nextSearch);
        setCategory(nextCategory)
        filterWatchHandler(nextCategory, nextSubCategory, nextMahRange, nextWattRange, nextAmpereRange)

        // Enable Filter For Product Sub Category
        if (props?.category) {
            const filtered = defaultProductSubCategoryList.filter((item: any) => item?.subCategoryList?.productCategory?.id === props?.category);
            if (filtered.length > 0) {
                setProductSubCategoryList(filtered)
                setSubCategory([])
                nextSubCategory = []
                nextAmpereRange = ampereData
                nextWattRange = wattData
                nextMahRange = mahData
            } else {
                setProductSubCategoryList([])
                setSubCategory([])
                nextSubCategory = []
                nextAmpereRange = ampereData
                nextWattRange = wattData
                nextMahRange = mahData

            }
        } else {
            setSubCategory(nextSubCategory)
        }

        // debounce API call
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            fetchProducts({
                page,
                search: nextSearch,
                category: nextCategory,
                subCategory: nextSubCategory,
                mahRange: nextMahRange,
                wattRange: nextWattRange,
                ampereRange: nextAmpereRange
            });
        }, 500);
    };

    const fetchProducts = async ({
        page,
        search,
        category,
        subCategory,
        mahRange,
        wattRange,
        ampereRange,
    }: {
        page: number;
        search: string;
        category: string;
        subCategory: string[];
        mahRange: [number, number];
        wattRange: [number, number];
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

        // Product SubCategory
        if (subCategory.length > 0) query.append("subCategory", subCategory.join(","));

        // Product Mah
        if (mahRange[0] !== minMah || mahRange[1] !== maxMah) {
            query.append("minMah", String(mahRange[0]));
            query.append("maxMah", String(mahRange[1]));
        }
        // Product Watt
        if (wattRange[0] !== minWatt || wattRange[1] !== maxWatt) {
            query.append("minWatt", String(wattRange[0]));
            query.append("maxWatt", String(wattRange[1]));
        }
        // Product Ampere
        if (ampereRange[0] !== minAmpere || ampereRange[1] !== maxAmpere) {
            query.append("minAmpere", String(ampereRange[0]));
            query.append("maxAmpere", String(ampereRange[1]));
        }
        try {
            const data = await getMobileAccessoriesProducts({ params: query.toString() });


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
                            showSubCategoryFilter1={showSubCategoryFilter1}
                            enableWatt={props.enableWatt}
                            showWattFilter={showWattFilter}
                            enableMah={props?.enableMah}
                            showMahFilter={showMahFilter}
                            enableAmpere={props?.enableAmpere}
                            showAmpereFilter={showAmpereFilter}
                            // Filter Name
                            productCategoryFilterName={props?.productCategoryFilterName}
                            productSubCategoryFilterName={props?.productSubCategoryFilterName}
                            wattFilterName={props?.wattFilterName}
                            mahFilterName={props?.mahFilterName}
                            ampereFilterName={props?.ampereFilterName}

                            // Filter Options List
                            productCategoryList={props?.productCategoryList}
                            productSubCategoryList={productSubCategoryList}
                            wattLists={props?.wattLists}
                            mahLists={props?.mahLists}
                            ampereLists={props?.ampereLists}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            resetHandler={resetHandler}
                            // Stored Values
                            category={category}
                            subCategory={subCategory}
                            mahData={mahData}
                            wattData={wattData}
                            ampereData={ampereData}
                            search={search}
                            showClearAll={showClearAll}
                            // Ranges For Slider
                            wattRange={wattRange}
                            mahRange={mahRange}
                            ampereRange={ampereRange}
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
                            brandName={props?.brandName}
                            chargeName={props?.chargeName}
                            subSegmentName={props?.subSegmentName}
                            materialName={props?.materialName}
                            sizeName={props?.sizeName}
                            rechargeableLanterName={props?.rechargeableLanterName}
                            // Filter Options List
                            brandList={props?.brandList}

                            // Show & Hide Filters
                            enableProductCategory={props?.enableProductCategory}
                            enableProductSubCategory={props?.enableProductSubCategory}
                            showSubCategoryFilter1={showSubCategoryFilter1}
                            enableWatt={props.enableWatt}
                            showWattFilter={showWattFilter}
                            enableMah={props?.enableMah}
                            showMahFilter={showMahFilter}
                            enableAmpere={props?.enableAmpere}
                            showAmpereFilter={showAmpereFilter}
                            // Filter Name
                            productCategoryFilterName={props?.productCategoryFilterName}
                            productSubCategoryFilterName={props?.productSubCategoryFilterName}
                            wattFilterName={props?.wattFilterName}
                            mahFilterName={props?.mahFilterName}
                            ampereFilterName={props?.ampereFilterName}

                            // Filter Options List
                            productCategoryList={props?.productCategoryList}
                            productSubCategoryList={productSubCategoryList}
                            wattLists={props?.wattLists}
                            mahLists={props?.mahLists}
                            ampereLists={props?.ampereLists}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            handleLoadMore={handleLoadMore}
                            fetchProducts={fetchProducts}
                            resetHandler={resetHandler}
                            // Stored Values
                            category={category}
                            subCategory={subCategory}
                            mahData={mahData}
                            wattData={wattData}
                            ampereData={ampereData}
                            data={products}
                            search={search}
                            showClearAll={showClearAll}

                            // Ranges For Slider
                            wattRange={wattRange}
                            mahRange={mahRange}
                            ampereRange={ampereRange}
                        />
                    </ErrorBoundary>
                </div>
            </div>
        </>
    );
};

export default ProductFilter;
