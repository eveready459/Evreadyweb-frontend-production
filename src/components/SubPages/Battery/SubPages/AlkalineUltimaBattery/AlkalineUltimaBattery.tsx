import React from "react";
import AlkalineUltimaBatteryBanner from "./AlkalineUltimaBatteryBanner";
import AlkalineUltimaSlider from "./AlkalineUltimaSlider";
import AlkalineUltimaVideoSlider from "./AlkalineUltimaVideoSlider";
import UltimaReasons from "./UltimaReasons";
import UltimaUsesSlider from "../../../../ProductDetailsPage/UltimaUsesSlider";

import NewProductsSection from "../../../../common/NewProduct/NewProductsSection";
import SocialSlider from "../../../../homecontent/SocialSlider";
import ProductsDetails from "./ProductsDetails";
import ErrorBoundary from "../../../../common/ErrorBoundary";
import FaqSection from "../../../../common/FaqSection";

interface Content {
  bannerDetails: any;
  batteryFeatures: any;
  campaign: any;
  chooseReasons: any;
  batteryUsages: any
  batteryTypes: any
  social: any;
  faqSection: any;
  newLaunches: any;
}

export default function AlkalineUltimaBattery({ bannerDetails, batteryFeatures, campaign, chooseReasons, batteryUsages, batteryTypes, social, faqSection, newLaunches }: Content) {

  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <AlkalineUltimaBatteryBanner bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <AlkalineUltimaSlider batteryFeatures={batteryFeatures} />
      </ErrorBoundary>
      <ErrorBoundary>
        <AlkalineUltimaVideoSlider campaign={campaign} />
      </ErrorBoundary>
      <ErrorBoundary>
        <UltimaReasons chooseReasons={chooseReasons} />
      </ErrorBoundary>
      <ErrorBoundary>
        <UltimaUsesSlider batteryUsages={batteryUsages} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ProductsDetails batteryTypes={batteryTypes} />
      </ErrorBoundary>
      <ErrorBoundary>
        <SocialSlider social={social} />
      </ErrorBoundary>
      <ErrorBoundary>
        <FaqSection faqSection={faqSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  );
}
