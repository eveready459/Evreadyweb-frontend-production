import ErrorBoundary from '../common/ErrorBoundary'
import NewProductsSection from '../common/NewProduct/NewProductsSection'
import MosquitoRacquetLiquidVaporiserHero from '../MosquitoRacquetLiquidVaporiser/MosquitoRacquetLiquidVaporiserHero'
import WhatMosquito from '../MosquitoRacquetLiquidVaporiser/WhatMosquito'
import ChooseWeapon from './ChooseWeapon'

type Content = {
    newLaunches: any
    bannerDetails: any
    favoriteSnack: any
    categoryType: any
    categoryHeadingOne: string
}
export default function LiquidVapouriser({ bannerDetails, favoriteSnack, newLaunches, categoryType, categoryHeadingOne }: Content) {
    return (
        <main className="flex flex-col w-full relative">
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
                <NewProductsSection newLaunches={newLaunches} />
            </ErrorBoundary>
        </main>
    )
}
