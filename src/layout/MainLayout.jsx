import { Outlet } from 'react-router';
import Navbar from '../components/Common/Navbar';
import Footer from '../components/Common/Footer';

const MainLayout = () => {
  return (
    <>
      <Navbar />
      <Outlet />
      <Footer />
    </>
  );
};

export default MainLayout;