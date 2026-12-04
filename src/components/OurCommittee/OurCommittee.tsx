import React from 'react'
import BannerOurCommittee from './BannerOurCommittee'
import ContentOurCommittee from './ContentOurCommittee'
import ErrorBoundary from '../common/ErrorBoundary'


type BoardCommittees = {
    heroBanner: {
        desktopImage: {
            alt: string,
            url: string
        },
        mobileImage: {
            alt: string,
            url: string
        }
    }
    committeesSection: {
        primaryHeading: string,
        secondaryHeading: string,
        description: string,
        backgroundImage: {
            url: string,
            alt: string
        }
        dividerImage: {
            url: string,
            alt: string
        }
        committeeList: {
            committeeTitle: string,
            members: {
                memberName: string,
                memberRole: "Chairman" | "Member";
            }[]
        }[]
    }
}


export default function OurCommittee({ heroBanner, committeesSection }: BoardCommittees) {
    return (
        <main className="flex flex-col w-full relative">
            <ErrorBoundary>
                <BannerOurCommittee data={heroBanner} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ContentOurCommittee data={committeesSection} />
            </ErrorBoundary>
        </main>
    )
}
