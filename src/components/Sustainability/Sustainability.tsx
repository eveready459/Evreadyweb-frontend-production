import SustainabilityHero from './SustainabilityHero'
import SustainableFuture from './SustainableFuture'
import CSRCommittee from './CSRCommittee'
import CSRInitiatives from './CSRInitiatives'
import Gallery from './gallery'
import QuickLinks from './QuickLinks'
import ErrorBoundary from '../common/ErrorBoundary'

export default function Sustainability({ aboutBannerSection, features, csrInitiatives, csr, gallerySection, quickLinksSection }: any) {
    return (
        <main className="flex flex-col w-full relative">
            <ErrorBoundary>
            <SustainabilityHero data={aboutBannerSection} />
            </ErrorBoundary>
             <ErrorBoundary>
            <SustainableFuture data={features} />
            </ErrorBoundary>
             <ErrorBoundary>
            <CSRInitiatives data={csrInitiatives} />
            </ErrorBoundary>
             <ErrorBoundary>
            <Gallery data={gallerySection} />
            </ErrorBoundary>
             <ErrorBoundary>
            <CSRCommittee data={csr} />
            </ErrorBoundary>
            <QuickLinks data={quickLinksSection} />
        </main>
    )
}
