import React from 'react'
import BannerCreditRating from './BannerCreditRating'
import DividendUpdates from './DividendUpdates'
import DividendAccordian from './DividendAccordian'
import BannerAnnualReturn from './BannerAnnualReturn'
import SharesAccordian from './SharesAccordian'

export default function CreditRating() {
    return (
        <main className="flex flex-col w-full relative">
            <BannerCreditRating />
            <DividendUpdates />
            <DividendAccordian />
            <BannerAnnualReturn />
            <SharesAccordian />
        </main>
    )
}
