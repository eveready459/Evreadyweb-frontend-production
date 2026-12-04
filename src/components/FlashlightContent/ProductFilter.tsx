"use client";
import React, { useRef } from "react";
import { getFlashlightProducts } from "@/lib/api/api.service";
import ErrorBoundary from "../common/ErrorBoundary";
import CatProductItems from "../common/ProductFilters/CatProductItems";
import CategorySidebar from "../common/ProductFilters/CategorySidebar";

const ProductFilter = (props: any) => {
    // Storing Values For API CALL.
    // Brand
    const [brand, setBrand] = React.useState<string[]>([]);

    // Charging Type
    const [chargingType, setChargingType] = React.useState<string>("");

    // Sub Segment Type Filter
    const [subSegment, setSubSegment] = React.useState<string[]>([]);

    // Material
    const [material, setMaterial] = React.useState<string[]>([]);

    // Size
    const [size, setSize] = React.useState<string[]>([]);

    // Recharge Lantern
    const [rechargeLantern, setRechargeLantern] = React.useState<string[]>([]);

    // Power Source
    const [source, setSource] = React.useState<string[]>([]);

    // Product
    const [products, setProducts] = React.useState<any[]>(
        props?.productList.docs || [],
    );

    // Display & Hide Filters
    // Show & Hide Charging Type
    const [showChargingType, setShowChargingType] =
        React.useState<boolean>(false);
    // Show & Hide SubSegments Type
    const [showSubSegment, setShowSubSegment] = React.useState<boolean>(false);
    // Show & Hide Material Type
    const [showMaterial, setShowMaterial] = React.useState<boolean>(false);
    // Show & Hide Size Type
    const [showSize, setShowSize] = React.useState<boolean>(false);
    // Show & Hide Recharge Lantern Type
    const [showRechageLantern, setShowRechargeLantern] =
        React.useState<boolean>(false);
    // Show & Hide Power Source
    const [showPowerSource, setShowPowerSource] = React.useState<boolean>(true);

    // Original Data
    const [productchargeList, setProductchargeList] = React.useState(
        props?.productChargingTypeLists,
    );
    const [productsubSegmentList, setProductSubSegmentList] = React.useState(
        props?.productSubSegmentLists,
    );
    const [productmaterialList, setProductMaterialList] = React.useState(
        props?.productMaterialists,
    );
    const [productsizeList, setProductSizeList] = React.useState(
        props?.productSizeLists,
    );
    const [productLanternList, setProductLanternList] = React.useState(
        props?.productRechargeableLanternLists,
    );
    const [productPowerSourceList, setProductPowerSourceList] = React.useState(
        props?.productPowerSourceLists,
    );

    // Display Data in Filters
    // Store Data of Charging List For Display
    const [chargingList, setChargingList] = React.useState([]);

    // Store Data of Sub Segment List For Display
    const [subSegmentList, setSubSegmentList] = React.useState([]);

    // Store Data of Charging List For Display
    const [materialList, setMaterialList] = React.useState([]);

    // Store Data of Charging List For Display
    const [sizeList, setSizeList] = React.useState([]);

    // Store Data of Charging List For Display
    const [rechargeLanternList, setRechargeLanternList] = React.useState([]);

    // Store Data of Product Power Source List For Display
    const [powerSourceList, setPowerSourceList] = React.useState([]);

    // Search
    const [search, setSearch] = React.useState("");

    // Clear All
    const [showClearAll, setShowClearAll] = React.useState<boolean>(false);

    // Current Page
    const [currentPage, setCurrentPage] = React.useState(1);

    // Product Length
    const [length, setLength] = React.useState(
        props?.productList?.totalDocs || 9,
    );

    // Product Limit
    const [limit, setLimit] = React.useState(9);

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
                brand,
                chargingType: "",
                subSegment,
                material,
                size,
                rechargeLantern,
                source,
            });
        } else {
            // Removed Stored Values
            setBrand([]);
            setChargingType("");
            setSubSegment([]);
            setMaterial([]);
            setSize([]);
            setRechargeLantern([]);
            setSource([]);
            // Hide Filters
            setShowSize(false);
            setShowMaterial(false);
            setShowChargingType(false);
            setShowSubSegment(false);
            setShowRechargeLantern(false);
            setShowPowerSource(false);

            // Removed Filter Values
            setSizeList([]);
            setChargingList([]);
            setMaterialList([]);
            setSubSegmentList([]);
            setRechargeLanternList([]);
            // Fetch Products
            fetchProducts({
                page: 1,
                search,
                brand: [],
                chargingType: "",
                subSegment: [],
                material: [],
                size: [],
                rechargeLantern: [],
                source: [],
            });
            filterWatchHandler([], "", [], [], [], [], []);
        }
    };

    // Handle Pagination
    const handleLoadMore = () => {
        setCurrentPage(currentPage + 1);
        fetchProducts({
            page: currentPage + 1,
            search,
            brand,
            chargingType,
            subSegment,
            material,
            size,
            rechargeLantern,
            source,
        });
    };

    const filterWatchHandler = (
        brand: string[],
        chargingType: string,
        subSegment: string[],
        material: string[],
        size: string[],
        rechargeLantern: string[],
        source: string[],
    ) => {
        if (
            subSegment.length > 0 ||
            size.length > 0 ||
            brand.length > 0 ||
            material.length > 0 ||
            (chargingType !== "" && chargingType !== undefined) ||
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
        const nextBrand = props?.brand ?? brand;
        let nextChargingType = props?.chargingType ?? chargingType;

        let nextSource = props?.source ?? source;
        let nextSize = props?.size ?? size;
        let nextMaterial = props?.material ?? material;
        let nextSubSegment = props?.subSegment ?? subSegment;
        let nextRechargeLantern = props?.rechargeLantern ?? rechargeLantern;

        // Enable Filter For Product Charging Type
        if (props?.brand) {
            const filtered = productchargeList?.filter(
                ({ chargingTypeList }: any) => {
                    const brands = chargingTypeList.productsBrand;
                    if (Array.isArray(brands)) {
                        return brands.some((b) => props?.brand.includes(b.id));
                    }

                    if (typeof brands === "string") {
                        return props?.brand.includes(brands);
                    }

                    return false;
                },
            );
            if (filtered.length !== 0) {
                setShowChargingType(true);
            } else {
                setShowChargingType(false);
            }

            setChargingList(filtered);

            // Reset All Other Datas
            setShowSize(false);
            setShowPowerSource(false);
            setShowMaterial(false);
            setShowSubSegment(false);
            setShowRechargeLantern(false);
            // Remove All Lists
            setSizeList([]);
            setMaterialList([]);
            setSubSegmentList([]);
            setRechargeLanternList([]);
            // Remove Stored Data in Product Filter
            setSize([]);
            setMaterial([]);
            setSubSegment([]);
            setRechargeLantern([]);
            setChargingType("");
            // Remove Next Values
            nextChargingType = "";

        }

        if (props?.chargingType) {
            // Only Show Size Filter When The Charging Type is Rechargeable Torches
            if (props?.chargingType === "68aed6274fb628da2ee0bb44" || props?.chargingType === "68bea2a96653da6e1cc361c8" || props?.chargingType === "68aed60f4fb628da2ee0bb25") {
                // Handle Product Sizes
                const sizeFiltered = productsizeList?.filter(({ sizeList }: any) => {
                    const { productsBrand = [], productChargingType = [] } = sizeList;
                    const brandMatch =
                        Array.isArray(productsBrand) &&
                        productsBrand.some((b: any) => brand.includes(b.id));

                    const chargingMatch =
                        Array.isArray(productChargingType) &&
                        productChargingType.some((c: any) => c.id === props?.chargingType);
                    return brandMatch && chargingMatch;
                });

                if (sizeFiltered.length !== 0) {
                    // Show Size Filter
                    setShowSize(true);
                    // Hide Rest Filters
                    setShowMaterial(false);
                    setShowSubSegment(false);
                    setShowRechargeLantern(false);
                    setShowPowerSource(false);
                    // Empty Other List
                    setMaterialList([]);
                    setSubSegmentList([]);
                    setRechargeLanternList([]);
                    // Remove Stored Data Used in Product Filter
                    setMaterial([]);
                    setSubSegment([]);
                    setRechargeLantern([]);
                } else {
                    setShowSize(false);
                }
                setSizeList(sizeFiltered);
            }
          
            // Handle Lanter Products
            // Only Show Lantern Type Filter When The Charging Type is Rechargeable Lantern
            if (props?.chargingType === "68aed6424fb628da2ee0bb63") {
                const lanternFiltered = productLanternList?.filter(
                    ({ rechargeableLanternList }: any) => {
                        const { productsBrand, productChargingType } =
                            rechargeableLanternList || {};
                        const brandMatch =
                            productsBrand && brand.includes(productsBrand.id);
                        const chargingMatch =
                            productChargingType &&
                            props?.chargingType === productChargingType.id;
                        return brandMatch && chargingMatch;
                    },
                );

                if (lanternFiltered.length !== 0) {
                    // Show Recharge Lantern Filter
                    setShowRechargeLantern(true);
                    // Hide Other Filters
                    setShowSize(false);
                    setShowMaterial(false);
                    setShowSubSegment(false);
                    setShowPowerSource(false);

                    // Empty Other Lists
                    setSizeList([]);
                    setMaterialList([]);
                    setSubSegmentList([]);
                    // Remove Stored Data in Product Filter
                    setSize([]);
                    setMaterial([]);
                    setSubSegment([]);
                } else {
                    setShowRechargeLantern(false);
                }
                setRechargeLanternList(lanternFiltered);
            }

            // Handle Headlamp Products
            // Hide All Filters When The Charging Type is Rechargeable Headlamp
            if (props?.chargingType === "68bea2cc6653da6e1cc36219") {
                // Hide All Filters
                setShowSize(false);
                setShowMaterial(false);
                setShowSubSegment(false);
                setShowRechargeLantern(false);
                setShowPowerSource(false);

                // Remove All Lists
                setSizeList([]);
                setMaterialList([]);
                setSubSegmentList([]);
                setRechargeLanternList([]);
                // Remove Stored Data in Product Filter
                setSize([]);
                setMaterial([]);
                setSubSegment([]);
                setRechargeLantern([]);
            }

            nextSize = [];
            nextSource = [];
            nextMaterial = [];
            nextRechargeLantern = [];
        }

        if (props?.size) {
            setShowPowerSource(true);
            const filteredSource = productPowerSourceList?.filter(
                ({ powerSourceList }: any) => {
                    const chargingTypeDetails = powerSourceList?.productChargingType ?? [];
                    const sizeDetails = powerSourceList?.productSize ?? [];

                    const chargingMatch = chargingTypeDetails.some((b: any) =>
                        chargingType.includes(b.id)
                    );

                    const subSegmentMatch = sizeDetails.some((b: any) =>
                        props?.size.includes(b.id)
                    );

                    return chargingMatch && subSegmentMatch;
                }
            );
            setPowerSourceList(filteredSource);
            // Reset Power Source & Material Filter
            nextSource = [];
            nextMaterial = [];
            // Hide Material Filter
            setShowMaterial(false);
        }

        if (props?.source) {
            const materialFiltered = productmaterialList?.filter(
                ({ materialList }: any) => {
                    const { productsBrand = [], productChargingType = [], productPowerSource = [] } =
                        materialList;
                    const brandMatch =
                        Array.isArray(productsBrand) &&
                        productsBrand.some((b: any) => brand.includes(b.id));

                    const chargingMatch =
                        Array.isArray(productChargingType) &&
                        productChargingType.some(
                            (c: any) => c.id === chargingType,
                        );

                    const sourceMatch = Array.isArray(productPowerSource) &&
                        productPowerSource.some(
                            (c: any) => props.source.includes(c.id),
                        );

                    return brandMatch && chargingMatch && sourceMatch;
                },
            );

            if (materialFiltered.length !== 0) {
                // Show Material Filter
                setShowMaterial(true);

                // Remove Stored Data in Product Filter
                setMaterial([]);

            } else {
                setShowMaterial(false);
            }
            setMaterialList(materialFiltered);
        }

        // update state with new values
        setSearch(nextSearch);
        setBrand(nextBrand);
        setChargingType(nextChargingType);
        setSize(nextSize);
        setSource(nextSource);
        setMaterial(nextMaterial);
        setSubSegment(nextSubSegment);
        setRechargeLantern(nextRechargeLantern);

        filterWatchHandler(
            nextBrand,
            nextChargingType,
            nextSubSegment,
            nextMaterial,
            nextSize,
            nextRechargeLantern,
            nextSource,
        );

        // debounce API call
        if (debounceRef.current) clearTimeout(debounceRef.current);
        debounceRef.current = setTimeout(() => {
            fetchProducts({
                page,
                search: nextSearch,
                brand: nextBrand,
                chargingType: nextChargingType,
                subSegment: nextSubSegment,
                material: nextMaterial,
                size: nextSize,
                rechargeLantern: nextRechargeLantern,
                source: nextSource,
            });
        }, 500);
    };

    const fetchProducts = async ({
        page,
        search,
        brand,
        chargingType,
        subSegment,
        material,
        size,
        rechargeLantern,
        source,
    }: {
        page: number;
        search: string;
        brand: string[];
        chargingType: string;
        subSegment: string[];
        material: string[];
        size: string[];
        rechargeLantern: string[];
        source: string[];
    }) => {
        const query = new URLSearchParams();
        query.append("page", String(page));
        query.append("limit", String(limit));
        if (page > 1) {
            setIsLoadMore(true);
        } else {
            setIsLoading(true);
        }

        // Product Search
        if (search) query.append("search", search);

        // Product Size
        if (size.length > 0) query.append("size", size.join(","));

        // Product brand
        if (brand.length > 0) query.append("brand", brand.join(","));

        // Product material
        if (material.length > 0) query.append("material", material.join(","));

        // Product Source
        if (source.length > 0) query.append("source", source.join(","));

        // Product chargingTypesource
        if (chargingType !== "" && chargingType !== undefined)
            query.append("chargingType", chargingType);

        // Product Filter Sub Segment
        if (subSegment.length > 0) query.append("subsegment", subSegment.join(","));

        // Product Filter Recharge Lantern
        if (rechargeLantern.length > 0)
            query.append("lantern", rechargeLantern.join(","));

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
            <div className="flex gap-6 w-full pt-6 pb-14 px-13 max-xl:px-5 max-lg:flex-wrap max-lg:px-0 bg-white max-md:pb-8">
                <div className="w-[330px] max-lg:w-full max-lg:hidden block">
                    <ErrorBoundary>
                        <CategorySidebar
                            // Show & Hide Filters
                            enableBrand={props?.enableBrand}
                            enableChargingType={props?.enableChargingType}
                            showChargingType={showChargingType}
                            enableSubSegment={props?.enableSubSegment}
                            showSubSegment={showSubSegment}
                            enableMaterial={props?.enableMaterial}
                            showMaterial={showMaterial}
                            enableSize={props?.enableSize}
                            showSize={showSize}
                            enableRechargeableLantern={props?.enableRechargeableLantern}
                            showRechageLantern={showRechageLantern}
                            enablePowerSource={props?.enablePowerSource}
                            showPowerSource={showPowerSource}
                            // Filter Name
                            brandFilterName={props?.brandFilterName}
                            chargingTypeFilterName={props?.chargingTypeFilterName}
                            subSegmentFilterName={props?.subSegmentFilterName}
                            materialFilterName={props?.materialFilterName}
                            sizeFilterName={props?.sizeFilterName}
                            rechargeableLanternFilterName={
                                props?.rechargeableLanternFilterName
                            }
                            powerSourceName={props?.powerSourceName}
                            // Filter Options List
                            productBrandList={props?.productBrandLists}
                            productChargingTypeLists={chargingList}
                            productSubSegmentLists={subSegmentList}
                            productMaterialists={materialList}
                            productSizeLists={sizeList}
                            productRechargeableLanternLists={rechargeLanternList}
                            productPowerSourceLists={powerSourceList}
                            // Basic Filters & Condtions
                            filterHandler={filterHandler}
                            resetHandler={resetHandler}
                            // Stored Values
                            brand={brand}
                            chargingType={chargingType}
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
                            // Images & Product BG Images
                            color={props?.color}
                            descColor={props?.descColor}
                            normalProductBg={props?.normalProductBg}
                            largeProductBg={props?.largeProductBg}
                            // Other Options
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
                            size={size}
                            brand={brand}
                            material={material}
                            data={products}
                            search={search}
                            chargingType={chargingType}
                            source={source}
                            subSegment={subSegment}
                            rechargeLantern={rechargeLantern}
                            showClearAll={showClearAll}
                            // Show & Hide Filters
                            enableBrand={props?.enableBrand}
                            enableChargingType={props?.enableChargingType}
                            showChargingType={showChargingType}
                            enableSubSegment={props?.enableSubSegment}
                            showSubSegment={showSubSegment}
                            enableMaterial={props?.enableMaterial}
                            showMaterial={showMaterial}
                            enableSize={props?.enableSize}
                            showSize={showSize}
                            enableRechargeableLantern={props?.enableRechargeableLantern}
                            showRechageLantern={showRechageLantern}
                            enablePowerSource={props?.enablePowerSource}
                            showPowerSource={showPowerSource}

                            // Filter Name
                            brandFilterName={props?.brandFilterName}
                            chargingTypeFilterName={props?.chargingTypeFilterName}
                            subSegmentFilterName={props?.subSegmentFilterName}
                            materialFilterName={props?.materialFilterName}
                            sizeFilterName={props?.sizeFilterName}
                            rechargeableLanternFilterName={
                                props?.rechargeableLanternFilterName
                            }
                            powerSourceName={props?.powerSourceName}

                            // Filter Options List
                            productBrandList={props?.productBrandLists}
                            productChargingTypeLists={chargingList}
                            productSubSegmentLists={subSegmentList}
                            productMaterialists={materialList}
                            productSizeLists={sizeList}
                            productRechargeableLanternLists={rechargeLanternList}
                            productPowerSourceLists={powerSourceList}

                        />
                    </ErrorBoundary>
                </div>
            </div>
        </>
    );
};

export default ProductFilter;
