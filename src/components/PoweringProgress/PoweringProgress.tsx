import React from 'react'
import PoweringProgressHero from './PoweringProgressHero'
import OurKeyFigures from './OurKeyFigures'
import UltimatePerformance from './UltimatePerformance'
import BatteryBrandBanner from './BatteryBrandBanner'
import DiversifiedBanner from './DiversifiedBanner'
import YearSlider from './YearSlider'
import SinceDecades from './SinceDecades'
import ErrorBoundary from '../common/ErrorBoundary'

export default function PoweringProgress({ hero, features, slider, batteryBrand, products, decades, performance }: any) {
    return (
        <main className="flex flex-col w-full relative">
            <ErrorBoundary>
                <PoweringProgressHero data={hero} />
            </ErrorBoundary>
            <ErrorBoundary>
                <div className='px-13 max-lg:px-5 max-md:px-3 w-full'>
                    <OurKeyFigures data={features} />
                </div>
            </ErrorBoundary>
            <ErrorBoundary>
                <UltimatePerformance data={performance} />
            </ErrorBoundary>
            <ErrorBoundary>
                <BatteryBrandBanner data={batteryBrand} />
            </ErrorBoundary>
            <ErrorBoundary>
                <DiversifiedBanner data={products} />
            </ErrorBoundary>
            <ErrorBoundary>
                <YearSlider data={slider} />
            </ErrorBoundary>
            {/* <ErrorBoundary>
                <SinceDecades data={decades} />
            </ErrorBoundary> */}
        </main>
    )
}
