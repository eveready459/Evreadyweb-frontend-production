import React from 'react'
import BannerProfessionalLighting from './BannerProfessionalLighting';
import ExploreProfessionalLighting from './ExploreProfessionalLighting';
import FaqSection from '@/components/common/FaqSection';
import ErrorBoundary from '@/components/common/ErrorBoundary';
import ProfessionalLightingDecades from './ProfessionalLightingDecades';

export default async function ProfessionalLighting({ bannerDetails, types, faqSection, categoryHeadingOne, DecadesSection, aboutImageSlider }: any) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerProfessionalLighting bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <ExploreProfessionalLighting types={types} heading={categoryHeadingOne} />
      </ErrorBoundary>
      <ProfessionalLightingDecades DecadesSection={DecadesSection} aboutImageSlider={aboutImageSlider} />
      <ErrorBoundary>
        <FaqSection faqSection={faqSection} />
      </ErrorBoundary>
    </main>
  )
}
