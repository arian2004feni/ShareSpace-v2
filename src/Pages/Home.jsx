import Hero from '../components/Home/Hero';
import Featured from '../components/Home/Featured';
import { useLoaderData } from 'react-router';
import HowItWork from '../components/Home/HowItWorks';
import Testimonials from '../components/Home/Testimonials';
import { useRef } from 'react';

const Home = () => {
  const nextSectionRef = useRef(null)

  const handleScroll = () => {
    nextSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const posts = useLoaderData()
  return (
    <>
      <Hero handleScroll={handleScroll} />
      <Featured nextSectionRef={nextSectionRef} posts={posts} />
      <HowItWork />
      <Testimonials />
    </>
  );
};

export default Home;