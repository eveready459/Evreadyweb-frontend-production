"use client";
import React, { useRef } from "react";
import { getAppliancesAccessoriesProducts } from "@/lib/api/api.service";
import CategorySidebar from "@/components/common/ProductFilters/CategorySidebar";
import CatProductItems from "@/components/common/ProductFilters/CatProductItems";
import ErrorBoundary from "@/components/common/ErrorBoundary";

const ProductFilter = (props: any) => {
    // Storing Values For API CALL.
    const [category, setCategory] = React.useState<string>("");
    const [subCategory, setSubCategory] = React.useState<string[]>([]);
    const [types, setTypes] = React.useState<string[]>([]);

    // Show Hide Sub Category Filter
    const [showSubCategoryFilter1, setShowSubCategoryFilter1] = React.useState<boolean>(true);


    // Product
    const [products, setProducts] = React.useState<any[]>(props?.productList.docs || []);

    // Original Data 
    const [defaultProductSubCategoryList, setDefaultProductSubCategoryList] = React.useState(props?.productSubCategoryList);
    const [defaultProductTypesList, setDefaultProductTypesList] = React.useState(props?.productTypesList);

    // Filtered Data Based Upon Condition
    const [productSubCategoryList, setProductSubCategoryList] = React.useState([]);
    const [productTypeList, setProductTypeList] = React.useState([]);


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
                types: []
            });
        } else {
            // Removed Stored Values
            setCategory("");
            setSubCategory([]);
            setTypes([])
            // Removed Filter Values
            setProductSubCategoryList([]);
            setProductTypeList([])
            // Fetch Products
            fetchProducts({
                page: 1,
                search,
                category: "",
                subCategory: [],
                types: []
            });
            filterWatchHandler("", [], []);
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
            types
        });
    };

    const filterWatchHandler = (category: string, subCategory: string[], types: string[]) => {
        if (
            (category !== "" && category !== undefined) ||
            subCategory.length > 0 || types.length > 0) {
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
        let nextTypes = props?.types ?? types;

        // update state with new values
        setSearch(nextSearch);
        setCategory(nextCategory)
        setSubCategory(nextSubCategory)
        setTypes(nextTypes)
        filterWatchHandler(nextCategory, nextSubCategory, nextTypes)

        // Enable Filter For Product Sub Category
        if (props?.category) {
            const filtered = defaultProductSubCategoryList.filter((item: any) => item?.subCategoryList?.productCategory?.id === props?.category);
            if (filtered.length > 0) {
                setProductSubCategoryList(filtered)
                setSubCategory([])
                setTypes([])
                setProductTypeList([])
                nextSubCategory = []
                nextTypes = []
            } else {
                setProductSubCategoryList([])
                setSubCategory([])
                setTypes([])
                setProductTypeList([])
                nextSubCategory = []
                nextTypes = []
            }
        } else if (props?.subCategory) {
            const filtered = defaultProductTypesList.filter((item: any) => {
                const hasProductCategory = !!item?.typesList?.productCategory?.id;
                const hasProductSubCategory = !!item?.typesList?.productSubCategory?.id;
                const subCategoryId = item?.typesList?.productSubCategory?.id?.toString();
                const isIncluded = props?.subCategory?.includes(subCategoryId);
                return hasProductCategory && hasProductSubCategory && isIncluded;
            });
            setProductTypeList(filtered)
            setTypes([])
            nextTypes = []
        }

        // debounce API call
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            fetchProducts({
                page,
                search: nextSearch,
                category: nextCategory,
                subCategory: nextSubCategory,
                types: nextTypes
            });
        }, 500);
    };

    const fetchProducts = async ({
        page,
        search,
        category,
        subCategory,
        types
    }: {
        page: number;
        search: string;
        category: string;
        subCategory: string[];
        types: string[]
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
            <div className="flex gap-6 w-full pt-6 pb-14 px-13 max-xl:px-5 max-lg:flex-wrap max-lg:px-0 bg-white max-md:pb-8">
                <div className="w-[330px] max-lg:w-full max-lg:hidden block">
                    <ErrorBoundary>
                        <CategorySidebar
                            // Show & Hide Filters
                            enableProductCategory={props?.enableProductCategory}
                            enableProductSubCategory={props?.enableProductSubCategory}
                            enableTypes={props?.enableTypes}
                            showSubCategoryFilter1={showSubCategoryFilter1}
                            // Filter Name
                            productCategoryFilterName={props?.productCategoryFilterName}
                            productSubCategoryFilterName={props?.productSubCategoryFilterName}
                            typesFilterName={props?.typesFilterName}
                            // Filter Options List
                            productCategoryList={props?.productCategoryList}
                            productSubCategoryList={productSubCategoryList}
                            productTypesList={productTypeList}
                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            resetHandler={resetHandler}
                            // Stored Values
                            category={category}
                            subCategory={subCategory}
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
                            enableProductCategory={props?.enableProductCategory}
                            enableProductSubCategory={props?.enableProductSubCategory}
                            enableTypes={props?.enableTypes}
                            showSubCategoryFilter1={showSubCategoryFilter1}

                            // Filter Name
                            productCategoryFilterName={props?.productCategoryFilterName}
                            productSubCategoryFilterName={props?.productSubCategoryFilterName}
                            typesFilterName={props?.typesFilterName}

                            // Filter Options List
                            productCategoryList={props?.productCategoryList}
                            productSubCategoryList={productSubCategoryList}
                            productTypesList={productTypeList}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            handleLoadMore={handleLoadMore}
                            fetchProducts={fetchProducts}
                            resetHandler={resetHandler}

                            // Stored Values
                            category={category}
                            subCategory={subCategory}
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
