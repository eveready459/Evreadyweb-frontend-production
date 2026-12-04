"use client";
import React, { useEffect, useRef } from "react";
import { getBatteryProducts } from "@/lib/api/api.service";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import CategorySidebar from "@/components/common/ProductFilters/CategorySidebar";
import CatProductItems from "@/components/common/ProductFilters/CatProductItems";
import { motion } from 'framer-motion';

const BatterySubSubPageProductFilter = (props: any) => {
    // Battery Type
    const [batteryType, setBatteryType] = React.useState<string[]>([])
    // Brand
    const [brand, setBrand] = React.useState<string[]>([])

    // Size
    const [size, setSize] = React.useState<string[]>([])

    // Product
    const [products, setProducts] = React.useState<any[]>(props?.productList.docs || []);

    // Search
    const [search, setSearch] = React.useState("");

    // Show Shelf Life Range Filter 
    const [showShelfLifeFilter, setShowShelfLifeFilter] = React.useState<boolean>(true)

    // Show Battery SIze Filter
    const [showSize, setShowSize] = React.useState<boolean>(true)

    // Product Default Size List 
    const [sizeList, setSizeList] = React.useState([])

    // Product Original Size List
    const [defaultSizeList, setDefaultSizeList] = React.useState(props?.productSizeLists)


    useEffect(() => {
        if (!props?.enableBrand && !props?.productBrandLists) {
            setSizeList(props?.productSizeLists)
        }
    }, [])




    // Clear All 
    const [showClearAll, setShowClearAll] = React.useState<boolean>(false);

    // Current Page
    const [currentPage, setCurrentPage] = React.useState(1);

    // Product Length
    const [length, setLength] = React.useState(props?.productList?.totalDocs || 9);

    // Product Limit
    const [limit, setLimit] = React.useState(9);

    const [isLoading, setIsLoading] = React.useState<boolean>(false);
    const [loadMore, setLoadMore] = React.useState<boolean>(
        props?.productList.hasNextPage || false
    );
    const [isLoadMore, setIsLoadMore] = React.useState<boolean>(false);
    const debounceRef = useRef<NodeJS.Timeout | null>(null);
    // Life
    const minLife = (props?.enableShelfLife && props?.shelfLifeLists?.minShelfLife) || 0;
    const maxLife = (props?.enableShelfLife && props?.shelfLifeLists?.maxShelfLife) || 100;


    // ✅ State for selected Shelf Life range
    const lifeData: [number, number] = [minLife, maxLife];

    const [lifeRange, setLifeRange] = React.useState<[number, number]>(lifeData);

    const resetHandler = (type: string) => {
        setCurrentPage(1);
        if (type == "SEARCH") {
            setSearch("");
            fetchProducts({
                page: 1,
                search: "",
                lifeRange,
                size,
                brand,
                batteryType
            });
        } else {
            setSize([]);
            setBrand([]);
            setBatteryType([])
            setLifeRange(lifeData);
            setSizeList([])
            fetchProducts({
                page: 1,
                search,
                lifeRange: lifeData,
                size: [],
                brand: [],
                batteryType: []
            });
            filterWatchHandler([], [], [], lifeData);
        }
    };

    // Handle Pagination
    const handleLoadMore = () => {
        setCurrentPage(currentPage + 1);
        fetchProducts({
            page: currentPage + 1,
            search,
            lifeRange,
            size,
            brand,
            batteryType
        });
    };

    const filterWatchHandler = (brand: string[], size: string[], batteryType: string[], lifeRange: [number, number]) => {
        if (
            lifeRange[0] !== minLife ||
            lifeRange[1] !== maxLife ||
            size.length > 0 || brand.length > 0 || batteryType.length > 0
        ) {
            setShowClearAll(true);
        } else {
            setShowClearAll(false);
        }
    };


    const filterHandler = (props: any) => {
        let page = 1;
        setCurrentPage(page);

        // ✅ Build fresh filters with reset rules
        let filters = {
            search: props?.search ?? search,
            lifeRange: props?.lifeRange ?? lifeRange,
            size: props?.size ?? size,
            brand: props?.brand ?? brand,
            batteryType: props?.batteryType ?? batteryType,
        };

        // ✅ Reset dependent values
        if (props?.brand) {
            filters = {
                ...filters,
                size: [],        // clear size
                batteryType: [], // clear battery type

            };

            // Filter New Product Size List

            const filtered = defaultSizeList?.filter(
                ({ sizeList }: any) => {
                    const brands = sizeList.productsBrand;
                    if (Array.isArray(brands)) {
                        return brands.some((b) => props?.brand.includes(b.id));
                    }

                    if (typeof brands === "string") {
                        return props?.brand.includes(brands);
                    }

                    return false;
                },
            );

            setSizeList(filtered)


        } else if (props?.batteryType) {
            filters = {
                ...filters,
                size: [], // clear size if battery type changes
            };
        }

        // Update state with fresh filters
        setSearch(filters.search);
        setLifeRange(filters.lifeRange);
        setSize(filters.size);
        setBrand(filters.brand)
        setBatteryType(filters.batteryType);

        filterWatchHandler(
            filters.brand,
            filters.size,
            filters.batteryType,
            filters.lifeRange,
        );


        // Clear debounce if exists
        if (debounceRef.current) clearTimeout(debounceRef.current);

        // ✅ Always call API with the latest filters
        debounceRef.current = setTimeout(() => {
            fetchProducts({
                page,
                ...filters,
            });
        }, 500);
    };

    const fetchProducts = async ({
        page,
        search,
        lifeRange,
        batteryType,
        size,
        brand
    }: {
        page: number;
        search: string;
        lifeRange: [number, number];
        batteryType: string[];
        size: string[];
        brand: string[]
    }) => {
        const query = new URLSearchParams();
        query.append("page", String(page));
        query.append("limit", String(limit));
        query.append("productSubCategory", `${props?.productSubCategory?.id}`);
        if (props?.productBrand?.id) {
            query.append("brand", `${props?.productBrand?.id}`);
        }

        if (page > 1) {
            setIsLoadMore(true);
        } else {
            setIsLoading(true);
        }
        // Product Search
        if (search) query.append("search", search);
        // Product Watt
        if (lifeRange[0] !== minLife || lifeRange[1] !== maxLife) {
            query.append("minLife", String(lifeRange[0]));
            query.append("maxLife", String(lifeRange[1]));

        }

        // Product Size 
        if (size.length > 0) query.append("size", size.join(","));

        // Product Brand 
        if (brand.length > 0) query.append("brand", brand.join(","));

        // Battery Typ
        if (batteryType.length > 0) query.append("batteryType", batteryType.join(","));



        try {
            const data = await getBatteryProducts({ params: query.toString() });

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
                            // Filter Disable & Enable Condition
                            enableBrand={props?.enableBrand}
                            enableSize={props?.enableSize}
                            showSize={showSize}
                            enableShelfLife={props?.enableShelfLife}
                            showShelfLifeFilter={showShelfLifeFilter}
                            enableBatteryType={props?.enableBatteryType}

                            // Filter Name
                            brandFilterName={props?.brandFilterName}
                            sizeFilterName={props?.sizeFilterName}
                            shelfLifeFilterName={props?.shelfLifeFilterName}
                            batteryTypeFilterName={props?.batteryTypeFilterName}

                            // Filter Options List
                            productBrandList={props?.productBrandLists}
                            productSizeLists={sizeList}
                            shelfLifeLists={props?.shelfLifeLists}
                            productBatteryTypeList={props?.productBatteryTypeList}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            resetHandler={resetHandler}
                            // Stored Values
                            size={size}
                            brand={brand}
                            batteryType={batteryType}
                            lifeData={lifeData}
                            lifeRange={lifeRange}
                            search={search}
                            showClearAll={showClearAll}
                        />
                    </ErrorBoundary>
                </div>
                <div className="flex-1">
                    <ErrorBoundary>
                        <CatProductItems
                            // Product Color
                            color={props?.color}
                            descColor={props?.descColor}
                            // Product card Bg Images
                            normalProductBg={props?.normalProductBg}
                            largeProductBg={props?.largeProductBg}

                            // Products Data
                            size={size}
                            brand={brand}
                            batteryType={batteryType}
                            lifeData={lifeData}
                            data={products}
                            lifeRange={lifeRange}
                            search={search}

                            // Filter Disable & Enable Condition
                            enableSize={props?.enableSize}
                            showSize={showSize}
                            enableBrand={props?.enableBrand}
                            enableShelfLife={props?.enableShelfLife}
                            showShelfLifeFilter={showShelfLifeFilter}
                            enableBatteryType={props?.enableBatteryType}

                            // Filter Name
                            brandFilterName={props?.brandFilterName}
                            sizeFilterName={props?.sizeFilterName}
                            shelfLifeFilterName={props?.shelfLifeFilterName}
                            batteryTypeFilterName={props?.batteryTypeFilterName}

                            // Filter Options List
                            productSizeLists={sizeList}
                            shelfLifeLists={props?.shelfLifeLists}
                            productBrandList={props?.productBrandLists}
                            productBatteryTypeList={props?.productBatteryTypeList}

                            // Handlers
                            filterHandler={filterHandler}
                            handleLoadMore={handleLoadMore}
                            fetchProducts={fetchProducts}
                            resetHandler={resetHandler}

                            // Conditions
                            isLoadMore={isLoadMore}
                            isLoading={isLoading}
                            loadMore={loadMore}
                            length={length}
                            showClearAll={showClearAll}
                        />
                    </ErrorBoundary>
                </div>
            </div>
        </>
    );
};

export default BatterySubSubPageProductFilter;
