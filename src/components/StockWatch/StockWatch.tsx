'use client';

import Script from 'next/script';
import { useEffect, useState } from 'react';
import StockWatchHero from './StockWatchHero';
import StockStayUpdated from './StockStayUpdated';
import TodaysStock from './TodaysStock';

const StockWatch = () => {
    const [scriptLoaded, setScriptLoaded] = useState(false);

    useEffect(() => {
        if (typeof window !== 'undefined') {
            if ((window as any).EurolandToolIntegrationObject) {
                setScriptLoaded(true);
            }
        }
    }, []);

    return (
        <>
            <Script
                id="euroland-script"
                src="https://tools.euroland.com/tools/common/eurolandiframeautoheight/eurolandtoolsintegrationobject.js"
                strategy="afterInteractive"
                onLoad={() => {
                    console.log('Script Loaded');
                    setScriptLoaded(true);
                }}
            />

            <div className="flex flex-col w-full">
                <StockWatchHero scriptLoaded={scriptLoaded} />
                <StockStayUpdated />
                <TodaysStock scriptLoaded={scriptLoaded} />
            </div>
        </>
    );
};

export default StockWatch;