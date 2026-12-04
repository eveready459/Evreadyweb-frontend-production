"use client";
import React, { useRef } from "react";
import { getFlashlightProducts } from "@/lib/api/api.service";
import ErrorBoundary from "@/components/common/ErrorBoundary";
import CategorySidebar from "@/components/common/ProductFilters/CategorySidebar";
import CatProductItems from "@/components/common/ProductFilters/CatProductItems";
import { motion } from 'framer-motion';

const ProductFilter = (props: any) => {
    // Storing Values For API CALL.
    // Brand
    const [brand, setBrand] = React.useState<string[]>([])

    // Charging Type
    const [chargingType, setChargingType] = React.useState<string>()

    // Sub Segment Type Filter
    const [subSegment, setSubSegment] = React.useState<string[]>([]);

    // Material
    const [material, setMaterial] = React.useState<string[]>([])

    // Size
    const [size, setSize] = React.useState<string[]>([])

    // Recharge Lantern 
    const [rechargeLantern, setRechargeLantern] = React.useState<string[]>([])

    // Power Source
    const [source, setSource] = React.useState<string[]>([]);


    // Product
    const [products, setProducts] = React.useState<any[]>(props?.productList.docs || []);

    // Search
    const [search, setSearch] = React.useState("");

    // Clear All 
    const [showClearAll, setShowClearAll] = React.useState<boolean>(false);

    // Display & Hide Filters
    // Show & Hide Charging Type
    const [showChargingType, setShowChargingType] = React.useState<boolean>(true)
    // Show & Hide SubSegments Type
    const [showSubSegment, setShowSubSegment] = React.useState<boolean>(true)
    // Show & Hide Material Type
    const [showMaterial, setShowMaterial] = React.useState<boolean>(true)
    // Show & Hide Size Type
    const [showSize, setShowSize] = React.useState<boolean>(true)
    // Show & Hide Recharge Lantern Type
    const [showRechageLantern, setShowRechargeLantern] = React.useState<boolean>(true)
    // Show & Hide Power Source
    const [showPowerSource, setShowPowerSource] = React.useState<boolean>(true);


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

    const resetHandler = (type: string) => {
        setCurrentPage(1);
        if (type == "SEARCH") {
            setSearch("");
            fetchProducts({
                page: 1,
                search: "",
                subSegment,
                material,
                size,
                rechargeLantern,
                source
            });
        } else {
            // Removed Stored Values
            setBrand([]);
            setChargingType("");
            setSubSegment([]);
            setMaterial([]);
            setSize([]);
            setRechargeLantern([]);

            // Fetch Products
            fetchProducts({
                page: 1,
                search,
                subSegment: [],
                material: [],
                size: [],
                rechargeLantern: [],
                source: []
            });
            filterWatchHandler([], [], [], [], [],);
        }
    };

    // Handle Pagination
    const handleLoadMore = () => {
        setCurrentPage(currentPage + 1);
        fetchProducts({
            page: currentPage + 1,
            search,
            subSegment,
            material,
            size,
            rechargeLantern,
            source
        });
    };

    const filterWatchHandler = (subSegment: string[], source: string[], material: string[], size: string[], rechargeLantern: string[]) => {
        if (
            subSegment.length > 0 ||
            size.length > 0 ||
            material.length > 0 ||
            rechargeLantern.length > 0 ||
            source.length > 0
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
        let nextSize = props?.size ?? size;
        let nextMaterial = props?.material ?? material;
        let nextSubSegment = props?.subSegment ?? subSegment;
        let nextRechargeLantern = props?.rechargeLantern ?? rechargeLantern;
        let nextSource = props?.source ?? source;

        // update state with new values
        setSearch(nextSearch);
        setSubSegment(nextSubSegment);
        setSize(nextSize);
        setMaterial(nextMaterial);
        setRechargeLantern(nextRechargeLantern);
        setSource(nextSource)

        filterWatchHandler(
            nextSubSegment,
            nextMaterial,
            nextSize,
            nextRechargeLantern,
            nextSource
        );

        // debounce API call
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            fetchProducts({
                page,
                search: nextSearch,
                subSegment: nextSubSegment,
                material: nextMaterial,
                size: nextSize,
                rechargeLantern: nextRechargeLantern,
                source: nextSource
            });
        }, 500);
    };
    const fetchProducts = async ({
        page,
        search,
        subSegment,
        material,
        size,
        rechargeLantern,
        source
    }: {
        page: number;
        search: string;
        subSegment: string[];
        material: string[];
        size: string[];
        rechargeLantern: string[];
        source: string[]
    }) => {
        const query = new URLSearchParams();
        query.append("page", String(page));
        query.append("limit", String(limit));
        query.append("chargingType", props?.productChargingType?.id);
        const brands = props?.productBrand.map((item: any) => item?.id)
        query.append("brand", brands.join(","));

        if (page > 1) {
            setIsLoadMore(true);
        } else {
            setIsLoading(true);
        }

        // Product Search
        if (search) query.append("search", search);

        // Product Size 
        if (size.length > 0) query.append("size", size.join(","));

        // Product Source
        if (source.length > 0) query.append("source", source.join(","));


        // // Product brand
        // if (brand.length > 0) query.append("brand", brand.join(","));

        // Product material
        if (material.length > 0) query.append("material", material.join(","));

        // // Product chargingTypesource
        // if (chargingType !== "" && chargingType !== undefined) query.append("chargingType", chargingType);

        // Product Filter Sub Segment
        if (subSegment.length > 0) query.append("subsegment", subSegment.join(","));

        // Product Filter Recharge Lantern
        if (rechargeLantern.length > 0) query.append("lantern", rechargeLantern.join(","));


        try {
            const data = await getFlashlightProducts({ params: query.toString() });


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
                            enableSubSegment={props?.enableSubSegment}
                            enableMaterial={props?.enableMaterial}
                            showSize={showSize}
                            enableSize={props?.enableSize}
                            enableRechargeableLantern={props?.enableRechargeableLantern}
                            showSubSegment={showSubSegment}
                            showRechageLantern={showRechageLantern}
                            showMaterial={showMaterial}
                            enablePowerSource={props?.enablePowerSource}
                            showPowerSource={showPowerSource}


                            // Filter Name
                            subSegmentFilterName={props?.subSegmentFilterName}
                            materialFilterName={props?.materialFilterName}
                            sizeFilterName={props?.sizeFilterName}
                            rechargeableLanternFilterName={props?.rechargeableLanternFilterName}
                            powerSourceName={props?.powerSourceName}

                            // Filter Options List
                            productSubSegmentLists={props?.productSubSegmentLists}
                            productMaterialists={props?.productMaterialists}
                            productSizeLists={props?.productSizeLists}
                            productRechargeableLanternLists={props?.productRechargeableLanternLists}
                            productPowerSourceLists={props?.productPowerSourceLists}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            resetHandler={resetHandler}
                            // Stored Values
                            subSegment={subSegment}
                            material={material}
                            size={size}
                            source={source}
                            rechargeLantern={rechargeLantern}
                            search={search}
                            showClearAll={showClearAll}
                        />
                    </ErrorBoundary>
                </div>
                <div className="flex-1">
                    <ErrorBoundary>
                        <CatProductItems
                            // Color 
                            color={props?.color}
                            descColor={props?.descColor}
                            // Product card Bg Images
                            normalProductBg={props?.normalProductBg}
                            largeProductBg={props?.largeProductBg}
                            // Other Details
                            isLoadMore={isLoadMore}
                            isLoading={isLoading}
                            loadMore={loadMore}
                            length={length}

                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            handleLoadMore={handleLoadMore}
                            fetchProducts={fetchProducts}
                            resetHandler={resetHandler}
                            // Stored Values
                            subSegment={subSegment}
                            material={material}
                            size={size}
                            source={source}
                            rechargeLantern={rechargeLantern}
                            data={products}
                            search={search}
                            showClearAll={showClearAll}

                            // Show & Hide Filters
                            enableSubSegment={props?.enableSubSegment}
                            enableMaterial={props?.enableMaterial}
                            enableSize={props?.enableSize}
                            showSize={showSize}
                            enableRechargeableLantern={props?.enableRechargeableLantern}
                            showSubSegment={showSubSegment}
                            showRechageLantern={showRechageLantern}
                            showMaterial={showMaterial}
                            enablePowerSource={props?.enablePowerSource}
                            showPowerSource={showPowerSource}


                            // Filter Name
                            subSegmentFilterName={props?.subSegmentFilterName}
                            materialFilterName={props?.materialFilterName}
                            sizeFilterName={props?.sizeFilterName}
                            rechargeableLanternFilterName={props?.rechargeableLanternFilterName}
                            powerSourceName={props?.powerSourceName}


                            // Filter Options List
                            productSubSegmentLists={props?.productSubSegmentLists}
                            productMaterialists={props?.productMaterialists}
                            productSizeLists={props?.productSizeLists}
                            productRechargeableLanternLists={props?.productRechargeableLanternLists}
                            productPowerSourceLists={props?.productPowerSourceLists}

                        />
                    </ErrorBoundary>
                </div>
            </div>
        </>
    );
};

export default ProductFilter;
