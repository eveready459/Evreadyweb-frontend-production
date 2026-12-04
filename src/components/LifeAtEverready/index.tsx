import ErrorBoundary from "../common/ErrorBoundary";
import AwardEmpRecognitions from "./AwardEmpRecognitions";
import DiversityInclusion from "./DiversityInclusion";

import EmployeeSlider from "./EmployeeSlider";
import EmpValuePropositionSection from "./EmpValuePropositionSection";
import JoyAtWorkSection from "./JoyAtWork";
import LifeAtEvereadyBanner from "./LifeAtEvereadyBanner";
import RecognitionSection from "./RecognitionSection";

const LifeAtEvereadyComponent = ({
  heroSection,
  joyAtWorkSection,
  testimonials,
  employmentValuesSection,
  diversity,
  recognition,
  awards
}: any) => {
  return (
    <>
      <main className="flex flex-col w-full relative">
        <ErrorBoundary>
          <LifeAtEvereadyBanner data={heroSection} />
        </ErrorBoundary>
        <div className="relative">
          <ErrorBoundary>
            <JoyAtWorkSection
              data={joyAtWorkSection}
            />
          </ErrorBoundary>
        </div>
        <ErrorBoundary>
          <EmpValuePropositionSection data={employmentValuesSection} />
        </ErrorBoundary>
        <ErrorBoundary>
          <DiversityInclusion
            data={diversity}
          />
        </ErrorBoundary>
        <ErrorBoundary>
          <RecognitionSection
            data={recognition}
          />
        </ErrorBoundary>
        <ErrorBoundary>
          <div className="mb-10 ">
            <EmployeeSlider data={testimonials} />
          </div>
        </ErrorBoundary>
        <ErrorBoundary>
          {/* <EmpIntroSection/> */}
          <AwardEmpRecognitions
            data={awards}
          />
        </ErrorBoundary>
      </main>
    </>
  );
};

export default LifeAtEvereadyComponent;
