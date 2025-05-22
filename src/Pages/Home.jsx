import Hero from '../components/Home/Hero';
import Featured from '../components/Home/Featured';
import { useLoaderData } from 'react-router';
import HowItWork from '../components/Home/HowItWorks';

const Home = () => {
  const posts = useLoaderData()
  return (
    <>
      <Hero />
      <Featured posts={posts} />
      <HowItWork />
    </>
  );
};

export default Home;