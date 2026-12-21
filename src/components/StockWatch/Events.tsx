'use client';
import { useEffect, useRef, useState } from 'react';
import Script from 'next/script';

declare global {
  interface Window {
    EurolandToolIntegrationObject?: {
      set: (id: string) => void;
    };
  }
}

const Events = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const [isScriptReady, setIsScriptReady] = useState(false);
  const [isIframeReady, setIsIframeReady] = useState(false);

  useEffect(() => {
    if (!isScriptReady || !isIframeReady) return;

    const initializeWidget = () => {
      if (
        window.EurolandToolIntegrationObject &&
        iframeRef.current
      ) {
        try {
          window.EurolandToolIntegrationObject.set(
            iframeRef.current.id
          );
          console.log('FactSheet initialized');
        } catch (err) {
          console.error('Initialization failed:', err);
        }
      }
    };

    // Wait one frame so the DOM is fully painted
    requestAnimationFrame(() => {
      initializeWidget();
    });
  }, [isScriptReady, isIframeReady]);

  return (
    <>
      <Script
        id="euroland-tools"
        src="https://tools.euroland.com/tools/common/eurolandiframeautoheight/eurolandtoolsintegrationobject.js"
        strategy="afterInteractive"
        onLoad={() => {
          console.log('Euroland script loaded');
          setIsScriptReady(true);
        }}
        onError={() => {
          console.error('Failed to load Euroland script');
        }}
      />

      <div className="w-full bg-white">
        <iframe
          ref={iframeRef}
          id="events"
          title="Events"
          src="https://asia.tools.euroland.com/tools/fincalendar2/?companycode=IN-531508&lang=en-GB"
          className="w-full border-0"
          style={{
            minHeight: '100px',
            overflow: 'hidden',
          }}
          scrolling="no"
          frameBorder={0}
          onLoad={() => {
            console.log('Iframe loaded');
            setIsIframeReady(true);
          }}
        />
      </div>
    </>
  );
};

export default Events;