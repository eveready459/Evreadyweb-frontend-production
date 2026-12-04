import NewsBanner from './NewsBanner'
import NewsTabs from './NewsTabs'
import MediaLibrary from './MediaLibrary'
import MediaQueries from './MediaQueries'
import ErrorBoundary from '../common/ErrorBoundary'

export default function News({ newsBannerSection, intheNewsSection, pressNewsSection, mediaLibrarySection, mediaQueries }: any) {

  return (
    <main className="flex flex-col w-full">
      <ErrorBoundary>
        <NewsBanner newsBannerSection={newsBannerSection} />
      </ErrorBoundary>
      <ErrorBoundary>
        <NewsTabs intheNewsSection={intheNewsSection} pressNewsSection={pressNewsSection} />
      </ErrorBoundary>
        <ErrorBoundary>
        <MediaLibrary mediaLibrarySection = {mediaLibrarySection}/>
       </ErrorBoundary> 
      <ErrorBoundary>
        <MediaQueries mediaQueries={mediaQueries} />
      </ErrorBoundary>
    </main>
  )
}
