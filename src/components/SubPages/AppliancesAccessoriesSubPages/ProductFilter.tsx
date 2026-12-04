"use client";
import React, { useRef } from "react";
import { getAppliancesAccessoriesProducts } from "@/lib/api/api.service";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import CategorySidebar from "@/components/common/ProductFilters/CategorySidebar";
import CatProductItems from "@/components/common/ProductFilters/CatProductItems";
import { motion } from 'framer-motion';

const ProductFilter = (props: any) => {
    // Storing Values For API CALL.
    const [types, setTypes] = React.useState<string[]>([]);

    // Product
    const [products, setProducts] = React.useState<any[]>(props?.productList.docs || []);

    // Original Data 
    const [defaultProductTypesList, setDefaultProductTypesList] = React.useState(props?.productTypesList);


    // Filtered Data
    const [productTypeList, setProductTypeList] = React.useState(props?.productTypesList);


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
                types: []
            });
        } else {
            // Removed Stored Values
            setTypes([])
            // Removed Filter Values
            setProductTypeList(defaultProductTypesList)
            // Fetch Products
            fetchProducts({
                page: 1,
                search,
                types: []
            });
            filterWatchHandler([]);
        }
    };

    // Handle Pagination
    const handleLoadMore = () => {
        setCurrentPage(currentPage + 1);
        fetchProducts({
            page: currentPage + 1,
            search,
            types
        });
    };

    const filterWatchHandler = (types: string[]) => {
        if (types.length > 0) {
            setShowClearAll(true);
        } else {
            setShowClearAll(false);
        }
    };

    const filterHandler = (props: any) => {
        let page = 1;
        setCurrentPage(page);

        const nextSearch = props?.search ?? search;
        let nextTypes = props?.types ?? types;

        // update state with new values
        setSearch(nextSearch);
        setTypes(nextTypes)
        filterWatchHandler(nextTypes)


        // debounce API call
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            fetchProducts({
                page,
                search: nextSearch,
                types: nextTypes
            });
        }, 500);
    };

    const fetchProducts = async ({
        page,
        search,
        types
    }: {
        page: number;
        search: string;
        types: string[]
    }) => {
        const query = new URLSearchParams();
        query.append("page", String(page));
        query.append("limit", String("9"));
        query.append("category", props?.productCategory?.id);
        query.append("subCategory", props?.productSubCategory?.id)

        if (page > 1) {
            setIsLoadMore(true);
        } else {
            setIsLoading(true);
        }

        // Product Search
        if (search) query.append("search", search);

        // Product Types
        if (types.length > 0) query.append("types", types.join(","));

        try {
            const data = await getAppliancesAccessoriesProducts({ params: query.toString() });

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
                            enableTypes={props?.enableTypes}
                            // Filter Name
                            typesFilterName={props?.typesFilterName}
                            // Filter Options List
                            productTypesList={productTypeList}
                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            resetHandler={resetHandler}
                            // Stored Values
                            types={types}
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

                            // Show & Hide Filters
                            enableTypes={props?.enableTypes}

                            // Filter Name
                            typesFilterName={props?.typesFilterName}

                            // Filter Options List
                            productTypesList={productTypeList}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            handleLoadMore={handleLoadMore}
                            fetchProducts={fetchProducts}
                            resetHandler={resetHandler}
                            // Stored Values
                            types={types}
                            data={products}
                            search={search}
                            showClearAll={showClearAll}

                        />
                    </ErrorBoundary>
                </div>
            </div>
        </>
    );
};


export default ProductFilter;
