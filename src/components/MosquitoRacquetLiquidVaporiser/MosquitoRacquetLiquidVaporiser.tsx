import WhatMosquito from './WhatMosquito'
import ChooseWeapon from './ChooseWeapon'
import ErrorBoundary from '../common/ErrorBoundary'
import ReasonEveready from '../common/ReasonSection/ReasonEveready'
import NewProductsSection from '../common/NewProduct/NewProductsSection'
import Link from 'next/link'
import MRWarrantyForm from '../common/WarrentyForm/MRWarrantyForm'
import MosquitoRacquetLiquidVaporiserHero from './MosquitoRacquetLiquidVaporiserHero'

type Content = {
    newLaunches: any
    bannerDetails: any
    favoriteSnack: any
    reason: any
    categoryType: any
    warrentyFormSection: any
    categoryHeadingOne: string
}
export default function MosquitoRacquetLiquidVaporiser({ bannerDetails, favoriteSnack, newLaunches, warrentyFormSection, reason, categoryType, categoryHeadingOne }: Content) {
    return (
        <main className="flex flex-col w-full relative">

            <div className="rotate-270 fixed top-1/2 -translate-y-1/2 right-[-147px] z-[42] max-lg:right-[-131px] max-md:right-[-116px]">
                <Link href={'#mbform'}
                    className="btn_red max-lg:!text-[14px] max-md:!text-[12px]"
                >
                    Click here to Register Your Warranty
                </Link>
            </div>

            <ErrorBoundary>
                <MosquitoRacquetLiquidVaporiserHero data={bannerDetails} />
            </ErrorBoundary>
            <ErrorBoundary>
                <WhatMosquito data={favoriteSnack} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ChooseWeapon data={categoryType} heading={categoryHeadingOne} />
            </ErrorBoundary>

            <ErrorBoundary>
                <MRWarrantyForm data={warrentyFormSection} />
            </ErrorBoundary>

            <ErrorBoundary>
                <ReasonEveready data={reason} />
            </ErrorBoundary>
            <ErrorBoundary>
                <NewProductsSection newLaunches={newLaunches} />
            </ErrorBoundary>
        </main>
    )
}
