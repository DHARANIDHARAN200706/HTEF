import React from 'react';
import InvestmentFocus from '../components/InvestmentFocus';
import FundingComponent from '../components/Funding';
import TotalFunding from '../components/TotalFunding';

const FundingPage = () => {
  return (
    <div style={{ paddingTop: '4rem' }}>
      <InvestmentFocus />
      <FundingComponent />
      <TotalFunding />
    </div>
  );
};

export default FundingPage;
