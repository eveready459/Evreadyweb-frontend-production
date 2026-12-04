import ErrorBoundary from "../common/ErrorBoundary";
import ContactUsBanner from "./ContactUsBanner";
import FeedBackSection from "./FeedBackSection";
import LocationOnMapSection from "./LocationOnMapSection";

type Contact = {
  hero: any,
  addressSection: any,
  feedback: any,
  contact: any,
  faqSection: any,
}

export default function ContactUs({
  hero,
  addressSection,
  feedback,
  contact,
  faqSection }: Contact) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <ContactUsBanner data={hero} />
      </ErrorBoundary>
      <div className="bg-white w-full">
        <div className="-translate-y-15 max-md:-translate-y-0 w-full relative z-20">
          <ErrorBoundary>
            <LocationOnMapSection
              data={addressSection}
            />
          </ErrorBoundary>
        </div>
      </div>

      <ErrorBoundary>
        <FeedBackSection data={feedback} />
      </ErrorBoundary>

      {/* <ErrorBoundary>
        <WhatappSection data={contact} />
      </ErrorBoundary> 
      <div className="bg-black">
        <ErrorBoundary>
          <FaqSection data={faqSection} />
        </ErrorBoundary>
      </div>*/}
    </main>
  );
}
