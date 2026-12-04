import React from 'react';
import BannerBoardDirector from './BannerBoardDirector';
import CommitteesBoardDirector from './CommitteesBoardDirector';
import ErrorBoundary from '../common/ErrorBoundary';

interface BoardDirectorProps {
  bannerDetails?: any;
  boardOfDirectorSection?: any;
  boradOfDirectorList?: any;
  leadershipList?: any;
}

export default function BoardDirector({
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
        <CommitteesBoardDirector
          boardOfDirectorSection={boardOfDirectorSection}
          boradOfDirectorList={boradOfDirectorList}
        />
      </ErrorBoundary>

    </main>
  );
}
