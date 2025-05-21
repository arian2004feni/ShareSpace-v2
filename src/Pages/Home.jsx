import Hero from '../components/Home/Hero';
import Featured from '../components/Home/Featured';
import { useLoaderData } from 'react-router';

const Home = () => {
  const posts = useLoaderData()
  return (
    <>
      <Hero />
      <Featured posts={posts} />
    </>
  );
};

export default Home;