import React from "react";
import AlkalineUltimaBatteryBanner3D from "./AlkalineUltimaBatteryBanner3D";
import UltimaUsesSlider from "../../../ProductDetailsPage/UltimaUsesSlider";
import NewProductsSection from "../../../common/NewProduct/NewProductsSection";
import ErrorBoundary from "../../../common/ErrorBoundary";
import FaqSection from "../../../common/FaqSection";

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

export default function AlkalineUltimaBattery3D({ bannerDetails, batteryUsages, faqSection, newLaunches }: Content) {

  return (
    <main className="flex flex-col w-full relative">
      <AlkalineUltimaBatteryBanner3D />
      <ErrorBoundary>
        <UltimaUsesSlider batteryUsages={batteryUsages} />
      </ErrorBoundary>
      <ErrorBoundary>
        <FaqSection faqSection={faqSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches}/>
      </ErrorBoundary>
    </main>
  );
}
