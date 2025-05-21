import React from 'react';
import Hero from '../components/Home/Hero';
import LoadingPage from './LoadingPage';

const Home = () => {
  return (
    <>
    <LoadingPage></LoadingPage>
      <Hero />
    </>
  );
};

export default Home;