'use client';

import CorporateGovernanceSection from "./CorporateGovernanceSection";
import CreditRatingSection from "./CreditRatingSection";
import DividendUpdatesSection from "./DividendUpdatesSection";
import EventSection from "./EventSection";
import InvestorCommunicationSetion from "./InvestorCommunicationSection";
import InvestorInformationBanner from "./InvestorInformationBanner";

const InvestorInformationComponent = ({ hero, corporateGovernance, creditRating, dividendUpdates, events, investorCommunication, physicalShareholders, others, transfer }: any) => {
  return (
    <>
      <InvestorInformationBanner data={hero} />
      <div className="">
        <div id="corporate-governance">
          <CorporateGovernanceSection data={corporateGovernance} />
        </div>

        <div>
          <CreditRatingSection data={creditRating} />
        </div>

        <div id="dividend-updates">
          <DividendUpdatesSection data={dividendUpdates} />
        </div>

        <div id="events">
          <EventSection data={events} />
        </div>

        <div id="investor-communication">
          <InvestorCommunicationSetion investorCommunication={investorCommunication} physicalShareholders={physicalShareholders} others={others} transfer={transfer} />
        </div>
      </div>
    </>
  );
};

export default InvestorInformationComponent;
