import { Outlet } from 'react-router';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';
import LoadingPage from '../Pages/LoadingPage';

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <main className='min-h-screen relative'>

        <LoadingPage />
        
        <Outlet />
      </main>
      <Footer />
    </>
  );
};

export default MainLayout;