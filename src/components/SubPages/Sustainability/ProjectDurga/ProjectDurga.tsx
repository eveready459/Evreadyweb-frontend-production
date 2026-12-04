import React from 'react'
import ProjectDurgaHero from './ProjectDurgaHero'
import ProjectDurgaHead from './ProjectDurgaHead'
import EkTaraSection from './EkTaraSection'
import ErrorBoundary from '../../../common/ErrorBoundary'

export default function ProjectDurga({ homeBanner, projectOverview, detailedSections }: any) {
    return (
        <main className="flex flex-col w-full relative project_druga_wrap">
            <ErrorBoundary>
                <ProjectDurgaHero data={homeBanner} overview={projectOverview} />
            </ErrorBoundary>
            {/* <ErrorBoundary>
                <ProjectDurgaHead data={projectOverview} />
            </ErrorBoundary> */}
            <ErrorBoundary>
                <EkTaraSection data={detailedSections} />
            </ErrorBoundary>
        </main >
    )
}
