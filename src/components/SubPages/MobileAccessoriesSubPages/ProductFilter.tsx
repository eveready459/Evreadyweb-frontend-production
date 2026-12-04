"use client";
import React, { useRef } from "react";
import { getMobileAccessoriesProducts } from "@/lib/api/api.service";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import CategorySidebar from "@/components/common/ProductFilters/CategorySidebar";
import CatProductItems from "@/components/common/ProductFilters/CatProductItems";
import { motion } from 'framer-motion';

const ProductFilter = (props: any) => {

    // Product Sub Category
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
    const [showSubCategoryFilter1, setShowSubCategoryFilter1] = React.useState<boolean>(true);
    const [showWattFilter, setShowWattFilter] = React.useState<boolean>(true);
    const [showMahFilter, setShowMahFilter] = React.useState<boolean>(true);
    const [showAmpereFilter, setShowAmpereFilter] = React.useState<boolean>(true);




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
                subCategory: subCategory,
                wattRange: wattRange,
                ampereRange: ampereRange,
                mahRange: mahRange

            });
        } else {
            // Removed Stored Values
            setWattRange(wattData);
            setAmpereRange(ampereData)
            setMahRange(mahData)
            setSubCategory([])
            // Fetch Products
            fetchProducts({
                page: 1,
                search,
                subCategory: [],
                wattRange: wattData,
                ampereRange: ampereData,
                mahRange: mahData

            });
            filterWatchHandler(subCategory, wattRange);
        }
    };

    // Handle Pagination
    const handleLoadMore = () => {
        setCurrentPage(currentPage + 1);
        fetchProducts({
            page: currentPage + 1,
            search,
            subCategory,
            wattRange,
            ampereRange,
            mahRange
        });
    };

    const filterWatchHandler = (subCategory: string[], wattRange: [number, number]) => {
        if (
            subCategory.length > 0 || mahRange[0] !== minMah || mahRange[1] !== maxMah ||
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
        let nextSubCategory = props?.subCategory ?? subCategory;
        let nextWattRange = props?.wattRange ?? wattRange;
        let nextMahRange = props?.mahRange ?? mahRange;
        let nextAmpereRange = props?.ampereRange ?? ampereRange;


        // update state with new values
        setSearch(nextSearch);
        setSubCategory(nextSubCategory);
        setWattRange(nextWattRange);
        setMahRange(nextMahRange);
        setAmpereRange(nextAmpereRange)
        // Filter Watch Handler
        filterWatchHandler(nextSubCategory, nextWattRange);

        // debounce API call
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            fetchProducts({
                page,
                search: nextSearch,
                wattRange: nextWattRange,
                mahRange: nextMahRange,
                ampereRange: nextAmpereRange,
                subCategory: nextSubCategory,
            });
        }, 500);
    };

    const fetchProducts = async ({
        page,
        search,
        subCategory,
        mahRange,
        wattRange,
        ampereRange,
    }: {
        page: number;
        search: string;
        subCategory: string[];
        mahRange: [number, number];
        wattRange: [number, number];
        ampereRange: [number, number];
    }) => {
        const query = new URLSearchParams();
        query.append("page", String(page));
        query.append("limit", String("9"));
        query.append("category", props?.productCategory.id);

        if (page > 1) {
            setIsLoadMore(true);
        } else {
            setIsLoading(true);
        }

        // Product Search
        if (search) query.append("search", search);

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
                            enableProductSubCategory={props?.enableProductSubCategory}
                            showSubCategoryFilter1={showSubCategoryFilter1}
                            enableWatt={props.enableWatt}
                            showWattFilter={showWattFilter}
                            enableMah={props?.enableMah}
                            showMahFilter={showMahFilter}
                            enableAmpere={props?.enableAmpere}
                            showAmpereFilter={showAmpereFilter}


                            // Filter Name
                            productSubCategoryFilterName={props?.productSubCategoryFilterName}
                            wattFilterName={props?.wattFilterName}
                            mahFilterName={props?.mahFilterName}
                            ampereFilterName={props?.ampereFilterName}


                            // Filter Options List
                            productSubCategoryList={props?.productSubCategoryList}
                            wattLists={props?.wattLists}
                            mahLists={props?.mahLists}
                            ampereLists={props?.ampereLists}


                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            resetHandler={resetHandler}
                            // Stored Values
                            mahData={mahData}
                            wattData={wattData}
                            ampereData={ampereData}
                            subCategory={subCategory}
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
                            // Show & Hide Filters
                            enableProductSubCategory={props?.enableProductSubCategory}
                            showSubCategoryFilter1={showSubCategoryFilter1}
                            enableWatt={props.enableWatt}
                            showWattFilter={showWattFilter}
                            enableMah={props?.enableMah}
                            showMahFilter={showMahFilter}
                            enableAmpere={props?.enableAmpere}
                            showAmpereFilter={showAmpereFilter}

                            // Filter Name
                            productSubCategoryFilterName={props?.productSubCategoryFilterName}
                            wattFilterName={props?.wattFilterName}
                            mahFilterName={props?.mahFilterName}
                            ampereFilterName={props?.ampereFilterName}

                            // Filter Options List
                            productSubCategoryList={props?.productSubCategoryList}
                            wattLists={props?.wattLists}
                            mahLists={props?.mahLists}
                            ampereLists={props?.ampereLists}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            handleLoadMore={handleLoadMore}
                            fetchProducts={fetchProducts}
                            resetHandler={resetHandler}
                            // Stored Values
                            data={products}
                            wattData={wattData}
                            mahData={mahData}
                            ampereData={ampereData}
                            subCategory={subCategory}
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
