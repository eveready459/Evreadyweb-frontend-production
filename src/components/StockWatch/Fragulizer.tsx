'use client';
import Script from 'next/script';
import { useEffect, useState } from 'react';

const Fragulizer = () => {
    const [scriptLoaded, setScriptLoaded] = useState(false);

    useEffect(() => {
        if (!scriptLoaded) return;

        const initialize = () => {
            if ((window as any).EurolandToolIntegrationObject) {
                (window as any).EurolandToolIntegrationObject.set("fragulizer");
            }
        };
        // Give iframe time to mount
        const timer = setTimeout(initialize, 300);

        return () => clearTimeout(timer);
    }, [scriptLoaded]);
    return (
        <>
            <Script
                src="https://tools.euroland.com/tools/common/eurolandiframeautoheight/eurolandtoolsintegrationobject.js"
                strategy="afterInteractive"
                onLoad={() => setScriptLoaded(true)}
            />
            <div className="w-full bg-white shadow-sm ">
                <iframe
                    id="fragulizer"
                    title="Fragulizer"
                    src="https://asia.tools.euroland.com/tools/Fragulizer?companycode=in-531508&v=r2026&lang=en-GB"
                    className="block w-full border-0 min-h-[60px]"
                    scrolling="no"
                    frameBorder="0"
                />
            </div>
        </>
    )
}

export default Fragulizer