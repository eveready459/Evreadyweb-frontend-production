import React from "react";
import HomeHero from "./HomeHero";
import HeroStats from "./HeroStats";
import BusinessVerticals from "./BusinessVerticals";
import HowAreWeSection from "./HowAreWeSection";
import SocialSlider from "./SocialSlider";
import InvestingPower from "./InvestingPower";
import ErrorBoundary from "../common/ErrorBoundary";
import NewProductsSection from "../common/NewProduct/NewProductsSection";
import LegacyPower from "./LegacyPower";

interface Content {
  bannerDetails: any;
  newLaunches: any;
  features: any;
  social: any;
  business: any;
  chargingAheadSection: any;
  legacy: any;
  investing: any;
}

export default function MainContent({
  bannerDetails,
  newLaunches,
  features,
  social,
  business,
  legacy,
  investing,
}: Content) {
  return (
    <main className="flex flex-col w-full">
      <ErrorBoundary>
        <HomeHero banner={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <HeroStats features={features} />
      </ErrorBoundary>
      <ErrorBoundary>
        <BusinessVerticals business={business} />
      </ErrorBoundary>
      {/* <ErrorBoundary>
        <HowAreWeSection legacy={legacy} />
      </ErrorBoundary> */}
      <ErrorBoundary>
        <LegacyPower legacy={legacy} />
      </ErrorBoundary>
      <ErrorBoundary>
        <InvestingPower investing={investing} />
      </ErrorBoundary>
      <ErrorBoundary>
        <SocialSlider social={social} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewProductsSection newLaunches={newLaunches} />
      </ErrorBoundary>
    </main>
  );
}
