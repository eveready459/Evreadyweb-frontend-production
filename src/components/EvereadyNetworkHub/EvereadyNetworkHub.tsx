import React from 'react'
import EvereadyNetworkHero from './EvereadyNetworkHero'
import NetworkAbout from './NetworkAbout'
import EvereadyOfficesLocation from './EvereadyOfficesLocation'
import DistributionNetwork from './DistributionNetwork'
import ErrorBoundary from '../common/ErrorBoundary'

export default function EvereadyNetworkHub({heroSection,aboutSection,locations,distributionNetworkSection}:any) {
    return (
        <main className="flex flex-col w-full relative">
            <ErrorBoundary>
            <EvereadyNetworkHero data={heroSection}/>
            </ErrorBoundary>
            <ErrorBoundary>
            <NetworkAbout data={aboutSection}/>
            </ErrorBoundary>
            <ErrorBoundary>
            <EvereadyOfficesLocation data={locations} />
            </ErrorBoundary>
            <ErrorBoundary>
            <DistributionNetwork data={distributionNetworkSection}/>
            </ErrorBoundary>
        </main>
    )
}
