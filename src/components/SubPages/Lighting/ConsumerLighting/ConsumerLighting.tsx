import React from 'react'
import BannerConsumerLighting from './BannerConsumerLighting'
import ExploreConsumerLighting from './ExploreConsumerLighting'
import FaqSection from '../../../common/FaqSection'
import ErrorBoundary from '../../../common/ErrorBoundary';

export default async function ConsumerLighting({ bannerDetails, types, faqSection,categoryHeadingOne }: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerConsumerLighting bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ExploreConsumerLighting types={types} heading={categoryHeadingOne} />
      </ErrorBoundary>
      <ErrorBoundary>
        <FaqSection faqSection={faqSection} />
      </ErrorBoundary>
    </main>
  )
}
