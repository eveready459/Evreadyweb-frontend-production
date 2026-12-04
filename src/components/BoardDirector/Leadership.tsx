import BannerBoardDirector from './BannerBoardDirector';
import CommitteesLeadership from './CommitteesLeadership';
import ErrorBoundary from '../common/ErrorBoundary';

interface BoardDirectorProps {
  bannerDetails?: any;
  boardOfDirectorSection?: any;
  boradOfDirectorList?: any;
  leadershipList?: any;
}

export default function Leadership({
  bannerDetails,
  boardOfDirectorSection,
  boradOfDirectorList,
}: BoardDirectorProps) {
  return (
    <main className="flex flex-col w-full relative">
      <ErrorBoundary>
        <BannerBoardDirector bannerDetails={bannerDetails} />
      </ErrorBoundary>
      <ErrorBoundary>
        <CommitteesLeadership
          boardOfDirectorSection={boardOfDirectorSection}
          boradOfDirectorList={boradOfDirectorList}
        />
      </ErrorBoundary>
    </main>
  );
}
