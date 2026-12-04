import React from 'react'
import BannerAbout from './BannerAbout'
import AboutAnimation from './AboutAnimation'
import AboutLaunch from './AboutLaunch'
import AboutDecades from './AboutDecades'
import GiveMeRedSection from './GiveMeRedSection'

type content = {
    aboutBannerBottom: any,
    aboutBannerSection: any,
    aboutVideoSlider: any,
    giveMeRedSection: any,
    launchOfTheIconicSection: any,
    threeDecadesSection: any

}
export default function AboutUs({ aboutBannerBottom, aboutBannerSection, aboutVideoSlider, giveMeRedSection, launchOfTheIconicSection, threeDecadesSection }: content) {

    return (
        <main className="flex flex-col w-full relative">
            <BannerAbout data={aboutBannerSection} />
            <AboutAnimation data={aboutBannerBottom} />
            <AboutLaunch data={launchOfTheIconicSection} />
            <AboutDecades threeDecadesSection={threeDecadesSection} aboutVideoSlider={aboutVideoSlider}
            />
            <GiveMeRedSection data={giveMeRedSection} />
        </main>
    )
}
