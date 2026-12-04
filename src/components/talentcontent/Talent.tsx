import React from "react";
import BannerSection from "./BannerSection";
import PowerSection from "./PowerSection";
import LifeEveready from "./LifeEveready";
import OurPeople from "./OurPeople";
import CareerEveready from "./CareerEveready";
import JoinUs from "./JoinUs";
import MeetPeople from "./MeetPeople";
import TeamPart from "./TeamPart";
import QuickLinks from "./QuickLinks";
import ErrorBoundary from "../common/ErrorBoundary";

type Content = {
  lifeAtEvereadySection: any;
  investingInPeopleSection: any;
  joinUsRoles: any;
  heroSection: any;
  ambitionSection: any;
  careerPathSection: any;
  selectedTestimonials: any;
  quickLinksSection: any;
  contactFormSection: any;
};
export default function Talent({
  lifeAtEvereadySection,
  investingInPeopleSection,
  joinUsRoles,
  heroSection,
  ambitionSection,
  careerPathSection,
  selectedTestimonials,
  quickLinksSection,
  contactFormSection,
}: Content) {
  return (
    <main className="flex flex-col w-full">
      <ErrorBoundary>
        <BannerSection data={heroSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <PowerSection data={ambitionSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <LifeEveready data={lifeAtEvereadySection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <OurPeople data={investingInPeopleSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <CareerEveready data={careerPathSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <JoinUs data={joinUsRoles} />
      </ErrorBoundary>
      <ErrorBoundary>
        <MeetPeople data={selectedTestimonials} />
      </ErrorBoundary>
      <ErrorBoundary>
        <TeamPart data={contactFormSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <QuickLinks data={quickLinksSection} />
      </ErrorBoundary>
    </main>
  );
}
