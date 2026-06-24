import React from 'react';
import Approach from '../components/Approach';
import Framework from '../components/Framework';
import Assets from '../components/Assets';
import SuccessStories from '../components/SuccessStories';

const Features = () => {
  return (
    <div style={{ paddingTop: '4rem' }}>
      <Approach />
      <Framework />
      <Assets />
      <SuccessStories />
    </div>
  );
};

export default Features;
