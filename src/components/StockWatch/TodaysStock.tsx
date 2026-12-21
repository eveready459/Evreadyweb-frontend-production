'use client';
import { useEffect } from 'react';
interface StockWatchHeroProps {
  scriptLoaded: boolean;
}


export default function TodaysStock({ scriptLoaded }: StockWatchHeroProps) {
  useEffect(() => {
    if (!scriptLoaded) return;

    const initialize = () => {
      if ((window as any).EurolandToolIntegrationObject) {
        (window as any).EurolandToolIntegrationObject.set("customData");
      }
    };
    // Give iframe time to mount
    const timer = setTimeout(initialize, 300);

    return () => clearTimeout(timer);
  }, [scriptLoaded]);


  return (
    <div className="w-full bg-black shadow-sm  p-[50]">
      <iframe
        id="customData"
        title="Custom Data"
        src="https://asia.tools.euroland.com/tools/custom/IN-531508/bundle.html?lang=en-GB"
        className="block w-full border-0 min-h-[60px]"
        scrolling="no"
        frameBorder="0"
      />
    </div>
  );
}


