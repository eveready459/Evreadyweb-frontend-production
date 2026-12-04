import InvestorsBanner from './InvestorsBanner'
import FinancialInformation from './FinancialInformation'
import ShapingFutureContent from './ShapingFutureContent'
import InvestorInfo from './InvestorInfo'
import InvestorMeet from './InvestorMeet'
import InvestorContact from './InvestorContact'
import ErrorBoundary from '../common/ErrorBoundary'
import QuickLinks from './QuickLinks'

type Content = {
    hero: any
    financialStatus: any
    future: any
    investorMeet: any
    investorContact: any
    quickLinks: any
    investorInfo: any
}

export default function Investors({ hero, financialStatus, future, investorMeet, investorContact, quickLinks, investorInfo }: Content) {
    return (
        <main className="flex flex-col w-full">
            <ErrorBoundary>
                <InvestorsBanner data={hero} />
            </ErrorBoundary>
            <ErrorBoundary>
                <FinancialInformation data={financialStatus} />
            </ErrorBoundary>
            <ErrorBoundary>
                <ShapingFutureContent data={future} />
            </ErrorBoundary>
            <ErrorBoundary>
                <InvestorInfo data={investorInfo} />
            </ErrorBoundary>
            <ErrorBoundary>
                <InvestorMeet data={investorMeet} />
            </ErrorBoundary>
            <ErrorBoundary>
                <InvestorContact data={investorContact} />
            </ErrorBoundary>
            <ErrorBoundary>
                <QuickLinks data={quickLinks} />
            </ErrorBoundary>
        </main>
    )
}
